import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1337", porta: 13370 });
});

test("GET /api/demo returns the fictional catalogue", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.recordCount, 10);
  assert.equal(d.summary.duplicateGroups, 1);
  assert.ok(d.queue.length > 0);
});

test("POST /api/archive catalogues user records", async () => {
  const r = await fetch(`${baseUrl}/api/archive`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ records: [{ id: "Z1", title: "Novo Poema", author: "Poeta", year: 2020 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.records[0].id, "Z1");
  assert.equal(d.records[0].score, 30); // title + author + year
  assert.equal(d.queue[0].id, "Z1");
});

test("POST /api/archive rejects invalid JSON and invalid records", async () => {
  const bad = await fetch(`${baseUrl}/api/archive`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/archive`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ records: [{ author: "Sem Título" }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual notebook page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1337"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
