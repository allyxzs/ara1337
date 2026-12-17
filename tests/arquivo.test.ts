import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, pontuar, faixaDe, decadaDe, normalizar, detectarDuplicatas, ErroArquivo } from "../src/arquivo.ts";
import { executarDemo, REGISTROS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const completo = {
  id: "X", title: "Poema Completo", author: "Autora", year: 1900, form: "sonnet",
  language: "pt", themes: ["a", "b"], source: "Book", rights: "public-domain",
  checksum: "ab".repeat(32), copies: 2,
};

test("complete record scores 100, bare title+author scores 20", () => {
  assert.equal(pontuar(completo).score, 100);
  assert.deepEqual(pontuar(completo).missing, []);
  const bare = pontuar({ id: "Y", title: "T", author: "A" });
  assert.equal(bare.score, 20);
  assert.equal(faixaDe(bare.score), "at-risk");
  assert.equal(faixaDe(100), "preserved");
  assert.equal(faixaDe(60), "partial");
  assert.equal(faixaDe(35), "fragile");
});

test("partial credit: one theme, unknown rights, malformed checksum, one copy", () => {
  const r = pontuar({ ...completo, themes: ["a"], rights: "unknown", checksum: "xyz", copies: 1 });
  assert.equal(r.score, 80);
  assert.deepEqual(r.missing, ["themes", "rights", "checksum", "copies"]);
  assert.ok(r.issues.includes("rights-unknown"));
  assert.ok(r.issues.includes("checksum-malformed"));
});

test("normalization strips accents, case and punctuation", () => {
  assert.equal(normalizar("Aurora sobre o Papel!"), normalizar("AURORA SOBRE O PAPEL"));
  assert.equal(normalizar("Canción"), "cancion");
});

test("duplicates by normalized title+author and by checksum", () => {
  const grupos = detectarDuplicatas([
    { id: "1", title: "Maré Alta", author: "Rita" },
    { id: "2", title: "mare alta", author: "RITA" },
    { id: "3", title: "Outro", author: "Rita", checksum: "cd".repeat(32) },
    { id: "4", title: "Diferente", author: "João", checksum: "cd".repeat(32) },
    { id: "5", title: "Único", author: "Ana" },
  ]);
  assert.equal(grupos.length, 2);
  assert.ok(grupos.some((g) => g.reason === "title-author" && g.ids.join() === "1,2"));
  assert.ok(grupos.some((g) => g.reason === "checksum" && g.ids.join() === "3,4"));
});

test("decades, including BCE and unknown", () => {
  assert.equal(decadaDe(1897), "1890s");
  assert.equal(decadaDe(1740), "1740s");
  assert.equal(decadaDe(-450), "450s BCE");
  assert.equal(decadaDe(null), "unknown");
});

test("demo: 10 records, consistent summary, queue ordered by urgency", () => {
  const a = executarDemo();
  assert.equal(a.summary.recordCount, 10);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  assert.equal(a.summary.authorCount, 7);
  assert.equal(a.summary.meanScore, 86);
  const bands = Object.values(a.summary.bands).reduce((s, v) => s + v, 0);
  assert.equal(bands, 10);
  assert.equal(a.summary.oldestYear, 1740);
  assert.equal(a.summary.newestYear, 2018);
  assert.equal(a.summary.duplicateGroups, 1);
  assert.deepEqual(a.duplicates[0].ids, ["P01", "P02"]);
  assert.equal(a.records.find((r) => r.id === "P01")!.duplicateOf.join(), "P02");
  assert.equal(a.summary.mostFragileId, "P05");
  assert.equal(a.queue.length, 6);
  const scores = a.queue.map((q) => q.score);
  assert.deepEqual(scores, [...scores].sort((x, y) => x - y));
  assert.equal(a.queue[0].id, "P05");
  assert.ok(a.queue.every((q) => q.score < 100));
  // statistics add up
  for (const list of [a.summary.byDecade, a.summary.byForm, a.summary.byLanguage])
    assert.equal(list.reduce((s, c) => s + c.count, 0), 10);
  assert.equal(a.summary.byLanguage[0].key, "pt");
  assert.ok(a.summary.recommendations.includes("resolve-duplicates"));
  assert.ok(a.summary.recommendations.includes("add-checksums"));
});

test("all-complete catalogue: empty queue, good-shape recommendation", () => {
  const a = analisar([completo]);
  assert.equal(a.queue.length, 0);
  assert.deepEqual(a.summary.recommendations, ["archive-in-good-shape"]);
});

test("validation rejects bad input with clear errors", () => {
  assert.throws(() => analisar([]), ErroArquivo);
  assert.throws(() => analisar([{ author: "A" }]), /title/);
  assert.throws(() => analisar([{ title: "T" }]), /author/);
  assert.throws(() => analisar([{ title: "T", author: "A", year: 1900.5 }]), /year/);
  assert.throws(() => analisar([{ title: "T", author: "A", year: 3000 }]), /year/);
  assert.throws(() => analisar([{ title: "T", author: "A", themes: "sea" }]), /themes/);
  assert.throws(() => analisar([{ title: "T", author: "A", copies: -1 }]), /copies/);
  assert.throws(() => analisar([completo, completo]), /duplicate record id/);
});

test("demo and chart are deterministic", () => {
  assert.deepEqual(executarDemo(), executarDemo());
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("ARA 1337"));
  assert.equal(REGISTROS_DEMO.length, 10);
});
