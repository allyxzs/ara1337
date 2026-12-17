// main.ts — CLI of ARA 1337 Poetry Archive (Arquivo de Poesia).
//
//   bin/ara1337 demo [--json]
//   bin/ara1337 archive exemplo/poemas.json [--json]
//   bin/ara1337 grafico [file.svg]
//   bin/ara1337 serve [--porta 13370]
//   bin/ara1337 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroArquivo } from "./arquivo.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1337 · Poetry Archive ${VERSAO}
A spiral notebook for poetry records — local and private.

Catalogues poetry records you describe (title, author, year, form,
language, themes, source, rights, SHA-256 checksum, preserved copies)
and returns a preservation-completeness score (0–100) per record,
duplicate groups, statistics by decade/form/language, a preservation
queue with incomplete records first, and recommendations. It stores
no poem text and fetches nothing — metadata only, on your machine.
It does not replace a professional archive or library.

Usage:
  ./bin/ara1337 demo                        offline demo (fictional records)
  ./bin/ara1337 demo --json                 the same demo as JSON
  ./bin/ara1337 archive exemplo/poemas.json catalogue records from a JSON file
  ./bin/ara1337 archive file.json --json    full analysis as JSON
  ./bin/ara1337 grafico                     print assets/grafico.svg
  ./bin/ara1337 grafico out.svg             write the chart to out.svg
  ./bin/ara1337 serve                       notebook at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1337 --version                   version
  ./bin/ara1337 help                        this help

Input JSON: an array of records, or {"records":[...]}. Each record:
  title and author (required), and optionally id, year (integer,
  negative for BCE), form, language, themes (array), source, rights
  ("public-domain", "licensed", "unknown", ...), checksum (SHA-256
  hex) and copies (preserved copies kept).
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1337 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "archive" || cmd === "arquivo" || cmd === "catalog") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroArquivo("usage: ara1337 archive <poems.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroArquivo(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : relatorioDemo(analise, `catalogue of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroArquivo("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
