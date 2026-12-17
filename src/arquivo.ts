// arquivo.ts — core of ARA 1337 Poetry Archive (Arquivo de Poesia).
// Pure, deterministic, offline. Catalogs poetry records described by the
// user (title, author, year, form, language, themes, source, rights,
// checksum, preserved copies) and computes a preservation-completeness
// score (0–100) per record, duplicate groups, statistics by decade /
// form / language, a preservation queue (incomplete records first) and
// recommendations. It stores no poem text and fetches nothing: it only
// reasons over the metadata it is given, and it does not replace a
// professional archive or library.

export type Faixa = "preserved" | "partial" | "fragile" | "at-risk";
export type Prioridade = "urgent" | "high" | "medium";

export interface RegistroEntrada {
  id: string;
  title: string;
  author: string;
  year?: number; // may be negative for BCE works
  form?: string; // sonnet, haiku, free verse, ballad, ...
  language?: string; // ISO-ish code or name: "pt", "en", "es", ...
  themes?: string[];
  source?: string; // where the record came from (book, manuscript, site)
  rights?: string; // "public-domain", "licensed", "unknown", ...
  checksum?: string; // SHA-256 hex of the preserved text/file
  copies?: number; // preserved copies kept (backups)
}

export interface RegistroAnalisado {
  id: string;
  title: string;
  author: string;
  year: number | null;
  decade: string; // "1890s" or "unknown"
  form: string | null;
  language: string | null;
  themes: string[];
  source: string | null;
  rights: string | null;
  checksum: string | null;
  copies: number;
  score: number; // 0..100 preservation completeness
  band: Faixa;
  missing: string[]; // field codes absent or incomplete
  issues: string[]; // soft problems (malformed checksum, unknown rights)
  duplicateOf: string[]; // ids of records this one duplicates
}

export interface GrupoDuplicata {
  key: string; // normalized "title|author" or "sha256:<prefix>"
  reason: "title-author" | "checksum";
  ids: string[];
}

export interface ItemFila {
  id: string;
  title: string;
  score: number;
  priority: Prioridade;
  missing: string[];
}

export interface Contagem {
  key: string;
  count: number;
}

export interface Resumo {
  referenceDate: string;
  recordCount: number;
  authorCount: number;
  meanScore: number;
  bands: Record<Faixa, number>;
  duplicateGroups: number;
  duplicatedRecords: number;
  queueLength: number;
  oldestYear: number | null;
  newestYear: number | null;
  byDecade: Contagem[];
  byForm: Contagem[];
  byLanguage: Contagem[];
  bestPreservedId: string | null;
  mostFragileId: string | null;
  recommendations: string[];
}

export interface Analise {
  records: RegistroAnalisado[];
  duplicates: GrupoDuplicata[];
  queue: ItemFila[]; // incomplete records, most urgent first
  summary: Resumo;
}

export class ErroArquivo extends Error {}

export const round2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const SHA256_RE = /^[0-9a-f]{64}$/;

/** Lowercase, strip accents/punctuation, collapse spaces — for matching. */
export function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function textoOpcional(p: Record<string, unknown>, campo: string, id: string): string | undefined {
  const v = p[campo];
  if (v === undefined || v === null || (typeof v === "string" && !v.trim())) return undefined;
  if (typeof v !== "string") throw new ErroArquivo(`record ${id}: field "${campo}" must be a string`);
  return v.trim();
}

export function validarRegistro(raw: unknown, indice = 0): RegistroEntrada {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new ErroArquivo(`record at index ${indice} must be an object`);
  }
  const p = raw as Record<string, unknown>;
  const id = typeof p.id === "string" && p.id.trim() ? p.id.trim() : `P${indice + 1}`;
  const title = textoOpcional(p, "title", id);
  const author = textoOpcional(p, "author", id);
  if (!title) throw new ErroArquivo(`record ${id}: field "title" is required`);
  if (!author) throw new ErroArquivo(`record ${id}: field "author" is required`);
  let year: number | undefined;
  if (p.year !== undefined && p.year !== null) {
    if (typeof p.year !== "number" || !Number.isInteger(p.year))
      throw new ErroArquivo(`record ${id}: field "year" must be an integer`);
    if (p.year < -3000 || p.year > 2026)
      throw new ErroArquivo(`record ${id}: field "year" must be -3000..2026`);
    year = p.year;
  }
  let themes: string[] | undefined;
  if (p.themes !== undefined && p.themes !== null) {
    if (!Array.isArray(p.themes) || p.themes.some((t) => typeof t !== "string"))
      throw new ErroArquivo(`record ${id}: field "themes" must be an array of strings`);
    themes = [...new Set(p.themes.map((t) => (t as string).trim()).filter(Boolean))];
    if (themes.length === 0) themes = undefined;
  }
  let copies: number | undefined;
  if (p.copies !== undefined && p.copies !== null) {
    if (typeof p.copies !== "number" || !Number.isInteger(p.copies) || p.copies < 0 || p.copies > 1000)
      throw new ErroArquivo(`record ${id}: field "copies" must be an integer 0..1000`);
    copies = p.copies;
  }
  return {
    id, title, author, year, themes, copies,
    form: textoOpcional(p, "form", id),
    language: textoOpcional(p, "language", id)?.toLowerCase(),
    source: textoOpcional(p, "source", id),
    rights: textoOpcional(p, "rights", id)?.toLowerCase(),
    checksum: textoOpcional(p, "checksum", id)?.toLowerCase(),
  };
}

/**
 * Preservation-completeness score 0..100 — ten fields worth 10 points
 * each: title, author, year, form, language, themes, source, rights,
 * checksum, copies. Partial credit: a single theme (5), rights still
 * "unknown" (5), a malformed checksum (5), a single preserved copy (5).
 */
export function pontuar(r: RegistroEntrada): { score: number; missing: string[]; issues: string[] } {
  const missing: string[] = [];
  const issues: string[] = [];
  let score = 0;
  score += 10; // title (required)
  score += 10; // author (required)
  if (r.year !== undefined) score += 10; else missing.push("year");
  if (r.form) score += 10; else missing.push("form");
  if (r.language) score += 10; else missing.push("language");
  if (r.themes && r.themes.length >= 2) score += 10;
  else if (r.themes && r.themes.length === 1) { score += 5; missing.push("themes"); }
  else missing.push("themes");
  if (r.source) score += 10; else missing.push("source");
  if (r.rights && r.rights !== "unknown") score += 10;
  else if (r.rights === "unknown") { score += 5; missing.push("rights"); issues.push("rights-unknown"); }
  else missing.push("rights");
  if (r.checksum && SHA256_RE.test(r.checksum)) score += 10;
  else if (r.checksum) { score += 5; missing.push("checksum"); issues.push("checksum-malformed"); }
  else missing.push("checksum");
  const copies = r.copies ?? 0;
  if (copies >= 2) score += 10;
  else if (copies === 1) { score += 5; missing.push("copies"); }
  else missing.push("copies");
  return { score: round2(clamp(score, 0, 100)), missing, issues };
}

export function faixaDe(score: number): Faixa {
  if (score >= 90) return "preserved";
  if (score >= 60) return "partial";
  if (score >= 35) return "fragile";
  return "at-risk";
}

export function decadaDe(year: number | null): string {
  if (year === null) return "unknown";
  const start = Math.floor(year / 10) * 10;
  return year < 0 ? `${Math.abs(start)}s BCE` : `${start}s`;
}

function prioridadeDe(score: number): Prioridade {
  if (score < 50) return "urgent";
  if (score < 75) return "high";
  return "medium";
}

function contar(valores: (string | null)[]): Contagem[] {
  const mapa = new Map<string, number>();
  for (const v of valores) {
    const k = v ?? "unknown";
    mapa.set(k, (mapa.get(k) ?? 0) + 1);
  }
  return [...mapa.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
}

export function detectarDuplicatas(registros: RegistroEntrada[]): GrupoDuplicata[] {
  const grupos: GrupoDuplicata[] = [];
  const porTituloAutor = new Map<string, string[]>();
  const porChecksum = new Map<string, string[]>();
  for (const r of registros) {
    const k = `${normalizar(r.title)}|${normalizar(r.author)}`;
    porTituloAutor.set(k, [...(porTituloAutor.get(k) ?? []), r.id]);
    if (r.checksum && SHA256_RE.test(r.checksum))
      porChecksum.set(r.checksum, [...(porChecksum.get(r.checksum) ?? []), r.id]);
  }
  for (const [key, ids] of porTituloAutor)
    if (ids.length > 1) grupos.push({ key, reason: "title-author", ids });
  for (const [sum, ids] of porChecksum)
    if (ids.length > 1) grupos.push({ key: `sha256:${sum.slice(0, 12)}…`, reason: "checksum", ids });
  return grupos.sort((a, b) => a.key.localeCompare(b.key));
}

export function analisar(entradas: unknown, referenceDate = "2026-12-17"): Analise {
  const lista = Array.isArray(entradas)
    ? entradas
    : (entradas as { records?: unknown })?.records;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroArquivo('expected a non-empty array of records or {"records":[...]}');
  if (lista.length > 1000) throw new ErroArquivo("at most 1000 records per analysis");
  const registros = lista.map((r, i) => validarRegistro(r, i));
  const ids = new Set<string>();
  for (const r of registros) {
    if (ids.has(r.id)) throw new ErroArquivo(`duplicate record id: ${r.id}`);
    ids.add(r.id);
  }
  const duplicates = detectarDuplicatas(registros);
  const dupMap = new Map<string, Set<string>>();
  for (const g of duplicates)
    for (const id of g.ids)
      for (const other of g.ids)
        if (other !== id) {
          if (!dupMap.has(id)) dupMap.set(id, new Set());
          dupMap.get(id)!.add(other);
        }

  const records: RegistroAnalisado[] = registros.map((r) => {
    const { score, missing, issues } = pontuar(r);
    return {
      id: r.id, title: r.title, author: r.author,
      year: r.year ?? null, decade: decadaDe(r.year ?? null),
      form: r.form ?? null, language: r.language ?? null,
      themes: r.themes ?? [], source: r.source ?? null,
      rights: r.rights ?? null, checksum: r.checksum ?? null,
      copies: r.copies ?? 0, score, band: faixaDe(score),
      missing, issues, duplicateOf: [...(dupMap.get(r.id) ?? [])].sort(),
    };
  });

  // Preservation queue: incomplete records, lowest score first, then the
  // oldest work first (it has waited longest), then id for determinism.
  const queue: ItemFila[] = records
    .filter((r) => r.score < 100)
    .sort((a, b) => a.score - b.score || (a.year ?? 9999) - (b.year ?? 9999) || a.id.localeCompare(b.id))
    .map((r) => ({ id: r.id, title: r.title, score: r.score, priority: prioridadeDe(r.score), missing: r.missing }));

  const bands: Record<Faixa, number> = { preserved: 0, partial: 0, fragile: 0, "at-risk": 0 };
  for (const r of records) bands[r.band]++;
  const years = records.map((r) => r.year).filter((y): y is number => y !== null);
  const byDecade = contar(records.map((r) => r.decade))
    .sort((a, b) => (a.key === "unknown" ? 1 : b.key === "unknown" ? -1 : a.key.localeCompare(b.key)));
  const best = [...records].sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))[0];
  const fragile = [...records].sort((a, b) => a.score - b.score || a.id.localeCompare(b.id))[0];

  const recommendations: string[] = [];
  if (duplicates.length > 0) recommendations.push("resolve-duplicates");
  if (records.some((r) => r.missing.includes("checksum"))) recommendations.push("add-checksums");
  if (records.some((r) => r.missing.includes("rights"))) recommendations.push("clarify-rights");
  if (records.some((r) => r.copies < 2)) recommendations.push("keep-two-copies");
  if (records.some((r) => r.missing.some((m) => ["year", "form", "language", "themes", "source"].includes(m))))
    recommendations.push("complete-metadata");
  if (bands["at-risk"] + bands.fragile > 0) recommendations.push("rescue-fragile-first");
  if (recommendations.length === 0) recommendations.push("archive-in-good-shape");

  return {
    records, duplicates, queue,
    summary: {
      referenceDate,
      recordCount: records.length,
      authorCount: new Set(records.map((r) => normalizar(r.author))).size,
      meanScore: round2(records.reduce((s, r) => s + r.score, 0) / records.length),
      bands,
      duplicateGroups: duplicates.length,
      duplicatedRecords: dupMap.size,
      queueLength: queue.length,
      oldestYear: years.length ? Math.min(...years) : null,
      newestYear: years.length ? Math.max(...years) : null,
      byDecade,
      byForm: contar(records.map((r) => r.form)),
      byLanguage: contar(records.map((r) => r.language)),
      bestPreservedId: best?.id ?? null,
      mostFragileId: fragile?.id ?? null,
      recommendations,
    },
  };
}
