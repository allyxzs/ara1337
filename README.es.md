# ARA 1337 · Archivo de Poesía

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1337 Archivo de Poesía](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1337" width="96" align="left">

**Un cuaderno de espiral rosa papel para tus registros de poesía —
completitud de preservación, duplicados y la cola de rescate, página
a página, calculado localmente desde los metadatos que tú
proporcionas.**

ARA 1337 · Arquivo de Poesia preserva registros y metadatos de poesía
(familia ARA 13xx): entrégale registros con título, autor, año, forma,
idioma, temas, fuente, derechos, un checksum SHA-256 y cuántas copias
preservadas guardas, y devuelve una puntuación de completitud de
preservación (0–100) por registro, grupos duplicados, estadísticas por
década, forma e idioma, una cola de preservación con los registros
más incompletos primero y los próximos pasos recomendados. No guarda
**ningún texto de poema** — solo metadatos. Todo funciona en tu
máquina: sin cuenta, sin telemetría, sin red externa, cero
dependencias (solo la biblioteca estándar de Node 22+).

<br clear="left">

![Página del cuaderno con las tarjetas de registros](assets/print.png)

## Qué hace

- **Puntuación de completitud de preservación por registro (0–100)**
  — diez campos de 10 puntos cada uno: título, autor, año, forma,
  idioma, temas, fuente, derechos, checksum y copias preservadas, con
  crédito parcial (un solo tema, derechos aún "unknown", checksum
  malformado, una sola copia) y bandas: preservado / parcial / frágil
  / en riesgo. Cada registro lista exactamente qué falta.
- **Detección de duplicados** — los registros que coinciden en
  título+autor normalizados (sin acentos, mayúsculas ni puntuación) o
  que comparten el mismo checksum SHA-256 válido se agrupan y se
  marcan.
- **Estadísticas** — conteos por década (años a.C. soportados), por
  forma y por idioma, además de número de autores, puntuación media,
  año más antiguo/reciente y conteos por banda.
- **Cola de preservación** — registros incompletos primero, menor
  puntuación primero y obra más antigua primero dentro de la misma
  puntuación, cada uno con prioridad (urgente / alta / media) y los
  campos que faltan.
- **Recomendaciones** — resolver duplicados, añadir checksums,
  aclarar derechos, mantener dos copias, completar metadatos,
  rescatar los frágiles primero.
- **Página-cuaderno trilingüe** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. Cada registro es una página
  de cuaderno de espiral: renglones, margen rojo y agujeros, en rosa
  papel oscuro premium. También catalogas tu propio poema en el
  formulario.

![Puntuación de preservación por registro, generada por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1337 demo
ARA 1337 Poetry Archive — demo (fictional records) (2026-12-17)
Records: 10 · Authors: 7 · Mean preservation score: 86/100
Bands: preserved 6 · partial 3 · fragile 1 · at-risk 0
Years: 1740..2018 · Duplicate groups: 1 (2 records)

Records (preservation score / band / missing fields):
  P01  Aurora sobre o Papel         1897  score   100  preserved  complete
  P02  Aurora sobre o papel!        1897  score    80  partial    missing: themes,rights,checksum,copies
  P05  Versos do Quintal            ????  score    50  fragile    missing: year,themes,source,rights,checksum,copies
  ...

By decade: 1740s=1 · 1890s=2 · 1900s=1 · 1920s=1 · 1930s=1 · 1940s=1 · 1960s=1 · 2010s=1 · unknown=1
By form: sonnet=3 · ballad=1 · elegy=1 · fragment=1 · free verse=1 · haiku=1 · ode=1 · song=1
By language: pt=6 · es=2 · en=1 · ja=1

Duplicates: P01+P02 (title-author)
Preservation queue (6, most urgent first):
  [high] P05 Versos do Quintal — score 50, missing: year, themes, source, rights, checksum, copies
  ...
Best preserved: P01 · Most fragile: P05
```

Cataloga tus propios registros desde un archivo JSON (ver
`exemplo/poemas.json`):

```console
$ ./bin/ara1337 archive exemplo/poemas.json
$ ./bin/ara1337 archive exemplo/poemas.json --json
```

La entrada es un array de registros o `{"records":[...]}`. Cada
registro necesita `title` y `author`; `id`, `year` (entero, negativo
para a.C.), `form`, `language`, `themes` (array), `source`, `rights`
(`"public-domain"`, `"licensed"`, `"unknown"`, ...), `checksum`
(SHA-256 en hex) y `copies` son opcionales — la puntuación muestra qué
falta todavía.

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin
paso de instalación, sin dependencias.

```console
./bin/ara1337 demo          # demo offline con registros ficticios
./bin/ara1337 serve         # cuaderno en http://127.0.0.1:13370/
./bin/ara1337 grafico       # imprime el gráfico SVG determinista
./bin/ara1337 --version
make test                   # node --test tests/*.test.ts
make check                  # pruebas + diff del gráfico + demo + ejemplo
```

## API local

El servidor escucha **solo** en `127.0.0.1:13370`.

| Ruta | Descripción |
|---|---|
| `GET /` | Página-cuaderno trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1337","porta":13370}` |
| `GET /api/demo` | Análisis completo de los 10 registros ficticios de la demo |
| `POST /api/archive` | Cuerpo: `{"records":[...]}` → registros, duplicados, cola, resumen |

La entrada inválida devuelve HTTP 400 con un mensaje de `error` claro.

## Pruebas

```console
make test
```

17 pruebas cubren el núcleo de puntuación (crédito completo/parcial,
bandas), normalización, detección de duplicados, décadas, el resumen
de la demo y el orden de la cola, validación de entrada, determinismo
de la demo y del gráfico, el contrato HTTP y la regla trilingüe
(diccionarios EN/PT/ES con conjuntos de claves idénticos, selector +
preferencia guardada + inglés por defecto en el HTML servido y los
tres READMEs enlazándose entre sí).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
no hay CDN, telemetría, cuenta ni petición externa. Los metadatos de
tu catálogo nunca salen de la máquina; la única preferencia guardada
es el idioma de la interfaz en el `localStorage` del navegador.

## Límites honestos

Este cuaderno **no guarda texto de poemas y no verifica nada por sí
solo**: el checksum solo se comprueba en formato (64 caracteres hex),
nunca contra un archivo real, y los derechos son los que tú declares.
**No** reemplaza un archivo o biblioteca profesional, ni asesoría
legal sobre derechos de autor. Los registros, autores y checksums de
la demo son ficticios, con fecha de referencia fija (2026-12-17).

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
