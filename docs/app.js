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
    for (const row of rows) {
      const okType = type === "all" || row.dataset.type === type;
      const hay = index[row.dataset.slug] || norm(row.textContent);
      const okQ = words.every((w) => hay.includes(w));
      row.hidden = !(okType && okQ);
      if (!row.hidden) shown++;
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
