# ARA 1337 · Arquivo de Poesia

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1337 Arquivo de Poesia](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1337" width="96" align="left">

**Um caderno de espiral rosa papel para seus registros de poesia —
completude de preservação, duplicatas e a fila de resgate, página a
página, calculado localmente a partir dos metadados que você fornece.**

O ARA 1337 · Arquivo de Poesia preserva registros e metadados de
poesia (família ARA 13xx): entregue registros com título, autor, ano,
forma, idioma, temas, fonte, direitos, um checksum SHA-256 e quantas
cópias preservadas você guarda, e ele devolve um score de completude
de preservação (0–100) por registro, grupos duplicados, estatísticas
por década, forma e idioma, uma fila de preservação com os registros
mais incompletos primeiro e os próximos passos recomendados. Ele não
guarda **nenhum texto de poema** — só metadados. Tudo roda na sua
máquina: sem conta, sem telemetria, sem rede externa, zero
dependências (só a biblioteca padrão do Node 22+).

<br clear="left">

![Página do caderno com os cartões de registros](assets/print.png)

## O que ele faz

- **Score de completude de preservação por registro (0–100)** — dez
  campos valendo 10 pontos cada: título, autor, ano, forma, idioma,
  temas, fonte, direitos, checksum e cópias preservadas, com crédito
  parcial (um único tema, direitos ainda "unknown", checksum
  malformado, uma única cópia) e faixas: preservado / parcial /
  frágil / em risco. Cada registro lista exatamente o que falta.
- **Detecção de duplicatas** — registros que batem em título+autor
  normalizados (acentos, caixa e pontuação ignorados) ou que
  compartilham o mesmo checksum SHA-256 válido são agrupados e
  sinalizados.
- **Estatísticas** — contagens por década (anos a.C. suportados), por
  forma e por idioma, além de número de autores, score médio, ano
  mais antigo/recente e contagens por faixa.
- **Fila de preservação** — registros incompletos primeiro, menor
  score primeiro e obra mais antiga primeiro dentro do mesmo score,
  cada um com prioridade (urgente / alta / média) e os campos que
  faltam.
- **Recomendações** — resolver duplicatas, adicionar checksums,
  esclarecer direitos, manter duas cópias, completar metadados,
  resgatar os frágeis primeiro.
- **Página-caderno trilíngue** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. Cada registro é uma página de
  caderno de espiral: pautas, margem vermelha e furos, em rosa papel
  escuro premium. Você também cataloga seu próprio poema no
  formulário.

![Score de preservação por registro, gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

Catalogue seus próprios registros a partir de um arquivo JSON (veja
`exemplo/poemas.json`):

```console
$ ./bin/ara1337 archive exemplo/poemas.json
$ ./bin/ara1337 archive exemplo/poemas.json --json
```

A entrada é um array de registros ou `{"records":[...]}`. Cada
registro precisa de `title` e `author`; `id`, `year` (inteiro,
negativo para a.C.), `form`, `language`, `themes` (array), `source`,
`rights` (`"public-domain"`, `"licensed"`, `"unknown"`, ...),
`checksum` (SHA-256 em hex) e `copies` são opcionais — o score mostra
o que ainda falta.

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem etapa
de instalação, sem dependências.

```console
./bin/ara1337 demo          # demo offline com registros fictícios
./bin/ara1337 serve         # caderno em http://127.0.0.1:13370/
./bin/ara1337 grafico       # imprime o gráfico SVG determinístico
./bin/ara1337 --version
make test                   # node --test tests/*.test.ts
make check                  # testes + diff do gráfico + demo + exemplo
```

## API local

O servidor escuta **só** em `127.0.0.1:13370`.

| Rota | Descrição |
|---|---|
| `GET /` | Página-caderno trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1337","porta":13370}` |
| `GET /api/demo` | Análise completa dos 10 registros fictícios da demo |
| `POST /api/archive` | Corpo: `{"records":[...]}` → registros, duplicatas, fila, resumo |

Entrada inválida retorna HTTP 400 com uma mensagem de `error` clara.

## Testes

```console
make test
```

17 testes cobrem o núcleo de pontuação (crédito cheio/parcial,
faixas), normalização, detecção de duplicatas, décadas, o resumo da
demo e a ordem da fila, validação de entrada, determinismo da demo e
do gráfico, o contrato HTTP e a regra trilíngue (dicionários EN/PT/ES
com conjuntos de chaves idênticos, seletor + preferência salva +
inglês padrão no HTML servido e os três READMEs se linkando).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, não
há CDN, telemetria, conta nem requisição externa. Os metadados do seu
catálogo nunca saem da máquina; a única preferência guardada é o
idioma da interface no `localStorage` do navegador.

## Limites honestos

Este caderno **não guarda texto de poema e não verifica nada por si
só**: o checksum só é conferido no formato (64 caracteres hex), nunca
contra um arquivo real, e os direitos são os que você declarar. Ele
**não** substitui um arquivo ou biblioteca profissional, nem
orientação jurídica sobre direitos autorais. Os registros, autores e
checksums da demo são fictícios, com data de referência fixa
(2026-12-17).

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
