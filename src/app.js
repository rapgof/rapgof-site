// Поиск по всем выпускам (гайды и промпты вперемешку), вкладки Все/Гайды/Промпты, кнопки «Скопировать».
(function () {
  const norm = (s) => (s || "").toLowerCase().replace(/ё/g, "е");

  // copy buttons (guide pages and home)
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const pre = b.closest(".code")?.querySelector("pre");
    if (!pre) return;
    try { await navigator.clipboard.writeText(pre.innerText); } catch { const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); document.execCommand("copy"); }
    const t = b.textContent; b.textContent = "Скопировано ✓"; b.classList.add("copied");
    setTimeout(() => { b.textContent = t; b.classList.remove("copied"); }, 1600);
  });

  const list = document.getElementById("items");
  if (!list) return;
  const input = document.getElementById("q");
  const clear = document.getElementById("clear");
  const empty = document.getElementById("empty");
  const feat = document.getElementById("feat");
  const head = document.getElementById("list-head");
  const tabs = [...document.querySelectorAll(".tab[data-type]")];
  const rows = [...list.querySelectorAll(".item")];
  let index = {};
  let type = "all";

  fetch("/search.json").then((r) => r.json()).then((d) => { for (const it of d) index[it.slug] = norm([it.title, it.desc, it.tags.join(" "), it.tool, it.text].join(" ")); apply(); });

  function apply() {
    const q = norm(input.value).trim();
    const words = q.split(/\s+/).filter(Boolean);
    let shown = 0;
    const was = new Set(rows.filter((r) => !r.hidden));
    for (const row of rows) {
      const okType = type === "all" || row.dataset.type === type;
      const hay = index[row.dataset.slug] || norm(row.textContent);
      const okQ = words.every((w) => hay.includes(w));
      row.hidden = !(okType && okQ);
      if (!row.hidden) { shown++; if (!was.has(row) && typeof gsap !== "undefined") gsap.fromTo(row, { x: -14, opacity: 0 }, { x: 0, opacity: 1, duration: .35, ease: "power2.out", delay: .04 * shown }); }
    }
    const filtering = words.length > 0 || type !== "all";
    feat.hidden = filtering;
    head.textContent = words.length ? `Найдено: ${shown}` : type === "guide" ? "Все гайды" : type === "prompt" ? "Все промпты" : "Все выпуски";
    empty.style.display = shown ? "none" : "flex";
    clear.hidden = !input.value;
    const u = new URL(location); words.length ? u.searchParams.set("q", input.value.trim()) : u.searchParams.delete("q"); history.replaceState(null, "", u);
  }

  input.addEventListener("input", apply);
  clear.addEventListener("click", () => { input.value = ""; apply(); input.focus(); });
  for (const t of tabs) t.addEventListener("click", () => { type = t.dataset.type; tabs.forEach((x) => x.setAttribute("aria-pressed", x === t)); apply(); });
  const q0 = new URL(location).searchParams.get("q"); if (q0) input.value = q0;
  apply();
})();

// ---------- motion: video bg, hero reveal, buddy, counters, tabs knob, scroll reveals, cover tilt ----------
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  // background: vertical loop on phones, horizontal on wide screens (poster only when reduced motion)
  const v = document.querySelector(".bgv");
  if (v) {
    const wide = matchMedia("(min-aspect-ratio: 1/1)").matches;
    v.poster = wide ? "/bg/orbit-h.jpg" : "/bg/orbit-v.jpg";
    if (!reduce) { v.src = wide ? v.dataset.h : v.dataset.v; v.play().catch(() => {}); }
  }

  // tabs: sliding knob
  const tabs = document.querySelector(".tabs");
  if (tabs) {
    const knob = document.createElement("span"); knob.className = "knob"; tabs.prepend(knob);
    const place = () => { const t = tabs.querySelector('.tab[aria-pressed="true"]'); if (!t) return; knob.style.width = t.offsetWidth + "px"; knob.style.transform = `translateX(${t.offsetLeft}px)`; };
    tabs.addEventListener("click", () => requestAnimationFrame(place));
    addEventListener("resize", place); document.fonts?.ready.then(place); place();
  }

  const hero = document.querySelector(".hero");
  const ready = () => typeof gsap !== "undefined";
  const go = () => {
    if (!ready()) return;
    if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
    if (reduce) { hero?.classList.add("on"); return; }

    // hero: words rise one by one, then the lime marker draws
    if (hero) {
      const h1 = hero.querySelector("h1");
      const split = (el) => { for (const n of [...el.childNodes]) { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach((p) => { if (!p) return; if (/^\s+$/.test(p)) f.append(p); else { const s = document.createElement("span"); s.className = "w"; s.textContent = p; f.append(s); } }); n.replaceWith(f); } else if (n.classList?.contains("hl")) { n.classList.add("w"); } } };
      split(h1);
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(hero.querySelector(".label"), { y: 12, opacity: 0, duration: .5 })
        .from(h1.querySelectorAll(".w"), { yPercent: 60, opacity: 0, duration: .7, stagger: .07 }, "-=.25")
        .add(() => hero.classList.add("on"), "-=.35")
        .from(hero.querySelector(".lead"), { y: 14, opacity: 0, duration: .6 }, "-=.3")
        .from(".buddy .hop", { scale: 0, y: 40, rotate: -12, duration: .8, ease: "back.out(1.8)", transformOrigin: "50% 100%" }, .15);
    }
    // article header
    const ah = document.querySelector(".ahead");
    if (ah) gsap.from(ah.children, { y: 22, opacity: 0, duration: .6, stagger: .07, ease: "power3.out" });

    // counters
    document.querySelectorAll("[data-count]").forEach((b) => { const o = { n: 0 }; gsap.to(o, { n: +b.dataset.count, duration: 1.2, delay: .5, ease: "power2.out", onUpdate: () => (b.textContent = Math.round(o.n)) }); });

    // scroll reveals
    if (typeof ScrollTrigger !== "undefined") {
      const els = gsap.utils.toArray(".search, .spec, .feat > *, .list, .item, .body > *, .end, .foot");
      gsap.set(els, { y: 26, opacity: 0 });
      ScrollTrigger.batch(els, { start: "top 92%", once: true, onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: .6, ease: "power3.out", stagger: .06, overwrite: true }) });
    }
  };
  if (ready()) go(); else addEventListener("load", go);
  if (!ready() && hero) setTimeout(() => hero.classList.add("on"), 1200);

  // buddy: follows the pointer, hops and changes pose on tap
  const buddy = document.querySelector(".buddy");
  if (buddy && !reduce) {
    const img = buddy.querySelector("img"), hop = buddy.querySelector(".hop");
    const poses = img.dataset.poses.split(",");
    let i = 0;
    addEventListener("pointermove", (e) => {
      const r = buddy.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
      buddy.style.transform = `translate(${dx * 10}px, ${dy * 6}px) rotate(${dx * 8}deg)`;
    }, { passive: true });
    buddy.style.transition = "transform .4s cubic-bezier(.2,.8,.2,1)";
    buddy.addEventListener("click", () => {
      i = (i + 1) % poses.length;
      if (!ready()) { img.src = `/img/${poses[i]}.png`; return; }
      gsap.timeline()
        .to(hop, { y: -34, scaleY: 1.06, scaleX: .94, duration: .22, ease: "power2.out" })
        .add(() => { img.src = `/img/${poses[i]}.png`; img.className = "masc " + (poses[i] === "point" ? "" : poses[i]); })
        .to(hop, { y: 0, scaleY: .9, scaleX: 1.08, duration: .2, ease: "power2.in" })
        .to(hop, { scaleY: 1, scaleX: 1, duration: .4, ease: "elastic.out(1,.4)" });
    });
    // nothing found → the buddy gets scared
    const q = document.getElementById("q");
    q?.addEventListener("input", () => setTimeout(() => {
      const none = document.getElementById("empty")?.style.display === "flex";
      const want = none ? "jump" : poses[i];
      if (!img.src.endsWith(`/${want}.png`)) { img.src = `/img/${want}.png`; img.className = "masc " + (want === "point" ? "" : want); }
    }, 0));
  }

  // covers: 3D tilt + glare following the finger/cursor
  if (!reduce) document.querySelectorAll(".cover").forEach((c) => {
    const move = (x, y) => { const r = c.getBoundingClientRect(); const px = (x - r.left) / r.width, py = (y - r.top) / r.height;
      c.classList.add("tilting"); c.style.transform = `perspective(700px) rotateY(${(px - .5) * 14}deg) rotateX(${(.5 - py) * 12}deg)`;
      c.style.setProperty("--gx", px * 100 + "%"); c.style.setProperty("--gy", py * 100 + "%"); c.style.setProperty("--go", 1); };
    const leave = () => { c.classList.remove("tilting"); c.style.transform = ""; c.style.setProperty("--go", 0); };
    c.addEventListener("pointermove", (e) => move(e.clientX, e.clientY));
    c.addEventListener("pointerleave", leave);
    c.addEventListener("touchmove", (e) => { const t = e.touches[0]; move(t.clientX, t.clientY); }, { passive: true });
    c.addEventListener("touchend", leave);
  });
})();
