// rapgof.com builder: content/*.md (frontmatter + markdown) → docs/ (GitHub Pages).
// Frontmatter keys: n, type (guide|prompt|workflow|review), slug, title, desc, tool, tags (comma list), date (YYYY-MM-DD),
// reel (Instagram URL of the reel/carousel), source (reel|carousel), cover (its cover image in content/files/),
// pdf (file in content/files/), draft (true = not built).
// Code blocks become copy boxes; ```prompt blocks are highlighted lime.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.join(ROOT, "docs");
const YEAR = 2026;
const V = Date.now().toString(36);
const IG = "https://instagram.com/rapgoff";
const TG = "https://t.me/rapgof";

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const pad = (n) => String(n).padStart(2, "0");
const ruDate = (d) => (d ? d.split("-").reverse().join(".") : "");
const TYPE = { guide: "гайд", prompt: "промпт", workflow: "воркфлоу", review: "обзор" };
const TABS = { guide: "Гайды", prompt: "Промпты", workflow: "Воркфлоу", review: "Обзоры" };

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
  fm.type = TYPE[fm.type] ? fm.type : "guide";
  fm.source = fm.source === "carousel" ? "carousel" : "reel";
  fm.body = m[2];
  return fm;
}

// markdown: code → copy box
const renderer = new marked.Renderer();
renderer.code = ({ text, lang }) => {
  const isPrompt = (lang || "").startsWith("prompt");
  return `<div class="code${isPrompt ? " prompt" : ""}"><div class="bar"><span class="label">${isPrompt ? "промпт" : esc(lang || "код")}</span><button class="btn sm${isPrompt ? " lime" : ""}" data-copy>Скопировать</button></div><pre>${esc(text)}</pre></div>`;
};
renderer.link = ({ href, text }) => `<a href="${esc(href)}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
marked.use({ renderer, gfm: true });

const items = fs.readdirSync(path.join(ROOT, "content")).filter((f) => f.endsWith(".md")).map((f) => parse(path.join(ROOT, "content", f))).filter((x) => !x.draft).sort((a, b) => b.n - a.n);

const IGICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
const TGICON = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 4.2 2.9 11.4c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.7.4.9.9.9.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.8-1.4-1.4zM8.6 13.9l9.4-5.9c.4-.3.8-.1.5.2l-7.8 7-.3 3.3-1.8-4.6z"/></svg>`;

const page = ({ title, desc, url, body, home }) => `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="https://rapgof.com${url}"><meta property="og:image" content="https://rapgof.com/img/avatar.jpg"><meta name="theme-color" content="#2A2B2D">
<link rel="icon" href="/img/avatar.jpg"><link rel="preload" href="/InterVariable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v=${V}"></head><body>
<div class="bg" aria-hidden="true"><video class="bgv" autoplay muted loop playsinline preload="auto" poster="/bg/orbit-v.jpg" data-v="/bg/orbit-v.mp4" data-h="/bg/orbit-h.mp4"></video><div class="veil"></div><div class="grain"></div></div><div class="wrap">
<header class="top"><a class="brand" href="/"><img src="/img/avatar.jpg" alt=""><b>rapgoff</b> · ${home ? "гайды и промпты" : "← все выпуски"}</a></header>
${body}
<footer class="foot">
 <div class="links"><a class="btn" href="${IG}" target="_blank" rel="noopener">${IGICON} rapgoff</a><a class="btn lime" href="${TG}" target="_blank" rel="noopener">${TGICON} Написать мне</a></div>
 <small>© ${YEAR} rapgoff · Все права защищены</small>
</footer></div><script src="/js/gsap.min.js" defer></script><script src="/js/ScrollTrigger.min.js" defer></script><script src="/app.js?v=${V}" defer></script></body></html>`;

const meta = (it) => [it.tool, ...it.tags].filter(Boolean).map((t) => `<span class="pill">${esc(t)}</span>`).join("");
const typePill = (it) => `<span class="pill${it.type !== "guide" ? " type-" + it.type : ""}">${TYPE[it.type]}</span>`;
const url = (it) => `/g/${it.slug}/`;
const coverUrl = (it) => (it.cover ? `${url(it)}cover${path.extname(it.cover)}` : "");
const watch = (it) => (it.source === "carousel" ? "Смотреть карусель" : "Смотреть рилс");
// cover of the reel/carousel the issue came from; tap opens it in Instagram
function coverBlock(it, size) {
  if (!it.cover) return "";
  const vt = size === "big" ? ` style="view-transition-name:cv-${it.n}"` : "";
  const img = `<img src="${coverUrl(it)}" alt="Обложка: ${esc(it.title)}" loading="${size === "big" ? "eager" : "lazy"}"${vt}>`;
  const tag = it.reel ? `<span class="play">${it.source === "carousel" ? "▦" : "▶"} ${watch(it)}</span>` : "";
  return it.reel ? `<a class="cover ${size}" href="${esc(it.reel)}" target="_blank" rel="noopener">${img}${tag}</a>` : `<div class="cover ${size}">${img}</div>`;
}
const plain = (md) => md.replace(/```[\s\S]*?```/g, (c) => c.replace(/```\w*/g, "")).replace(/[#>*_`|\[\]()-]/g, " ").replace(/\s+/g, " ").trim();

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
  let pdfBtn = "";
  if (it.pdf) {
    fs.copyFileSync(path.join(ROOT, "content/files", it.pdf), path.join(dir, it.pdf));
    pdfBtn = `<a class="btn lime" href="${url(it)}${esc(it.pdf)}" download>Скачать PDF</a>`;
  }
  if (it.cover) fs.copyFileSync(path.join(ROOT, "content/files", it.cover), path.join(dir, "cover" + path.extname(it.cover)));
  const reelBtn = it.reel ? `<a class="btn" href="${esc(it.reel)}" target="_blank" rel="noopener">${watch(it)}</a>` : "";
  const body = `<article style="display:grid;gap:26px">
 <div class="ahead">
  ${coverBlock(it, "big")}
  <p class="label">выпуск ${pad(it.n)} · ${TYPE[it.type]}${it.date ? " · " + ruDate(it.date) : ""}</p>
  <h1 style="font-size:clamp(34px,7vw,58px)">${esc(it.title)}</h1>
  ${it.desc ? `<p class="lead">${esc(it.desc)}</p>` : ""}
  <div class="pills">${meta(it)}</div>
  ${pdfBtn || reelBtn ? `<div class="btns">${pdfBtn}${reelBtn}</div>` : ""}
 </div>
 <div class="body">${marked.parse(it.body)}</div>
 <div class="end glass" style="padding:16px 18px"><img class="masc" src="/img/listen.png" alt=""><div><b>Получилось? Отметь меня в сторис</b><div class="muted" style="font-size:14px">Новые выпуски каждую неделю в <a href="${IG}" target="_blank" rel="noopener" style="color:var(--lime)">@rapgoff</a></div></div></div>
 <a class="back" href="/">← все выпуски</a>
</article>`;
  fs.writeFileSync(path.join(dir, "index.html"), page({ title: `${it.title} — rapgof`, desc: it.desc, url: url(it), body }));
}

// search index
fs.writeFileSync(path.join(OUT, "search.json"), JSON.stringify(items.map((it) => ({ slug: it.slug, n: it.n, type: it.type, title: it.title, desc: it.desc, tool: it.tool || "", tags: it.tags, text: plain(it.body) }))));

// home
const guides = items.filter((x) => x.type === "guide").length;
const prompts = items.filter((x) => x.type === "prompt").length;
const latest = items[0];
const row = (it) => `<a class="item" href="${url(it)}" data-slug="${esc(it.slug)}" data-type="${it.type}">${it.cover ? `<img class="thumb" src="${coverUrl(it)}" alt="" loading="lazy" style="view-transition-name:cv-${it.n}">` : `<span class="thumb none">${pad(it.n)}</span>`}<span><span class="n">${pad(it.n)}</span><b>${esc(it.title)}</b><small>${typePill(it)}${esc([it.tool, ...it.tags].filter(Boolean).join(" · "))}</small></span><span class="ar">→</span></a>`;
const home = `
<div class="tabs" role="group" aria-label="Тип"><button class="tab" data-type="all" aria-pressed="true">Все <span class="cnt">${items.length}</span></button>${Object.keys(TABS).filter((t) => items.some((x) => x.type === t)).map((t) => `<button class="tab" data-type="${t}" aria-pressed="false">${TABS[t]}</button>`).join("")}</div>
<section class="hero">
 <button class="buddy" type="button" aria-label="Пушистик"><span class="hop"><img class="masc" src="/img/point.png" alt="" data-poses="point,wave,listen,jump"></span></button>
 <p class="label">промпты · гайды · воркфлоу · обзоры</p>
 <h1>Всё из рилсов — <span class="hl">по шагам</span></h1>
 <p class="lead">В рилсе коротко, здесь полностью: промпты целиком, шаги, ссылки и цены. Бесплатно, без регистрации.</p>
</section>
<label class="glass search"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" fill="none" stroke="#9a9a93" stroke-width="2.6"/><path d="M15 15l6 6" stroke="#9a9a93" stroke-width="2.6" stroke-linecap="round"/></svg><input id="q" type="search" placeholder="Поиск: видео, Claude, озвучка…" autocomplete="off" enterkeyhint="search" aria-label="Поиск по гайдам и промптам"><button id="clear" class="clear" type="button" aria-label="Очистить" hidden>×</button></label>
<div class="glass spec">${Object.keys(TABS).filter((t) => items.some((x) => x.type === t)).map((t) => `<div class="r"><span>${TABS[t]}</span><b data-count="${items.filter((x) => x.type === t).length}">${items.filter((x) => x.type === t).length}</b></div>`).join("")}<div class="r"><span>Доступ</span><b>БЕСПЛАТНО</b></div></div>
${latest ? `<section class="feat" id="feat"><p class="label">свежий · выпуск ${pad(latest.n)} · ${TYPE[latest.type]}</p><h2>${esc(latest.title)}</h2>
 <div class="glass card${latest.cover ? " with-cover" : ""}">${coverBlock(latest, "mid")}<div class="txt">${latest.desc ? `<p>${esc(latest.desc)}</p>` : ""}<div class="pills">${meta(latest)}</div><div class="btns"><a class="btn lime" href="${url(latest)}">Открыть ${TYPE[latest.type]} →</a>${latest.reel ? `<a class="btn" href="${esc(latest.reel)}" target="_blank" rel="noopener">${watch(latest)}</a>` : ""}</div></div></div></section>` : `<div id="feat"></div>`}
<section class="glass list"><div class="head"><p class="label" id="list-head">Все выпуски</p></div>
 <div id="items">${items.map(row).join("")}</div>
 <div class="empty" id="empty"><img class="masc" src="/img/jump.png" alt=""><div><b>Ничего не нашлось</b><div class="muted" style="font-size:14px">Попробуй другое слово или <a href="${TG}" style="color:var(--lime)">напиши мне</a></div></div></div>
</section>`;
fs.writeFileSync(path.join(OUT, "index.html"), page({ title: "rapgof — гайды и промпты из рилсов", desc: "Бесплатные гайды и промпты из рилсов @rapgoff: шаги, промпты и ссылки, чтобы повторить за минуту.", url: "/", body: home, home: true }));
fs.writeFileSync(path.join(OUT, "404.html"), page({ title: "Не найдено — rapgof", desc: "", url: "/404", body: `<section class="hero"><img class="masc" src="/img/jump.png" alt=""><p class="label">ошибка 404</p><h1>Такой страницы <span class="hl">нет</span></h1><p class="lead">Возможно, гайд переехал. Поищи на главной.</p><div class="btns"><a class="btn lime" href="/">На главную →</a></div></section>`, home: true }));

console.log(`built ${items.length} items (${guides} guides, ${prompts} prompts) → docs/`);
