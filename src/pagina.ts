// pagina.ts — trilingual notebook page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Visual identity: dark premium paper-pink — every record is a page of
// a spiral notebook, with ruled lines, a red margin and punched holes.

export const DICIONARIOS = {
  en: {
    title: "Poetry Archive",
    subtitle: "A spiral notebook for poetry records: preservation completeness, duplicates and the rescue queue, page by page.",
    notebook: "Paper-pink notebook · local only",
    records: "Catalogued poems",
    meanScore: "Mean preservation score",
    recordCount: "Records in the notebook",
    authors: "Authors",
    queueLength: "In the preservation queue",
    duplicateGroups: "Duplicate groups",
    duplicates: "Duplicates",
    noDuplicates: "No duplicated records found.",
    queue: "Preservation queue (most urgent first)",
    noQueue: "Every record is complete. Nothing in the queue.",
    statistics: "Statistics",
    byDecade: "By decade",
    byForm: "By form",
    byLanguage: "By language",
    summary: "Notebook summary",
    bestPreserved: "Best preserved",
    mostFragile: "Most fragile",
    recommendations: "Recommended next steps",
    score: "preservation",
    missing: "Missing",
    complete: "Complete record",
    duplicated: "duplicated",
    unknown: "unknown",
    fYear: "Year", fForm: "Form", fLanguage: "Language", fThemes: "Themes",
    fSource: "Source", fRights: "Rights", fCopies: "Copies", fChecksum: "Checksum (SHA-256)",
    loadDemo: "Reload demo notebook",
    addTitle: "Catalogue your own poem",
    addHint: "Metadata only — no poem text is stored, and nothing leaves this machine.",
    fTitle: "Title", fAuthor: "Author",
    add: "Catalogue record",
    result: "Result",
    error: "Could not catalogue. Check the values and try again.",
    loading: "Opening the notebook…",
    band_preserved: "Preserved", band_partial: "Partial", band_fragile: "Fragile", "band_at-risk": "At risk",
    prio_urgent: "Urgent", prio_high: "High", prio_medium: "Medium",
    miss_year: "year", miss_form: "form", miss_language: "language", miss_themes: "themes",
    miss_source: "source", miss_rights: "rights", miss_checksum: "checksum", miss_copies: "copies",
    rec_duplicates: "Merge or clearly distinguish the duplicated records.",
    rec_checksums: "Add a SHA-256 checksum to every preserved text or file.",
    rec_rights: "Clarify the rights status where it is missing or unknown.",
    rec_copies: "Keep at least two preserved copies of each record.",
    rec_metadata: "Complete the missing metadata (year, form, language, themes, source).",
    rec_fragile: "Rescue fragile and at-risk records first, oldest first.",
    rec_good: "The archive is in good shape — keep cataloguing.",
    limits: "Honest limits: this notebook only reasons over metadata you provide and stores no poem text. It does not replace a professional archive or library, nor legal advice about rights, and the demo records are fictional.",
    footer: "ARA 1337 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Arquivo de Poesia",
    subtitle: "Um caderno de espiral para registros de poesia: completude de preservação, duplicatas e a fila de resgate, página a página.",
    notebook: "Caderno rosa papel · só local",
    records: "Poemas catalogados",
    meanScore: "Score médio de preservação",
    recordCount: "Registros no caderno",
    authors: "Autores",
    queueLength: "Na fila de preservação",
    duplicateGroups: "Grupos duplicados",
    duplicates: "Duplicatas",
    noDuplicates: "Nenhum registro duplicado encontrado.",
    queue: "Fila de preservação (mais urgente primeiro)",
    noQueue: "Todos os registros estão completos. Nada na fila.",
    statistics: "Estatísticas",
    byDecade: "Por década",
    byForm: "Por forma",
    byLanguage: "Por idioma",
    summary: "Resumo do caderno",
    bestPreserved: "Melhor preservado",
    mostFragile: "Mais frágil",
    recommendations: "Próximos passos recomendados",
    score: "preservação",
    missing: "Falta",
    complete: "Registro completo",
    duplicated: "duplicado",
    unknown: "desconhecido",
    fYear: "Ano", fForm: "Forma", fLanguage: "Idioma", fThemes: "Temas",
    fSource: "Fonte", fRights: "Direitos", fCopies: "Cópias", fChecksum: "Checksum (SHA-256)",
    loadDemo: "Recarregar caderno da demo",
    addTitle: "Catalogue seu próprio poema",
    addHint: "Só metadados — nenhum texto de poema é guardado, e nada sai desta máquina.",
    fTitle: "Título", fAuthor: "Autor",
    add: "Catalogar registro",
    result: "Resultado",
    error: "Não foi possível catalogar. Confira os valores e tente de novo.",
    loading: "Abrindo o caderno…",
    band_preserved: "Preservado", band_partial: "Parcial", band_fragile: "Frágil", "band_at-risk": "Em risco",
    prio_urgent: "Urgente", prio_high: "Alta", prio_medium: "Média",
    miss_year: "ano", miss_form: "forma", miss_language: "idioma", miss_themes: "temas",
    miss_source: "fonte", miss_rights: "direitos", miss_checksum: "checksum", miss_copies: "cópias",
    rec_duplicates: "Una ou diferencie com clareza os registros duplicados.",
    rec_checksums: "Adicione um checksum SHA-256 a cada texto ou arquivo preservado.",
    rec_rights: "Esclareça a situação de direitos onde ela falta ou é desconhecida.",
    rec_copies: "Mantenha pelo menos duas cópias preservadas de cada registro.",
    rec_metadata: "Complete os metadados que faltam (ano, forma, idioma, temas, fonte).",
    rec_fragile: "Resgate primeiro os registros frágeis e em risco, os mais antigos antes.",
    rec_good: "O arquivo está em boa forma — continue catalogando.",
    limits: "Limites honestos: este caderno só raciocina sobre os metadados que você fornece e não guarda texto de poema. Não substitui um arquivo ou biblioteca profissional, nem orientação jurídica sobre direitos, e os registros da demo são fictícios.",
    footer: "ARA 1337 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Archivo de Poesía",
    subtitle: "Un cuaderno de espiral para registros de poesía: completitud de preservación, duplicados y la cola de rescate, página a página.",
    notebook: "Cuaderno rosa papel · solo local",
    records: "Poemas catalogados",
    meanScore: "Puntuación media de preservación",
    recordCount: "Registros en el cuaderno",
    authors: "Autores",
    queueLength: "En la cola de preservación",
    duplicateGroups: "Grupos duplicados",
    duplicates: "Duplicados",
    noDuplicates: "No se encontraron registros duplicados.",
    queue: "Cola de preservación (lo más urgente primero)",
    noQueue: "Todos los registros están completos. Nada en la cola.",
    statistics: "Estadísticas",
    byDecade: "Por década",
    byForm: "Por forma",
    byLanguage: "Por idioma",
    summary: "Resumen del cuaderno",
    bestPreserved: "Mejor preservado",
    mostFragile: "Más frágil",
    recommendations: "Próximos pasos recomendados",
    score: "preservación",
    missing: "Falta",
    complete: "Registro completo",
    duplicated: "duplicado",
    unknown: "desconocido",
    fYear: "Año", fForm: "Forma", fLanguage: "Idioma", fThemes: "Temas",
    fSource: "Fuente", fRights: "Derechos", fCopies: "Copias", fChecksum: "Checksum (SHA-256)",
    loadDemo: "Recargar cuaderno de la demo",
    addTitle: "Cataloga tu propio poema",
    addHint: "Solo metadatos — no se guarda ningún texto de poema, y nada sale de esta máquina.",
    fTitle: "Título", fAuthor: "Autor",
    add: "Catalogar registro",
    result: "Resultado",
    error: "No se pudo catalogar. Revisa los valores e inténtalo de nuevo.",
    loading: "Abriendo el cuaderno…",
    band_preserved: "Preservado", band_partial: "Parcial", band_fragile: "Frágil", "band_at-risk": "En riesgo",
    prio_urgent: "Urgente", prio_high: "Alta", prio_medium: "Media",
    miss_year: "año", miss_form: "forma", miss_language: "idioma", miss_themes: "temas",
    miss_source: "fuente", miss_rights: "derechos", miss_checksum: "checksum", miss_copies: "copias",
    rec_duplicates: "Une o distingue con claridad los registros duplicados.",
    rec_checksums: "Añade un checksum SHA-256 a cada texto o archivo preservado.",
    rec_rights: "Aclara la situación de derechos donde falte o sea desconocida.",
    rec_copies: "Mantén al menos dos copias preservadas de cada registro.",
    rec_metadata: "Completa los metadatos que faltan (año, forma, idioma, temas, fuente).",
    rec_fragile: "Rescata primero los registros frágiles y en riesgo, los más antiguos antes.",
    rec_good: "El archivo está en buena forma — sigue catalogando.",
    limits: "Límites honestos: este cuaderno solo razona sobre los metadatos que tú proporcionas y no guarda texto de poemas. No reemplaza un archivo o biblioteca profesional, ni asesoría legal sobre derechos, y los registros de la demo son ficticios.",
    footer: "ARA 1337 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1337 · Poetry Archive</title>
<style>
:root{--bg:#160b12;--panel:rgba(46,24,38,.78);--panel2:rgba(58,30,46,.62);--line:#5c3549;--pink:#f9a8d4;--pink2:#ec4899;--rose:#fb7185;--text:#fdf2f8;--muted:#c99bb4;--amber:#fbbf24;--red:#f87171}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 85% -10%,#47203a 0,transparent 60%),radial-gradient(700px 420px at -10% 30%,#33182a 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:18px;align-items:center;min-width:min(100%,340px);flex:1}
.book{flex:0 0 74px;height:92px;position:relative;border:2px solid var(--pink);border-radius:6px 14px 14px 6px;background:repeating-linear-gradient(transparent 0 13px,rgba(249,168,212,.35) 13px 14px),linear-gradient(150deg,rgba(236,72,153,.32),rgba(236,72,153,.06));box-shadow:0 0 26px rgba(236,72,153,.4)}
.book:before{content:"";position:absolute;left:0;top:0;bottom:0;width:18px;border-right:2px solid var(--rose);background-image:radial-gradient(circle 4px at 9px 12px,#160b12 4px,var(--pink) 5px,transparent 6px);background-size:18px 22px;background-repeat:repeat-y}
.book:after{content:"";position:absolute;right:12px;top:14px;width:20px;height:20px;border-radius:50% 50% 50% 4px;background:radial-gradient(circle at 35% 35%,#fbcfe8,var(--pink2));transform:rotate(45deg)}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--pink)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--pink);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--pink);color:#3b0f26}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:38px;font-weight:800;color:var(--pink);line-height:1}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,262px),1fr));gap:14px}
.card{background:repeating-linear-gradient(transparent 0 27px,rgba(249,168,212,.10) 27px 28px),linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:8px 20px 20px 8px;padding:16px 16px 16px 42px;position:relative;overflow:hidden}
.card:before{content:"";position:absolute;left:0;top:0;bottom:0;width:26px;border-right:2px solid rgba(251,113,133,.55);background-image:radial-gradient(circle 5px at 13px 18px,#160b12 5px,#8a5570 6px,transparent 7px);background-size:26px 34px;background-repeat:repeat-y}
.card .id{color:var(--pink);font-weight:800;font-size:12px;letter-spacing:.12em}
.card .name{font-size:18px;font-weight:750;margin:2px 0 2px;overflow-wrap:anywhere;font-style:italic}
.card .author{color:var(--muted);font-size:14px;margin-bottom:10px}
.big{font-size:44px;font-weight:850;line-height:1}.big small{font-size:14px;color:var(--muted)}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);margin-left:8px;vertical-align:middle}
.b-preserved{color:var(--pink)}.b-partial{color:var(--rose)}.b-fragile{color:var(--amber)}.b-at-risk{color:var(--red)}
.meter{height:8px;border-radius:99px;background:#2b1422;margin:10px 0 4px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--pink2),var(--pink))}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:8px}
.rows b{color:var(--text);float:right;max-width:62%;text-align:right;overflow-wrap:anywhere}
.miss{color:var(--amber);font-size:13px;margin-top:8px;line-height:1.5}
.dup{color:var(--amber);font-weight:700;font-size:12.5px}
.list{display:flex;flex-direction:column;gap:9px}
.item{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-left:5px solid var(--amber);border-radius:14px;padding:11px 15px}
.item.urgent{border-left-color:var(--red)}.item.high{border-left-color:var(--rose)}
.item .prio{font-weight:800}.item .det{color:var(--muted);font-size:12.5px;overflow-wrap:anywhere}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
.pills{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 14px}
.pills span{border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:13px;background:var(--panel2)}
.pills b{color:var(--pink)}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#22101c;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{background:var(--pink);color:#3b0f26;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--pink);border:1px solid var(--pink2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="book" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1337</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="notebook"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="records"></h2>
<div class="grid" id="grid"><p class="muted" data-i18n="loading"></p></div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>

<h2 data-i18n="queue"></h2>
<div class="list" id="queue"></div>

<h2 data-i18n="duplicates"></h2>
<div class="list" id="dups"></div>

<h2 data-i18n="statistics"></h2>
<div class="panel" id="statsPanel"></div>

<h2 data-i18n="summary"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="addTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="addHint"></p>
  <form id="form">
    <label><span data-i18n="fTitle"></span><input id="f-title" value="My Poem"></label>
    <label><span data-i18n="fAuthor"></span><input id="f-author" value="A. Poet"></label>
    <label><span data-i18n="fYear"></span><input id="f-year" type="number" step="1" value="1998"></label>
    <label><span data-i18n="fForm"></span><input id="f-form" value="sonnet"></label>
    <label><span data-i18n="fLanguage"></span><input id="f-language" value="en"></label>
    <label><span data-i18n="fThemes"></span><input id="f-themes" value="memory, paper"></label>
    <label><span data-i18n="fSource"></span><input id="f-source" value="My notebook"></label>
    <label><span data-i18n="fRights"></span><input id="f-rights" value="licensed"></label>
    <label><span data-i18n="fChecksum"></span><input id="f-checksum" value=""></label>
    <label><span data-i18n="fCopies"></span><input id="f-copies" type="number" step="1" value="1"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="add"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1337-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"resolve-duplicates":"rec_duplicates","add-checksums":"rec_checksums","clarify-rights":"rec_rights","keep-two-copies":"rec_copies","complete-metadata":"rec_metadata","rescue-fragile-first":"rec_fragile","archive-in-good-shape":"rec_good"};
function missList(m){ return m.map(function(x){ return t("miss_" + x); }).join(", "); }
function pills(list){ return '<div class="pills">' + list.map(function(c){ return '<span>' + esc(c.key === "unknown" ? t("unknown") : c.key) + ' <b>' + c.count + '</b></span>'; }).join("") + '</div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1337 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.meanScore + "/100", t("meanScore")) +
    stat(s.recordCount, t("recordCount")) +
    stat(s.authorCount, t("authors")) +
    stat(s.queueLength, t("queueLength"));
  document.getElementById("grid").innerHTML = demo.records.map(function(r){
    return '<article class="card"><div class="id">' + esc(r.id) + (r.duplicateOf.length ? ' <span class="dup">· ' + t("duplicated") + '</span>' : '') + '</div>' +
      '<div class="name">' + esc(r.title) + '</div><div class="author">' + esc(r.author) + '</div>' +
      '<div class="big">' + r.score + '<small> ' + t("score") + '</small><span class="badge b-' + r.band + '">' + t("band_" + r.band) + '</span></div>' +
      '<div class="meter"><i style="width:' + r.score + '%"></i></div>' +
      '<div class="rows">' + t("fYear") + ' <b>' + (r.year === null ? t("unknown") : r.year) + '</b><br>' +
      t("fForm") + ' <b>' + esc(r.form || t("unknown")) + '</b><br>' +
      t("fLanguage") + ' <b>' + esc(r.language || t("unknown")) + '</b><br>' +
      t("fThemes") + ' <b>' + esc(r.themes.join(", ") || t("unknown")) + '</b><br>' +
      t("fRights") + ' <b>' + esc(r.rights || t("unknown")) + '</b><br>' +
      t("fCopies") + ' <b>' + r.copies + '</b></div>' +
      (r.missing.length ? '<div class="miss">' + t("missing") + ': ' + esc(missList(r.missing)) + '</div>' : '<div class="miss" style="color:var(--pink)">' + t("complete") + '</div>') +
      '</article>';
  }).join("");
  document.getElementById("queue").innerHTML = demo.queue.length ? demo.queue.map(function(q){
    return '<div class="item ' + q.priority + '"><span class="prio">' + t("prio_" + q.priority) + '</span><b>' + esc(q.id) + ' · ' + esc(q.title) + '</b><span>' + q.score + '/100</span><span class="det">' + t("missing") + ': ' + esc(missList(q.missing)) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noQueue") + '</p>';
  document.getElementById("dups").innerHTML = demo.duplicates.length ? demo.duplicates.map(function(g){
    return '<div class="item"><b>' + esc(g.ids.join(" + ")) + '</b><span class="det">' + esc(g.reason) + ' · ' + esc(g.key) + '</span></div>';
  }).join("") : '<p class="muted">' + t("noDuplicates") + '</p>';
  document.getElementById("statsPanel").innerHTML =
    '<h3>' + t("byDecade") + '</h3>' + pills(s.byDecade) +
    '<h3>' + t("byForm") + '</h3>' + pills(s.byForm) +
    '<h3>' + t("byLanguage") + '</h3>' + pills(s.byLanguage);
  document.getElementById("summary").innerHTML =
    '<div class="rows" style="font-size:15px">' + t("bestPreserved") + ' <b>' + esc(s.bestPreservedId) + '</b><br>' +
    t("mostFragile") + ' <b>' + esc(s.mostFragileId) + '</b><br>' +
    t("duplicateGroups") + ' <b>' + s.duplicateGroups + '</b></div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("grid").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1337-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var val = function(id){ return document.getElementById(id).value.trim(); };
  var rec = { id: "X1", title: val("f-title"), author: val("f-author"),
    form: val("f-form") || undefined, language: val("f-language") || undefined,
    themes: val("f-themes") ? val("f-themes").split(",").map(function(x){ return x.trim(); }).filter(Boolean) : undefined,
    source: val("f-source") || undefined, rights: val("f-rights") || undefined,
    checksum: val("f-checksum") || undefined };
  var year = parseInt(val("f-year"), 10); if (!isNaN(year)) rec.year = year;
  var copies = parseInt(val("f-copies"), 10); if (!isNaN(copies)) rec.copies = copies;
  fetch("/api/archive", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ records: [rec] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var r = d.records[0];
      var lines = [t("result") + ": " + r.title + " — " + r.author,
        t("score") + ": " + r.score + "/100 (" + t("band_" + r.band) + ")",
        r.missing.length ? t("missing") + ": " + missList(r.missing) : t("complete")];
      document.getElementById("result").textContent = lines.join("\\n");
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
