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
})();

// portfolio loops on the home page: load and play only while visible
(() => {
  const vids = [...document.querySelectorAll("video[data-loop]")];
  if (!vids.length) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.loop; v.play?.().catch(() => {}); } else v.pause();
  }), { rootMargin: "120px" });
  vids.forEach((v) => io.observe(v));
})();
