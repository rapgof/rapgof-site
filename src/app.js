// rapgof.com: live wallpaper, copy buttons, index filters (type, tag, search).
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // background: vertical loop on phones, horizontal on wide screens (poster only when reduced motion)
  const v = document.getElementById("bgv");
  if (v) {
    const port = matchMedia("(orientation: portrait)").matches;
    v.poster = port ? "/bg/orbit-v.jpg" : "/bg/orbit-h.jpg";
    if (!reduce) { v.src = port ? "/bg/orbit-v.mp4" : "/bg/orbit-h.mp4"; v.play?.().catch(() => {}); }
  }

  // toast
  const toast = document.querySelector(".toast");
  let tt;
  const say = (t) => { if (!toast) return; toast.textContent = t; toast.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("on"), 2200); };

  // copy buttons in code / prompt boxes
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]");
    if (!b) return;
    const pre = b.closest(".code")?.querySelector("pre");
    if (!pre) return;
    try { await navigator.clipboard.writeText(pre.innerText); say("Скопировано"); }
    catch { const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); say("Выделил текст: нажми «Копировать»"); }
  });

  // index filters
  const list = document.getElementById("list");
  if (!list) return;
  const norm = (s) => (s || "").toLowerCase().replace(/ё/g, "е");
  const rows = [...list.querySelectorAll(".row")];
  const sks = [...document.querySelectorAll("#skills .sk")], skBox = document.getElementById("skills"), tbl = list.closest(".tbl");
  const q = document.getElementById("q"), clr = document.getElementById("clr"), cnt = document.getElementById("cnt");
  const empty = document.getElementById("empty"), eh = document.getElementById("empty-h"), ep = document.getElementById("empty-p");
  const segs = [...document.querySelectorAll("[data-t]")], tags = [...document.querySelectorAll("[data-g]")];
  const st = { type: "all", tag: null, q: "" };
  const text = {};
  rows.forEach((r) => (text[r.dataset.slug] = norm(r.textContent + " " + r.dataset.tags)));
  fetch("/search.json").then((r) => r.json()).then((d) => { d.forEach((x) => (text[x.slug] = norm(x.text))); apply(); }).catch(() => {});

  function apply() {
    const words = norm(st.q).trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    const isSk = st.type === "skill";
    tbl.classList.toggle("is-sk", isSk);
    skBox.hidden = !isSk;
    if (isSk) for (const k of sks) { const ok = words.every((w) => k.dataset.text.includes(w)); k.hidden = !ok; if (ok) shown++; }
    for (const r of rows) {
      const ok = (st.type === "all" || r.dataset.type === st.type) && (!st.tag || r.dataset.tags.split("|").includes(st.tag)) && words.every((w) => text[r.dataset.slug].includes(w));
      r.hidden = !ok || isSk;
      if (ok && !isSk) shown++;
    }
    cnt.textContent = String(shown).padStart(2, "0");
    segs.forEach((b) => b.setAttribute("aria-pressed", b.dataset.t === st.type));
    tags.forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === st.tag));
    clr.hidden = !st.q;
    const soon = false;
    eh.textContent = soon ? "Скиллы скоро" : "Ничего не нашлось";
    ep.textContent = soon ? "Здесь будут скиллы для Claude: ставишь один раз и вызываешь командой." : "Попробуй другое слово или сбрось фильтры.";
    empty.hidden = shown > 0;
    // filters live in the URL, so a filtered index can be shared and survives Back
    const u = new URL(location), sp = u.searchParams;
    st.q.trim() ? sp.set("q", st.q.trim()) : sp.delete("q");
    st.type !== "all" ? sp.set("t", st.type) : sp.delete("t");
    st.tag ? sp.set("tag", st.tag) : sp.delete("tag");
    history.replaceState(null, "", u);
  }
  q.addEventListener("input", () => { st.q = q.value; apply(); });
  clr.addEventListener("click", () => { st.q = q.value = ""; apply(); q.focus(); });
  segs.forEach((b) => b.addEventListener("click", () => { st.type = b.dataset.t; apply(); }));
  tags.forEach((b) => b.addEventListener("click", () => { st.tag = st.tag === b.dataset.g ? null : b.dataset.g; apply(); }));
  document.addEventListener("click", (e) => { if (e.target.closest("[data-reset]")) { Object.assign(st, { type: "all", tag: null, q: "" }); q.value = ""; apply(); } });
  const sp0 = new URL(location).searchParams;
  const q0 = sp0.get("q"), t0 = sp0.get("t"), g0 = sp0.get("tag");
  if (q0) { st.q = q.value = q0; }
  if (t0 && segs.some((b) => b.dataset.t === t0)) st.type = t0;
  if (g0 && tags.some((b) => b.dataset.g === g0)) st.tag = g0;
  apply();
  // «Последнее добавленное» → skill: open the Claude Skills tab and show that row
  const goSkill = (id, smooth) => {
    const el = document.getElementById(id);
    if (!el || !el.classList.contains("sk")) return false;
    Object.assign(st, { type: "skill", tag: null, q: "" }); q.value = ""; apply();
    el.scrollIntoView({ block: "center", behavior: smooth && !reduce ? "smooth" : "auto" });
    el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit");
    return true;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-sk]");
    if (a && goSkill(a.dataset.sk, true)) { e.preventDefault(); history.replaceState(null, "", "/?t=skill#" + a.dataset.sk); }
  });
  if (location.hash.startsWith("#sk-")) requestAnimationFrame(() => goSkill(location.hash.slice(1), false));
})();

// portfolio loops on the home page: load and play only while visible.
// Phones: the strip is a carousel, only the card in view plays and the counter follows it.
(() => {
  const vids = [...document.querySelectorAll("video[data-loop]")];
  if (!vids.length) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const play = (v) => { if (!v.src) { v.muted = true; v.playsInline = true; v.src = v.dataset.loop; } v.play?.().catch(() => {}); };
  const strip = document.querySelector(".pf-strip"), cnt = document.querySelector(".pf-count b");
  const phone = matchMedia("(max-width: 600px)").matches;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) play(v); else v.pause();
  }), phone ? { root: strip, threshold: 0.6 } : { rootMargin: "120px" });
  vids.forEach((v) => io.observe(v));
  // phones: nothing loads or plays until the strip itself is on screen
  if (phone && strip) {
    vids.forEach((v) => io.unobserve(v));
    let on = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; vids.forEach((v) => io.observe(v)); }
      else if (!e.isIntersecting && on) { on = false; vids.forEach((v) => { io.unobserve(v); v.pause(); }); }
    }, { rootMargin: "120px 0px" }).observe(strip);
  }
  // phones: the counter and the playing card follow the scroll position (IntersectionObserver
  // with the strip as root does not fire reliably in iOS Safari)
  if (phone && strip) {
    const cards = [...strip.querySelectorAll(".pf-card")];
    let cur = -1, raf = 0;
    const sync = () => {
      raf = 0;
      const pad = parseFloat(getComputedStyle(strip).scrollPaddingInlineStart) || 0;
      const x0 = strip.getBoundingClientRect().left + pad;
      let best = 0, d = Infinity;
      cards.forEach((c, i) => { const dd = Math.abs(c.getBoundingClientRect().left - x0); if (dd < d) { d = dd; best = i; } });
      // last card can't snap to the start: at the scroll end it is the current one
      if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2) best = cards.length - 1;
      if (best === cur) return;
      cur = best;
      if (cnt) cnt.textContent = String(best + 1).padStart(2, "0");
      const r = strip.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) cards.forEach((c, i) => { const v = c.querySelector("video[data-loop]"); if (v) i === best ? play(v) : v.pause(); });
    };
    strip.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
    // when the strip comes on screen, start the current card
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { cur = -1; sync(); } }, { threshold: 0.3 }).observe(strip);
  }
  // iOS Low Power Mode blocks autoplay: the first touch starts the visible loops
  addEventListener("touchend", () => vids.forEach((v) => { const r = v.getBoundingClientRect(); if (r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight) play(v); }), { once: true, passive: true });
})();

// home: shop strip photo rail, arrows move one photo; swipe works natively
(() => {
  document.querySelectorAll(".ps-rail").forEach((rail) => {
    const t = rail.querySelector(".ps-track"), prev = rail.querySelector(".ps-prev"), next = rail.querySelector(".ps-next");
    const step = () => (t.firstElementChild?.getBoundingClientRect().width || 200) + 8;
    const sync = () => { prev.disabled = t.scrollLeft < 4; next.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4; };
    prev.addEventListener("click", () => t.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => t.scrollBy({ left: step(), behavior: "smooth" }));
    t.addEventListener("scroll", sync, { passive: true }); addEventListener("resize", sync); sync();
  });
})();
