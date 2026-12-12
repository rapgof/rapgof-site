// rapgof.com builder: content/*.md (frontmatter + markdown) → docs/ (GitHub Pages). Design: «Индекс» (variant B).
// Frontmatter keys: n, type (guide|prompt|tut|skill|workflow|review), slug, title, desc, tool, tags (comma list),
// date (YYYY-MM-DD), reel (Instagram URL of the reel/carousel), source (reel|carousel),
// cover (its cover image in content/files/), pdf (file in content/files/), draft (true = not built),
// publish_at (ISO time; not built before it, the scheduled workflow publishes it).
// Code blocks become copy boxes; ```prompt blocks are highlighted lime, [brackets] inside them are marked.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, "docs");
const YEAR = 2026;
const V = Date.now().toString(36);
const IG = "https://www.instagram.com/rapgoff/";
const TG = "https://t.me/rapgof";

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pad = (n) => String(n).padStart(2, "0");
const ruDate = (d) => (d ? d.split("-").reverse().join(".") : "");
const TYPE = { guide: "Гайд", prompt: "Промпт", tut: "Туториал", pack: "Пак", skill: "Скилл", workflow: "Воркфлоу", review: "Обзор", work: "Портфолио" };
const TABS = { guide: "Гайды", prompt: "Промпты", tut: "Туториалы", pack: "Паки", workflow: "Воркфлоу", review: "Обзоры", skill: "Claude Skills" };
const SK = JSON.parse(fs.readFileSync(path.join(ROOT, "content/skills.json"), "utf8"));
const SKILLS = SK.skills;
const ALWAYS = ["skill"]; // tabs shown even while empty
// portfolio: content/portfolio/works.json + media (name.mp4, name-loop.mp4, name.jpg) → /portfolio/
const PFJ = JSON.parse(fs.readFileSync(path.join(ROOT, "content/portfolio/works.json"), "utf8"));
// horizontal works first, then vertical; inside each group the order of works.json
const isWide = (w) => { const [x, y] = w.ratio.split("/").map(Number); return x > y; };
const PF = [...PFJ.works.filter(isWide), ...PFJ.works.filter((w) => !isWide(w))];
// shop pages: live at launch_at (or live:true)
const SHOP = fs.readdirSync(path.join(ROOT, "content/shop")).filter((x) => x.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, "content/shop", f), "utf8")))
  .map((P) => ({ ...P, live: P.live || (P.launch_at ? Date.parse(P.launch_at) <= Date.now() : false) }));
const SHOP_LIVE = SHOP.filter((P) => P.live);
const PF_HOME = (PFJ.home || PF.map((w) => w.slug)).map((s) => PF.find((w) => w.slug === s)).filter(Boolean); // home strip: one row, order set by hand

function parse(file) {
  const raw = fs.readFileSync(file, "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`no frontmatter: ${file}`);
  const fm = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  fm.n = Number(fm.n);
  fm.tags = fm.tags ? fm.tags.split(",").map((s) => s.trim()).filter(Boolean) : [];
  fm.draft = fm.draft === "true";
  fm.feature = fm.feature === "true";
  fm.type = TYPE[fm.type] ? fm.type : "guide";
  fm.source = fm.source === "carousel" ? "carousel" : "reel";
  fm.body = m[2];
  const inside = m[2].match(/^## Что внутри[^\n]*\n+((?:\d+\..*\n?)+)/m);
  fm.toc = inside ? inside[1].trim().split("\n").map((l) => l.replace(/^\d+\.\s*/, "").replace(/\*\*/g, "").replace(/[.:]$/, "").trim()) : [...m[2].matchAll(/^##\s+(.+)$/gm)].map((h) => h[1].replace(/^Шаг\s+\d+[^.]*\.\s*/, "").trim()).filter((h) => !/^Что нужно/i.test(h));
  return fm;
}

const ICO = {
  ar: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  ne: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  dl: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
  cp: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
  tg: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 4 3 11.2l6.2 2.2L18 7.5l-6.8 7.3L17 20z"/></svg>',
  se: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
};

// markdown: code → copy box
const renderer = new marked.Renderer();
renderer.code = ({ text, lang }) => {
  const isPrompt = (lang || "").startsWith("prompt");
  const body = isPrompt ? esc(text).replace(/\[([^\]\n]+)\]/g, "<mark>[$1]</mark>") : esc(text);
  return `<div class="code${isPrompt ? " prompt" : ""}"><div class="bar"><span class="label">${isPrompt ? `промпт · ${text.split(/\s+/).length} слов` : esc(lang || "код")}</span><button class="btn btn-s" type="button" data-copy>${ICO.cp}<span>Скопировать</span></button></div><pre>${body}</pre></div>`;
};
renderer.link = ({ href, text }) => `<a href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
marked.use({ renderer, gfm: true });

const items = fs.readdirSync(path.join(ROOT, "content")).filter((f) => f.endsWith(".md")).map((f) => parse(path.join(ROOT, "content", f))).filter((x) => !x.draft && !(x.publish_at && Date.parse(x.publish_at) > Date.now())).sort((a, b) => (b.date || "").localeCompare(a.date || "") || b.n - a.n);

const url = (it) => `/g/${it.slug}/`;
const coverUrl = (it) => (it.cover ? `${url(it)}cover${path.extname(it.cover)}` : "");
const watch = (it) => (it.source === "carousel" ? "Смотреть карусель" : "Смотреть рилс");
const chip = (it) => `<span class="chip chip-${it.type}">${TYPE[it.type]}</span>`;
const allTags = (it) => [...new Set([it.tool, ...it.tags].filter(Boolean))];
const hash = (t) => "#" + t.replace(/\s+/g, "");
// generated cover for issues without a reel cover
function cover(it, eager) {
  if (it.cover) return `<span class="cov"><img src="${coverUrl(it)}" alt="Обложка: ${esc(it.title)}"${eager ? "" : ' loading="lazy"'} decoding="async"></span>`;
  const glyph = it.type === "prompt" ? "&gt;_" : it.type === "skill" ? "/" : "▶";
  return `<span class="cov"><span class="pc"><span class="pc-top"><span>@RAPGOFF</span><span>${TYPE[it.type].toUpperCase()} · ${YEAR}</span></span><span class="pc-glyph" aria-hidden="true">${glyph}</span><span class="pc-t">${esc(it.title)}</span><span class="pc-b">${esc(allTags(it).slice(0, 3).join(" · "))}</span></span></span>`;
}
const mb = (f) => `${(fs.statSync(f).size / 1048576).toFixed(1).replace(".", ",")} МБ`;
const updated = [...items.map((x) => x.date), ...SK.skills.map((k) => k.added)].filter(Boolean).sort().pop();

const page = ({ title, desc, url: u, body, cls = "", og, robots }) => `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">${robots ? `<meta name="robots" content="${robots}">` : ""}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="https://rapgof.com${u}"><meta property="og:image" content="https://rapgof.com${og || "/img/avatar.jpg"}">
<meta name="theme-color" content="#19191b">
<link rel="icon" href="/img/avatar.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=Onest:wght@800&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css?v=${V}">
</head>
<body class="${cls}">
<a class="skip" href="#main">К содержанию</a>
<div class="bg" aria-hidden="true"><video id="bgv" muted loop playsinline autoplay preload="metadata"></video></div>
<header class="top"><div class="wrap top-in">
 <a class="brand" href="/"><img src="/img/avatar.jpg" alt="" width="30" height="30">rapgoff<em>/ библиотека</em></a>
 <p class="top-c lab">Обновлено ${ruDate(updated)}</p>
 <nav class="top-r" aria-label="Меню">${SHOP_LIVE.map((P) => `<a class="shop-btn" href="/${esc(P.slug)}/">Скилл-пак</a>`).join("")}<a class="pf-btn" href="/portfolio/">Портфолио</a><a class="soc" href="${IG}" target="_blank" rel="noopener" aria-label="Instagram"><span>Instagram</span>${ICO.ne}<i>${ICO.ig}</i></a><a class="soc" href="${TG}" target="_blank" rel="noopener" aria-label="Telegram"><span>Telegram</span>${ICO.ne}<i>${ICO.tg}</i></a></nav>
</div></header>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap foot-in">
 <p class="big" aria-hidden="true">rapgoff</p>
 <p class="lab">© ${YEAR} rapgoff</p>
 ${SHOP_LIVE.map((P) => `<a href="/${esc(P.slug)}/"><span>${esc(P.title)}</span>${ICO.ar}</a>`).join("")}
 <a href="/portfolio/"><span>Портфолио</span>${ICO.ar}</a>
 <a href="${IG}" target="_blank" rel="noopener"><span>Instagram</span>${ICO.ne}</a>
 <a href="${TG}" target="_blank" rel="noopener"><span>Написать в Telegram</span>${ICO.ne}</a>
</div></footer>
<div class="toast" role="status"></div>
<script src="/app.js?v=${V}" defer></script>
</body>
</html>`;

const row = (it) => `<a class="row" href="${url(it)}" data-slug="${esc(it.slug)}" data-type="${it.type}" data-tags="${esc(allTags(it).join("|"))}"><span class="no">${pad(it.n)}</span><span class="th">${cover(it)}</span><span class="ti">${esc(it.title)}</span><span class="ty" data-d="${ruDate(it.date)}">${chip(it)}</span><span class="to">${esc(allTags(it).slice(0, 3).join(", "))}</span><span class="da">${ruDate(it.date)}</span><span class="go">${ICO.ar}</span></a>`;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(ROOT, "static"), OUT, { recursive: true });
fs.copyFileSync(path.join(ROOT, "src/style.css"), path.join(OUT, "style.css"));
fs.copyFileSync(path.join(ROOT, "src/app.js"), path.join(OUT, "app.js"));
fs.writeFileSync(path.join(OUT, "CNAME"), "rapgof.com\n");
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

// item pages
for (const it of items) {
  const dir = path.join(OUT, "g", it.slug);
  fs.mkdirSync(dir, { recursive: true });
  if (it.pdf) fs.copyFileSync(path.join(ROOT, "content/files", it.pdf), path.join(dir, it.pdf));
  if (it.cover) fs.copyFileSync(path.join(ROOT, "content/files", it.cover), path.join(dir, "cover" + path.extname(it.cover)));
  if (it.zip) fs.copyFileSync(path.join(ROOT, "content/files", it.zip), path.join(dir, it.zip));
  if (it.assets) fs.cpSync(path.join(ROOT, "content/files", it.assets), dir, { recursive: true });
  const pdfBtn = it.pdf ? `<a class="btn btn-p" href="${url(it)}${esc(it.pdf)}" download>${ICO.dl}<span>Скачать PDF · ${mb(path.join(ROOT, "content/files", it.pdf))}</span></a>` : it.zip ? `<a class="btn btn-p" href="${url(it)}${esc(it.zip)}" download>${ICO.dl}<span>Скачать ZIP · ${mb(path.join(ROOT, "content/files", it.zip))}</span></a>` : "";
  const reelBtn = it.reel ? `<a class="btn${pdfBtn ? "" : " btn-p"}" href="${esc(it.reel)}" target="_blank" rel="noopener"><span>${watch(it)}</span>${ICO.ne}</a>` : "";
  const cov = it.reel ? `<a class="cov-link" href="${esc(it.reel)}" target="_blank" rel="noopener" aria-label="${watch(it)}">${cover(it, true)}<span class="cov-play">▶ ${watch(it)}</span></a>` : cover(it, true);
  const others = items.filter((o) => o.slug !== it.slug).slice(0, 4);
  const body = `<article class="mat"><div class="wrap">
 <a class="back" href="/">← Все материалы</a>
 <header class="mh" data-enter><div class="mh-cov">${cov}</div><div class="mh-txt"><div class="mh-meta">${chip(it)}<span class="meta">${ruDate(it.date)} · № ${pad(it.n)}${it.tool ? " · " + esc(it.tool) : ""}</span></div><h1>${esc(it.title)}</h1>${it.desc ? `<p class="lead">${esc(it.desc)}</p>` : ""}
  ${pdfBtn || reelBtn ? `<div class="acts">${pdfBtn}${reelBtn}</div>` : ""}
  <ul class="m-tags">${allTags(it).map((t) => `<li>${esc(hash(t))}</li>`).join("")}</ul></div></header>
 <div class="mbody"><div class="md">${marked.parse(it.body)}</div>
  <aside class="m-end"><img src="/img/jump.webp" alt="Робот rapgoff прыгает от радости" width="404" height="420" loading="lazy"><div><h2>Получилось? Покажи</h2><p>Отметь @rapgoff в рилсе или сторис, лучшие работы покажу у себя.</p><a class="btn btn-p" href="${IG}" target="_blank" rel="noopener"><span>Отметить в Instagram</span>${ICO.ne}</a></div></aside></div>
 ${others.length ? `<section class="more"><h2>Ещё материалы</h2><div class="more-grid">${others.map(row).join("")}</div></section>` : ""}
</div></article>`;
  fs.writeFileSync(path.join(dir, "index.html"), page({ title: `${it.title} — rapgof`, desc: it.desc, url: url(it), body, cls: "page", og: it.cover ? coverUrl(it) : "" }));
}

// search index
const plain = (md) => md.replace(/```[\s\S]*?```/g, (c) => c.replace(/```\w*/g, "")).replace(/[#>*_`|\[\]()-]/g, " ").replace(/\s+/g, " ").trim();
fs.writeFileSync(path.join(OUT, "search.json"), JSON.stringify(items.map((it) => ({ slug: it.slug, text: [it.title, it.desc, it.tool, it.tags.join(" "), plain(it.body)].join(" ") }))));

// home
const count = (t) => items.filter((x) => x.type === t).length;
const tabs = Object.keys(TABS).filter((t) => count(t) || ALWAYS.includes(t));
const tabCount = (t) => (t === "skill" ? SKILLS.length : count(t));
const stars = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(".", ",").replace(/,0$/, "")} тыс.` : String(n));
const skId = (k) => "sk-" + k.repo.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const skRow = (k, i) => `<a class="sk" id="${skId(k)}" href="${esc(k.url)}" target="_blank" rel="noopener" data-text="${esc((k.name + " " + k.repo + " " + k.desc).toLowerCase())}"><span class="no">${pad(i + 1)}</span><span class="sk-n"><b>${esc(k.name)}</b><small>${esc(k.repo)}</small></span><span class="sk-d">${esc(k.desc)}</span><span class="sk-s" title="${k.stars} звёзд на GitHub">★ ${stars(k.stars)}</span><span class="go">${ICO.ne}</span></a>`;
const tags = [...new Set(items.flatMap(allTags))];
// «Последнее добавленное»: issues by date + skills that carry "added"; same day: skills first, lower in skills.json = added later
const recent = [...SKILLS.map((k, i) => k.added && { date: k.added, type: "skill", title: k.name, href: `/?t=skill#${skId(k)}`, sk: skId(k), ext: true, seq: i }).filter(Boolean),
  ...PF.map((w, i) => w.added && { date: w.added, type: "work", title: w.recent || `${w.client}: ${w.title}`, href: `/portfolio/#${w.slug}`, ext: false, seq: 1000 - i }).filter(Boolean),
  ...items.map((x) => ({ date: x.date || "", type: x.type, title: x.title, href: url(x), ext: false, seq: -x.n }))]
  .sort((a, b) => b.date.localeCompare(a.date) || (b.ext - a.ext) || (b.seq - a.seq)).slice(0, 3);
const guides = items.filter((x) => x.type === "guide");
const feat = items.find((x) => x.feature) || [...guides].sort((a, b) => b.body.length - a.body.length)[0];
const pdfs = items.filter((x) => x.pdf).length;
const stats = [["Материалов", pad(items.length)], pdfs ? ["PDF-гайдов", pad(pdfs)] : ["Гайдов", pad(guides.length)], ["Цена", "БЕСПЛАТНО"], ["Регистрация", "не нужна"]];
const home = `
 <section class="hero"><div class="wrap" style="display:flex;flex-direction:column;flex:1" data-enter>
  <div class="hero-row lab"><span>(01) Гайды · промпты · туториалы</span><span>Из рилсов @rapgoff</span></div>
  <h1>Гайды и промпты <span>по нейросетям</span></h1>
  ${SHOP_LIVE.map((P) => { const promo = P.launch_price && P.launch_until && Date.parse(P.launch_until) > Date.now(); const pics = P.home_strip || P.promo_wall || P.gallery.slice(0, 10).map(([n]) => n); return `
  <div class="ps" aria-label="${esc(P.title)}">
   <div class="ps-txt"><p class="lab"><span class="chip">Новое</span> Скилл + гайд</p><p class="ps-h">${esc(P.title)}</p><p class="ps-p">${esc(P.strip_lead || P.lead)}</p>
    <a class="btn btn-p ps-buy" href="/${esc(P.slug)}/"><span>Смотреть пакет · ${esc(promo ? P.launch_price : P.price)}</span>${ICO.ar}</a>
    ${promo ? `<p class="ps-note lab">Цена запуска до ${esc(new Date(P.launch_until).toLocaleString("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Belgrade" }))}</p>` : ""}</div>
   <div class="ps-rail"><div class="ps-track">${pics.map((n) => `<a href="/${esc(P.slug)}/" tabindex="-1" aria-hidden="true"><img src="/${esc(P.slug)}/${esc(n)}" alt="" loading="lazy" decoding="async"></a>`).join("")}</div>
    <button class="ps-nav ps-prev" type="button" aria-label="Предыдущие фото" disabled>${ICO.ar}</button><button class="ps-nav ps-next" type="button" aria-label="Следующие фото">${ICO.ar}</button></div>
  </div>`; }).join("")}
  <div class="hero-b gz">
   <div style="grid-column:1/span 5"><p class="lead">Всё из рилсов полностью: промпты целиком, шаги, ссылки и цены. ${pdfs ? "Читай на сайте или скачивай PDF." : "Всё бесплатно и без регистрации."}</p><div class="recent"><p class="lab">Последнее добавленное</p><ul>${recent.map((r) => `<li><a href="${esc(r.href)}"${r.ext ? ` data-sk="${esc(r.sk)}"` : ""}><span class="chip chip-${r.type}">${TYPE[r.type]}</span><b>${esc(r.title)}</b><span class="go">${ICO.ar}</span></a></li>`).join("")}</ul></div></div>
   <dl class="stats">${stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
   <img class="buddy" src="/img/point.webp" alt="Лаймовый робот rapgoff показывает налево" width="387" height="420">
  </div>
 </div></section>
${PF.length ? `
 <section class="sec pf-home" aria-labelledby="pf-h"><div class="wrap">
  <div class="sec-h"><h2 id="pf-h">Портфолио<sup>${pad(PF.length)}</sup></h2><p class="pf-sub">ИИ-видео для брендов и экспертов: от идеи до готового видео</p><a class="btn" href="/portfolio/"><span>Все работы</span>${ICO.ar}</a></div>
  <div class="pf-strip">${PF_HOME.map((w) => `<a class="pf-card" href="/portfolio/#${esc(w.slug)}" style="--ar:${w.ratio};--g:${(([x, y]) => (x / y).toFixed(4))(w.ratio.split("/").map(Number))}"><span class="pf-media">${w.views ? `<span class="pf-views">${esc(w.views)}</span>` : ""}<video data-loop="/portfolio/${esc(w.slug)}-loop.mp4" poster="/portfolio/${esc(w.slug)}.jpg" muted loop playsinline preload="none" aria-hidden="true"></video></span><span class="pf-cap"><b>${esc(w.client)}</b><small>${esc(w.title)}</small></span></a>`).join("")}</div>
  <p class="pf-count" aria-hidden="true"><b>01</b> / ${pad(PF_HOME.length)}</p>
 </div></section>` : ""}

 <section class="sec" id="cat"><div class="wrap">
  <div class="sec-h"><h2>Индекс<sup id="cnt">${pad(items.length)}</sup></h2><label class="search"><span class="search-i">${ICO.se}</span><input id="q" type="search" placeholder="Найти: видео, Claude, карты…" autocomplete="off" enterkeyhint="search" aria-label="Поиск по материалам"><button class="search-x" id="clr" type="button" aria-label="Очистить поиск" hidden>×</button></label></div>
  <div class="filters"><div class="segs" role="group" aria-label="Тип материала"><button class="seg" type="button" data-t="all" aria-pressed="true">Все<span class="n">${items.length}</span></button>${tabs.map((t) => `<button class="seg" type="button" data-t="${t}" aria-pressed="false">${TABS[t]}<span class="n">${tabCount(t)}</span></button>`).join("")}</div><div class="tags" role="group" aria-label="Темы">${tags.map((t) => `<button class="tag" type="button" data-g="${esc(t)}" aria-pressed="false">${esc(hash(t))}</button>`).join("")}</div></div>
  <div class="tbl"><div class="cols" aria-hidden="true"><i></i><i></i><i></i><i></i><i class="to"></i><i></i><i></i></div>
  <div class="thead lab" aria-hidden="true"><span>№</span><span></span><span>Материал</span><span>Тип</span><span class="to">Инструменты</span><span>Дата</span><span></span></div>
  <div id="list">${items.map(row).join("")}</div>
  <div class="skills" id="skills" hidden><p class="sk-note lab">Библиотека Claude Skills. Звёзды GitHub на ${ruDate(SK.checked)}</p><div class="sk-head lab" aria-hidden="true"><span>№</span><span>Скилл</span><span>Что делает</span><span>GitHub</span><span></span></div>${SKILLS.map(skRow).join("")}</div>
  <div class="empty list-empty" id="empty" hidden><img src="/img/wave.webp" alt="Робот rapgoff машет лапой" width="381" height="420" loading="lazy"><p class="empty-h" id="empty-h">Ничего не нашлось</p><p class="empty-p" id="empty-p">Попробуй другое слово или сбрось фильтры.</p><button class="btn" type="button" data-reset>Сбросить фильтры</button></div></div>
 </div></section>
${feat ? `
 <section class="sec" style="padding-top:0"><div class="wrap feat gz">
  <a class="feat-cov" href="${url(feat)}">${cover(feat)}</a>
  <div class="feat-txt"><p class="lab">(02) Самый полный гайд · ${feat.toc.length} ${feat.toc.length > 4 ? "разделов" : "раздела"}</p><h2>${esc(feat.title)}</h2>${feat.desc ? `<p>${esc(feat.desc)}</p>` : ""}
   <ol class="feat-toc">${feat.toc.map((t, i) => `<li><b>${pad(i + 1)}</b><span>${esc(t)}</span></li>`).join("")}</ol>
   <div class="acts"><a class="btn btn-p" href="${url(feat)}"><span>Читать гайд</span>${ICO.ar}</a>${feat.pdf ? `<a class="btn" href="${url(feat)}${esc(feat.pdf)}" download>${ICO.dl}<span>Скачать PDF</span></a>` : ""}</div></div>
 </div></section>` : ""}

 <section class="band"><div class="wrap band-in">
  <div style="grid-column:1/span 8"><p>(03) Предложи тему</p><h2>Нужен гайд по другой нейросети? Напиши, сделаю.</h2><a class="btn" href="${TG}" target="_blank" rel="noopener"><span>Напиши мне</span>${ICO.ne}</a></div>
  <img src="/img/listen.webp" alt="Робот rapgoff слушает в наушниках" width="355" height="420" loading="lazy">
 </div></section>`;
fs.writeFileSync(path.join(OUT, "index.html"), page({ title: "rapgof — гайды и промпты по нейросетям", desc: "Гайды, промпты и туториалы по нейросетям из рилсов @rapgoff: промпты целиком, шаги, ссылки и цены. Бесплатно, без регистрации.", url: "/", body: home }));
// portfolio page
{
  const dir = path.join(OUT, "portfolio");
  fs.mkdirSync(dir, { recursive: true });
  for (const w of PF) for (const f of [`${w.slug}.mp4`, `${w.slug}-loop.mp4`, `${w.slug}.jpg`]) fs.copyFileSync(path.join(ROOT, "content/portfolio", f), path.join(dir, f));
  const work = (w, i) => `<article class="pf-work${w.ratio === "16/9" ? " pf-wide" : ""}" id="${esc(w.slug)}"><div class="pf-player" style="--ar:${w.ratio}"><video src="/portfolio/${esc(w.slug)}.mp4" poster="/portfolio/${esc(w.slug)}.jpg" controls playsinline preload="none"></video></div>
  <div class="pf-txt"><p class="lab">${pad(i + 1)} · ${esc(w.role)}</p><h2>${esc(w.client)}</h2><p class="pf-t">${esc(w.title)}</p>${w.desc ? `<p>${esc(w.desc)}</p>` : ""}<dl class="pf-meta">${[["Формат", w.format], ["Длина", w.length], w.views ? ["Просмотры", w.views] : null].filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>${w.url ? `<a class="btn pf-ig" href="${esc(w.url)}" target="_blank" rel="noopener"><span>Смотреть в Instagram</span>${ICO.ne}</a>` : ""}</div></article>`;
  const body = `<section class="pf-page"><div class="wrap">
 <a class="back" href="/">← На главную</a>
 <header class="pf-head" data-enter><p class="lab">Работы · ${pad(PF.length)}</p><h1>Портфолио</h1><p class="lead">ИИ-видео для брендов и экспертов: от идеи до готового видео.</p><div class="acts"><a class="btn btn-p" href="${TG}" target="_blank" rel="noopener"><span>Заказать ролик</span>${ICO.ne}</a></div></header>
 <div class="pf-list">${PF.map(work).join("")}</div>
 <section class="band pf-band"><div class="band-in"><div style="grid-column:1/span 8"><p>Заказ</p><h2>Нужен такой ролик для твоего бренда? Напиши, обсудим.</h2><a class="btn" href="${TG}" target="_blank" rel="noopener"><span>Написать в Telegram</span>${ICO.ne}</a></div><img src="/img/listen.webp" alt="Робот rapgoff слушает в наушниках" width="355" height="420" loading="lazy"></div></section>
</div></section>`;
  fs.writeFileSync(path.join(dir, "index.html"), page({ title: "Портфолио — rapgoff", desc: "Ролики, которые rapgoff сделал для брендов и экспертов: нейросети, монтаж и звук.", url: "/portfolio/", body, cls: "page", og: PF[0] ? `/portfolio/${PF[0].slug}.jpg` : "" }));
}
// shop: content/shop/<slug>.json + content/shop/<slug>/ pictures → /<slug>/. live:false = preview only (noindex, unlinked, no buy link)
for (const P of SHOP) {
  const dir = path.join(OUT, P.slug);
  fs.cpSync(path.join(ROOT, "content/shop", P.slug), dir, { recursive: true });
  const img = (n) => `/${P.slug}/${n}`;
  const promo = P.launch_price && P.launch_until && Date.parse(P.launch_until) > Date.now();
  const price = promo ? P.launch_price : P.price;
  const until = promo ? new Date(P.launch_until).toLocaleString("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Belgrade" }) : "";
  const buy = P.live && P.buy
    ? `<a class="btn btn-p shop-buy" href="${esc(P.buy)}" target="_blank" rel="noopener"><span>Купить${price ? " · " + esc(price) : ""}</span>${ICO.ar}</a>`
    : `<span class="btn btn-p shop-buy is-off" aria-disabled="true"><span>Оплата скоро${price ? " · " + esc(price) : ""}</span></span>`;
  const promoNote = promo ? `<p class="shop-promo"><b>Цена запуска ${esc(P.launch_price)}</b> до ${esc(until)}, потом ${esc(P.price)}</p>` : "";
  const body = `<section class="shop"><div class="wrap">
 <a class="back" href="/">← На главную</a>
 <header class="shop-hero" data-enter><div class="shop-txt"><p class="lab">Скилл + гайд · ${YEAR}</p><h1>${esc(P.title)}</h1><p class="lead">${esc(P.lead)}</p>
  <div class="acts">${buy}</div>${promoNote}<p class="shop-note lab">${esc(P.price_note)}</p></div>
  <div class="shop-cov"><img src="${img(P.cover)}" alt="Никола Тесла в шоуруме Tesla, кадр из портфолио" width="1536" height="2048" fetchpriority="high"></div></header>
 <section class="shop-sec"><div class="sec-h"><h2>Что внутри</h2></div><ol class="shop-in">${P.inside.map(([h, t], i) => `<li><b>${pad(i + 1)}</b><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join("")}</ol></section>
 <section class="shop-sec"><div class="sec-h"><h2>Кадры из портфолио<sup>${pad(P.gallery.length)}</sup></h2></div><div class="shop-gal">${P.gallery.map(([n, a]) => `<figure><img src="${img(n)}" alt="${esc(a)}" loading="lazy" decoding="async"><figcaption>${esc(a)}</figcaption></figure>`).join("")}</div></section>
 <section class="shop-sec"><div class="sec-h"><h2>Как это работает</h2></div><ol class="shop-in">${P.steps.map(([h, t], i) => `<li><b>${pad(i + 1)}</b><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join("")}</ol>
  <div class="shop-ba"><figure><img src="${img("before.jpg")}" alt="Кадр до команды film" loading="lazy"><figcaption>До film</figcaption></figure><figure><img src="${img("after.jpg")}" alt="Тот же кадр после команды film" loading="lazy"><figcaption>После film</figcaption></figure><figure><img src="${img("before-tesla.jpg")}" alt="Тесла с кофе, кадр до команды film" loading="lazy"><figcaption>До film</figcaption></figure><figure><img src="${img("after-tesla.jpg")}" alt="Тот же кадр с Теслой после команды film" loading="lazy"><figcaption>После film</figcaption></figure></div></section>
 <section class="shop-sec"><div class="sec-h"><h2>Вопросы</h2></div><dl class="shop-faq">${P.faq.map(([q, a]) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("")}</dl></section>
 <section class="band shop-band"><div class="band-in"><div style="grid-column:1/span 8"><p>${esc(P.title)}</p><h2>Гайд, скилл и 5 портфолио одним архивом.</h2><div class="acts">${buy}</div>${promo ? `<p class="shop-promo">До ${esc(until)}, потом ${esc(P.price)}</p>` : ""}</div><img src="/img/listen.webp" alt="Робот rapgoff слушает в наушниках" width="355" height="420" loading="lazy"></div></section>
</div></section>`;
  fs.writeFileSync(path.join(dir, "index.html"), page({ title: `${P.title} — rapgoff`, desc: P.lead, url: `/${P.slug}/`, body, cls: "page", og: img(P.cover), robots: P.live ? "" : "noindex, nofollow" }));
}
fs.writeFileSync(path.join(OUT, "404.html"), page({ title: "Не найдено — rapgof", desc: "", url: "/404", cls: "page", body: `<section class="err"><div class="wrap"><img src="/img/wave.webp" alt="Робот rapgoff машет лапой" width="381" height="420"><p class="lab">ошибка 404</p><h1>Такой страницы нет</h1><p>Возможно, материал переехал. Поищи в индексе.</p><a class="btn btn-p" href="/#cat"><span>Открыть индекс</span>${ICO.ar}</a></div></section>` }));

fs.writeFileSync(path.join(OUT, ".state"), JSON.stringify({ items: items.map((x) => x.slug), shop: SHOP.map((P) => [P.slug, P.live, !!(P.launch_price && P.launch_until && Date.parse(P.launch_until) > Date.now())]) }) + "\n");
console.log(`built ${items.length} items → docs/`);
