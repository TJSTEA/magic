/* Magic-Layer: Tabs, Effekte, Scryfall. Läuft nach app.js, ändert dessen Logik nicht. */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  if (!window.gsap) { document.body.classList.add("no-gsap"); $("#start")?.classList.add("on"); return; }

  /* Hintergrund: aufsteigende Funken */
  const cv = $("#embers"), cx = cv.getContext("2d"), P = [];
  let W, H;
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
  size(); addEventListener("resize", size);
  for (let i = 0; i < 70; i++) P.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 2 + .6, v: Math.random() * .55 + .15, a: Math.random() * 6.3 });
  if (!reduce) gsap.ticker.add((t) => {
    cx.clearRect(0, 0, W, H); cx.fillStyle = "#f3c96a";
    for (const p of P) {
      p.y -= p.v; p.x += Math.sin(t * .8 + p.a) * .35;
      if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
      cx.globalAlpha = .2 + .5 * Math.abs(Math.sin(t * 1.4 + p.a));
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill();
    }
  });

  /* Zauberkreis: Runen erzeugen, einzeichnen, langsam drehen */
  const ring = $("#circle");
  if (ring) {
    const g = $("#runes");
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * 6.2832, r1 = 214, r2 = i % 5 ? 226 : 244, n = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ["x1", "y1", "x2", "y2"].forEach((k, j) => n.setAttribute(k, ((j % 2 ? Math.sin(a) : Math.cos(a)) * (j < 2 ? r1 : r2)).toFixed(1)));
      g.append(n);
    }
    gsap.set(ring, { xPercent: -50, yPercent: -50 });
    ring.querySelectorAll("circle,polygon,line").forEach((p) => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    gsap.to(ring.querySelectorAll("circle,polygon,line"), { strokeDashoffset: 0, duration: 3.2, stagger: .02, ease: "power2.inOut", onComplete: () => ring.querySelectorAll("*").forEach((p) => (p.style.strokeDasharray = "none")) });
    if (!reduce) gsap.to(ring, { rotation: 360, duration: 260, repeat: -1, ease: "none" });
  }

  /* Zauberstab-Spur am Mauszeiger */
  const wc = $("#wand"), wx = wc.getContext("2d"), T = [];
  const wsize = () => { wc.width = innerWidth; wc.height = innerHeight; };
  wsize(); addEventListener("resize", wsize);
  addEventListener("pointermove", (e) => {
    if (reduce || e.pointerType === "touch") return;
    for (let i = 0; i < 2; i++) T.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - .5) * 1.4, vy: Math.random() * -1.2 - .2, l: 1, s: Math.random() * 2.4 + .8 });
  });
  gsap.ticker.add(() => {
    wx.clearRect(0, 0, wc.width, wc.height);
    for (let i = T.length - 1; i >= 0; i--) {
      const p = T[i]; p.x += p.vx; p.y += p.vy; p.l -= .022;
      if (p.l <= 0) { T.splice(i, 1); continue; }
      wx.globalAlpha = p.l; wx.fillStyle = "#f6dc8c"; wx.shadowColor = "#e8a93c"; wx.shadowBlur = 10;
      wx.beginPath(); wx.arc(p.x, p.y, p.s * p.l, 0, 6.3); wx.fill();
    }
  });

  /* Tabs */
  const ACC = { start: "#d9ae4e", grundlagen: "#f4ecc9", zugablauf: "#2383d6", schluesselwoerter: "#9a70cc", commander: "#df493e", anfaengertipps: "#28a05e", quiz: "#d9ae4e", karten: "#2383d6" };
  const links = $$(".main-nav a");
  let cur = null;
  function go(id) {
    const next = document.getElementById(id);
    if (!next || !next.classList.contains("page") || id === cur) return;
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
    gsap.to(document.documentElement, { "--acc": ACC[id] || "#d9ae4e", duration: .9 });
    const show = () => {
      $$(".page").forEach((p) => p.classList.remove("on"));
      next.classList.add("on"); scrollTo(0, 0);
      gsap.fromTo(next, { clipPath: "circle(0% at 50% 22%)" }, { clipPath: "circle(150% at 50% 22%)", duration: 1.1, ease: "power2.inOut", clearProps: "clipPath" });
      gsap.fromTo("#circle", { scale: 1.2, opacity: .5 }, { scale: 1, opacity: .15, duration: 1.6, ease: "power3.out" });
      next.querySelectorAll(".section-head h2,.showcase-title").forEach((h) => {
        if (h.children.length) return;
        const t = h.textContent;
        h.innerHTML = [...t].map((c) => `<span class="ch">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
        gsap.from(h.children, { opacity: 0, y: 22, rotationX: -90, filter: "blur(8px)", stagger: .03, duration: .8, delay: .25, ease: "power3.out", onComplete: () => { h.textContent = t; } });
      });
      gsap.from([...next.querySelectorAll(".info-card,.tip-card,.type-card,.card-surface,.turn-step-btn")].slice(0, 20), { y: 36, opacity: 0, rotationX: -12, stagger: .05, duration: .7, ease: "back.out(1.3)", clearProps: "transform,opacity" });
      if (id === "karten" && !$("#cardGrid").children.length) searchCards();
    };
    const old = cur && document.getElementById(cur);
    cur = id; history.replaceState(null, "", "#" + id);
    old ? gsap.to(old, { opacity: 0, y: -14, duration: .22, onComplete: show }) : show();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (document.getElementById(id)?.classList.contains("page")) { e.preventDefault(); go(id); }
  });
  const toKw = () => setTimeout(() => go("schluesselwoerter"), 0);
  $("#heroSearchBtn")?.addEventListener("click", toKw);
  $$("[data-quick-search]").forEach((b) => b.addEventListener("click", toKw));
  $("#heroSearchInput")?.addEventListener("keydown", (e) => e.key === "Enter" && toKw());

  /* Tilt-Effekt (delegiert, funktioniert auch für neu gerenderte Karten) */
  const TILT = ".scry,.info-card,.keyword-card,.tip-card,.type-card";
  document.addEventListener("pointermove", (e) => {
    if (reduce || e.pointerType === "touch") return;
    const el = e.target.closest?.(TILT);
    if (!el) return;
    const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    const k = el.classList.contains("scry") ? 26 : 6;
    gsap.to(el, { rotationY: (x - .5) * k, rotationX: (.5 - y) * k, scale: k > 6 ? 1.06 : 1.01, transformPerspective: 900, duration: .3, overwrite: "auto" });
    el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
  });
  document.addEventListener("pointerout", (e) => {
    const el = e.target.closest?.(TILT);
    if (el && !el.contains(e.relatedTarget)) gsap.to(el, { rotationX: 0, rotationY: 0, scale: 1, duration: .7, ease: "elastic.out(1,.5)" });
  });

  /* Scryfall */
  let last = 0;
  async function api(url) {
    const w = 120 - (Date.now() - last);
    if (w > 0) await new Promise((r) => setTimeout(r, w));
    last = Date.now();
    const r = await fetch(url, { headers: { Accept: "application/json;q=0.9,*/*;q=0.8" } });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).details || "Fehler " + r.status);
    return r.json();
  }
  const slim = (c) => {
    const u = c.image_uris || c.card_faces?.[0]?.image_uris || {};
    return { name: c.name, img: u.normal, big: u.large || u.normal, art: u.art_crop, type: c.type_line, set: c.set_name, rarity: c.rarity, uri: c.scryfall_uri,
      text: c.oracle_text || (c.card_faces || []).map((f) => f.oracle_text).join("\n//\n") };
  };
  function openModal(c) {
    const m = $("#modal");
    m.innerHTML = `<div class="box mtg-frame" role="dialog" aria-label="${esc(c.name)}"><img src="${c.big}" alt="${esc(c.name)}"><div><h3>${esc(c.name)}</h3>
      <p class="meta">${esc(c.type)} · ${esc(c.set)} · ${esc(c.rarity)}</p><p>${esc(c.text).replace(/\n/g, "<br>")}</p>
      <div style="display:flex;gap:.6rem;margin-top:1.2rem;flex-wrap:wrap"><a class="btn btn-secondary btn-sm" href="${esc(c.uri)}" target="_blank" rel="noopener">Scryfall</a><button type="button" class="btn btn-ghost btn-sm" id="mClose">×</button></div></div></div>`;
    m.classList.add("open");
    gsap.fromTo(".box", { scale: .7, opacity: 0, rotationY: -35 }, { scale: 1, opacity: 1, rotationY: 0, duration: .55, ease: "back.out(1.7)" });
    $("#mClose").onclick = closeModal;
  }
  const closeModal = () => gsap.to(".box", { scale: .8, opacity: 0, duration: .22, onComplete: () => $("#modal").classList.remove("open") });
  $("#modal").addEventListener("click", (e) => e.target.id === "modal" && closeModal());
  addEventListener("keydown", (e) => e.key === "Escape" && $("#modal").classList.contains("open") && closeModal());

  /* Kartenregister */
  const cols = new Set();
  let kw = null, nextPage = null;
  $("#cardManas").innerHTML = ["W", "U", "B", "R", "G"].map((s) => `<button type="button" class="chip" data-c="${s}">${s}</button>`).join("");
  $("#cardKw").innerHTML = (typeof KEYWORDS !== "undefined" ? KEYWORDS : []).slice(0, 10).map((k) => `<button type="button" class="chip" data-k="${esc(k.en)}">${esc(k.en)}</button>`).join("");
  $("#cardManas").addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (!b) return; cols.has(b.dataset.c) ? cols.delete(b.dataset.c) : cols.add(b.dataset.c); b.classList.toggle("active"); searchCards(); });
  $("#cardKw").addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; $$("#cardKw .chip").forEach((x) => x.classList.remove("active")); kw = kw === b.dataset.k ? null : b.dataset.k; if (kw) b.classList.add("active"); searchCards(); });
  async function searchCards(more) {
    const g = $("#cardGrid");
    try {
      let j;
      if (more && nextPage) j = await api(nextPage);
      else {
        let q = $("#cardQ").value.trim();
        if (cols.size) q += " c>=" + [...cols].join("");
        if (kw) q += ` o:"${kw}"`;
        if (!q.trim()) q = "r:mythic";
        g.innerHTML = '<p class="msg">Das Archiv wird durchsucht …</p>';
        j = await api("https://api.scryfall.com/cards/search?unique=cards&order=edhrec&q=" + encodeURIComponent(q + " game:paper"));
      }
      nextPage = j.has_more ? j.next_page : null; $("#cardMore").hidden = !nextPage;
      if (!more) g.innerHTML = "";
      const from = g.children.length;
      j.data.map(slim).filter((c) => c.img).forEach((c) => {
        const d = document.createElement("div"); d.className = "scry";
        d.innerHTML = `<img loading="lazy" src="${c.img}" alt="${esc(c.name)}"><i class="holo"></i>`;
        d.onclick = () => openModal(c); g.append(d);
      });
      gsap.from([...g.children].slice(from), { y: 50, opacity: 0, rotationX: -25, stagger: .03, duration: .7, ease: "back.out(1.5)", clearProps: "transform,opacity" });
    } catch (err) { g.innerHTML = `<p class="msg">${esc(err.message)}. Ändere die Suche und versuche es erneut.</p>`; $("#cardMore").hidden = true; }
  }
  $("#cardGo").onclick = () => searchCards();
  $("#cardQ").addEventListener("keydown", (e) => e.key === "Enter" && searchCards());
  $("#cardMore").onclick = () => searchCards(true);

  /* Schaukasten: ein Request, zufällige Auswahl aus den beliebtesten Mythics */
  let S = [], si = 0, timer;
  function showAt(i, dir = 1) {
    si = (i + S.length) % S.length;
    const c = S[si], old = $("#scard img"), img = new Image();
    img.alt = c.name; img.src = c.img; img.onclick = () => openModal(c);
    img.onload = () => {
      $("#scard").append(img);
      gsap.fromTo(img, { x: 120 * dir, rotationY: -50 * dir, opacity: 0 }, { x: 0, rotationY: 0, opacity: 1, duration: .9, ease: "power3.out" });
      if (old) gsap.to(old, { x: -120 * dir, rotationY: 50 * dir, opacity: 0, duration: .6, onComplete: () => old.remove() });
      $("#sbg").style.backgroundImage = `url(${c.art})`;
      gsap.fromTo("#sbg", { scale: 1.15, opacity: .3 }, { scale: 1, opacity: 1, duration: 1.4 });
      $("#stitle").textContent = c.name; gsap.fromTo("#stitle", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .8, delay: .3 });
    };
  }
  const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => document.hidden || cur !== "start" || showAt(si + 1), 6500); };
  $("#sn").onclick = () => { showAt(si + 1); auto(); };
  $("#sp").onclick = () => { showAt(si - 1, -1); auto(); };
  addEventListener("keydown", (e) => { if (cur === "start" && S.length && !$("#modal").classList.contains("open")) { if (e.key === "ArrowRight") $("#sn").click(); if (e.key === "ArrowLeft") $("#sp").click(); } });
  api("https://api.scryfall.com/cards/search?unique=cards&order=edhrec&q=" + encodeURIComponent("r:mythic game:paper"))
    .then((j) => { S = j.data.map(slim).filter((c) => c.img && c.art).sort(() => Math.random() - .5).slice(0, 9); if (S.length) { showAt(0); auto(); } })
    .catch(() => { $("#stitle").textContent = "Der Schaukasten benötigt eine Internetverbindung."; });

  /* Start */
  const h = location.hash.slice(1);
  go(ACC[h] ? h : "start");
  gsap.from(".hero h1", { opacity: 0, y: 30, duration: 1.2, ease: "power3.out", delay: .2 });
})();
