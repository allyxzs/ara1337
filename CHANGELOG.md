# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1337 Poetry Archive (Arquivo de Poesia), family
  13xx Cultura, Memória & Futuro.
- Poetry-record catalogue (title, author, year, form, language,
  themes, source, rights, SHA-256 checksum, preserved copies) with a
  preservation-completeness score (0–100) per record, duplicate
  detection (normalized title+author and checksum), statistics by
  decade/form/language, a preservation queue (incomplete records
  first) and recommendations. Metadata only — no poem text stored.
- CLI: `demo`, `archive <poems.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:13370 (`/api/health`, `/api/demo`,
  `POST /api/archive`) and a trilingual spiral-notebook page (EN
  default, PT, ES) with a saved language preference.
- Deterministic demo (10 fictional records, 2026-12-17) and chart.
