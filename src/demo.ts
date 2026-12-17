// demo.ts — deterministic offline demo: 10 fictional poetry records,
// fixed reference date. Every title, author and checksum below is
// invented for the demo; no real poem text is stored anywhere.
import { analisar } from "./arquivo.ts";
import type { Analise, RegistroEntrada } from "./arquivo.ts";

export const DATA_REFERENCIA = "2026-12-17";

const sum = (hex: string) => hex.repeat(64 / hex.length); // fake SHA-256-shaped

export const REGISTROS_DEMO: RegistroEntrada[] = [
  { id: "P01", title: "Aurora sobre o Papel", author: "Helena Vasques", year: 1897, form: "sonnet", language: "pt", themes: ["dawn", "memory"], source: "Handwritten notebook (fictional)", rights: "public-domain", checksum: sum("a1b2c3d4"), copies: 3 },
  { id: "P02", title: "Aurora sobre o papel!", author: "HELENA VASQUES", year: 1897, form: "sonnet", language: "pt", themes: ["dawn"], source: "School anthology (fictional)", rights: "unknown", checksum: "abc123", copies: 1 },
  { id: "P03", title: "Haiku da Chuva Fina", author: "Kenji Mori", year: 1962, form: "haiku", language: "ja", themes: ["rain", "silence"], source: "Poetry journal (fictional)", rights: "licensed", checksum: sum("0f1e2d3c"), copies: 2 },
  { id: "P04", title: "Ballad of the Paper Moon", author: "June Hartley", year: 1924, form: "ballad", language: "en", themes: ["moon"], source: "Printed book (fictional)", rights: "public-domain", checksum: sum("deadbeef"), copies: 1 },
  { id: "P05", title: "Versos do Quintal", author: "Tomás Ribeiro", form: "free verse", language: "pt", themes: ["childhood"], rights: "unknown", copies: 0 },
  { id: "P06", title: "Oda a la Rosa de Papel", author: "Lucía Ferrer", year: 1936, form: "ode", language: "es", themes: ["rose", "time", "loss"], source: "Literary magazine (fictional)", rights: "licensed", checksum: sum("cafe0123"), copies: 1 },
  { id: "P07", title: "Fragmento sem Assinatura", author: "Anonymous", year: 1740, form: "fragment", language: "pt", source: "Loose manuscript page (fictional)", rights: "public-domain", copies: 1 },
  { id: "P08", title: "Soneto da Margem Rosa", author: "Helena Vasques", year: 1903, form: "sonnet", language: "pt", themes: ["margin", "ink"], source: "Handwritten notebook (fictional)", rights: "public-domain", checksum: sum("12345678"), copies: 2 },
  { id: "P09", title: "Canción del Cuaderno", author: "Lucía Ferrer", year: 1941, form: "song", language: "es", themes: ["notebook", "childhood", "rain"], checksum: sum("9abcdef0"), copies: 0 },
  { id: "P10", title: "Elegia para um Arquivo", author: "Marta Quintela", year: 2018, form: "elegy", language: "pt", themes: ["archive", "memory", "grief"], source: "Self-published chapbook (fictional)", rights: "licensed", checksum: sum("55aa55aa"), copies: 3 },
];

export function executarDemo(): Analise {
  return analisar(REGISTROS_DEMO, DATA_REFERENCIA);
}

export function relatorioDemo(a: Analise = executarDemo(), titulo = "demo (fictional records)"): string {
  const s = a.summary;
  const lines = [
    `ARA 1337 Poetry Archive — ${titulo} (${s.referenceDate})`,
    `Records: ${s.recordCount} · Authors: ${s.authorCount} · Mean preservation score: ${s.meanScore}/100`,
    `Bands: preserved ${s.bands.preserved} · partial ${s.bands.partial} · fragile ${s.bands.fragile} · at-risk ${s.bands["at-risk"]}`,
    `Years: ${s.oldestYear}..${s.newestYear} · Duplicate groups: ${s.duplicateGroups} (${s.duplicatedRecords} records)`,
    "",
    "Records (preservation score / band / missing fields):",
    ...a.records.map((r) =>
      `  ${r.id.padEnd(4)} ${r.title.padEnd(28)} ${String(r.year ?? "????").padStart(4)}  score ${String(r.score).padStart(5)}  ${r.band.padEnd(10)} ${r.missing.length ? "missing: " + r.missing.join(",") : "complete"}`),
    "",
    `By decade: ${s.byDecade.map((c) => `${c.key}=${c.count}`).join(" · ")}`,
    `By form: ${s.byForm.map((c) => `${c.key}=${c.count}`).join(" · ")}`,
    `By language: ${s.byLanguage.map((c) => `${c.key}=${c.count}`).join(" · ")}`,
    "",
    `Duplicates: ${a.duplicates.length ? a.duplicates.map((g) => `${g.ids.join("+")} (${g.reason})`).join("; ") : "none"}`,
    `Preservation queue (${s.queueLength}, most urgent first):`,
    ...a.queue.map((q) => `  [${q.priority}] ${q.id} ${q.title} — score ${q.score}, missing: ${q.missing.join(", ")}`),
    "",
    `Best preserved: ${s.bestPreservedId} · Most fragile: ${s.mostFragileId}`,
    `Recommendations: ${s.recommendations.join(", ")}`,
    "Note: metadata supplied by you (fictional in the demo), no poem",
    "text stored — this does not replace a professional archive or",
    "library, nor legal advice about rights.",
  ];
  return lines.join("\n") + "\n";
}
