/* Magic-Layer: Seiten-Tabs, Glut-Hintergrund, Zauberkreis, Scryfall-Kartenregister, Schaukasten.
   Läuft nach app.js. Bewusst OHNE Maus-Effekte: keine Mauszeiger-Spur, kein Kippen/Skalieren,
   kein Holo-Glanz bei Hover. GSAP (CDN) ist optional — ohne GSAP funktioniert alles, nur ohne
   Übergangsanimationen. */
(() => {
  "use strict";
  function init() {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  // Bewegung: Startwert aus Systemeinstellung bzw. gespeicherter Wahl (Kopf-Skript in index.html), umschaltbar im Header
  const reduce = () => document.documentElement.classList.contains("motion-off");
  const G = window.gsap || null;
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const t = (key) => UI_STRINGS[document.documentElement.lang === "en" ? "en" : "de"][key] || key;

  /* Hintergrund: aufsteigende Glut-Funken (unabhängig von GSAP) */
  const cv = $("#embers");
  if (cv) {
    const cx = cv.getContext("2d"), P = [];
    let W, H, running = false, lastDraw = 0;
    const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    size(); addEventListener("resize", size);
    for (let i = 0; i < 70; i++) P.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 2 + .6, v: Math.random() * .55 + .15, a: Math.random() * 6.3 });
    const tick = (ms) => {
      if (reduce() || document.hidden) { running = false; cx.clearRect(0, 0, W, H); return; }
      requestAnimationFrame(tick);
      if (ms - lastDraw < 32) return; // 30 fps genügen für langsam steigende Funken (halbe Zeichenarbeit)
      const dt = Math.min(3, (ms - lastDraw) / 16.7); // Geschwindigkeit unabhängig von der Bildrate
      lastDraw = ms;
      const s = ms / 1000;
      cx.clearRect(0, 0, W, H); cx.fillStyle = "#ff6a4d";
      for (const p of P) {
        p.y -= p.v * dt; p.x += Math.sin(s * .8 + p.a) * .35 * dt;
        if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
        cx.globalAlpha = .15 + .45 * Math.abs(Math.sin(s * 1.4 + p.a));
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fill();
      }
    };
    const start = () => { if (!running && !reduce() && !document.hidden) { running = true; requestAnimationFrame(tick); } };
    document.addEventListener("visibilitychange", start);
    document.addEventListener("mtg:motion", start);
    start();
  }

  /* Schalter „Animationen anhalten / fortsetzen“ (WCAG 2.2.2) */
  const motionBtn = $("#motionToggle");
  const motionLabel = () => {
    if (!motionBtn) return;
    const off = reduce();
    const label = t(off ? "motionPlay" : "motionPause");
    motionBtn.setAttribute("aria-pressed", String(off));
    motionBtn.setAttribute("aria-label", label);
    motionBtn.title = label;
    motionBtn.firstElementChild.textContent = off ? "▶" : "❚❚";
  };
  if (motionBtn) {
    motionBtn.addEventListener("click", () => {
      const off = document.documentElement.classList.toggle("motion-off");
      try { localStorage.setItem("mtg_motion", off ? "off" : "on"); } catch (_) { /* ignorieren */ }
      motionLabel();
      document.dispatchEvent(new CustomEvent("mtg:motion"));
    });
    // nach dem Sprachwechsel (app.js reagiert zuerst) Beschriftung aktualisieren
    $("#langSwitch")?.addEventListener("click", () => setTimeout(motionLabel, 0));
    motionLabel();
  }

  /* Zauberkreis: Runen erzeugen; Einzeichnen und Drehen laufen per CSS */
  const ring = $("#circle");
  if (ring) {
    const g = $("#runes");
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * 6.2832, r1 = 214, r2 = i % 5 ? 226 : 244, n = document.createElementNS("http://www.w3.org/2000/svg", "line");
      ["x1", "y1", "x2", "y2"].forEach((k, j) => n.setAttribute(k, ((j % 2 ? Math.sin(a) : Math.cos(a)) * (j < 2 ? r1 : r2)).toFixed(1)));
      g.append(n);
    }
    ring.querySelectorAll("circle,polygon,line").forEach((p) => p.setAttribute("pathLength", "1"));
  }

  /* Tabs */
  const ACC = { start: "#d6322e", grundlagen: "#e8a07a", zugablauf: "#ff5a46", schluesselwoerter: "#c9302c", commander: "#ff3b2f", anfaengertipps: "#e0793a", karten: "#c9a45c" };
  const links = $$(".main-nav a");
  let cur = null;
  const setAcc = (c) => (G ? G.to(document.documentElement, { "--acc": c, duration: .9 }) : document.documentElement.style.setProperty("--acc", c));

  function go(id, focusHeading) {
    const next = document.getElementById(id);
    if (!next || !next.classList.contains("page") || id === cur) return;
    links.forEach((a) => {
      const on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    setAcc(ACC[id] || ACC.start);
    const show = () => {
      $$(".page").forEach((p) => p.classList.remove("on"));
      next.classList.add("on"); scrollTo(0, 0);
      if (G && !reduce()) {
        G.fromTo(next, { clipPath: "circle(0% at 50% 22%)" }, { clipPath: "circle(150% at 50% 22%)", duration: 1.1, ease: "power2.inOut", clearProps: "clipPath" });
        next.querySelectorAll(".section-head h2,.showcase-title").forEach((h) => {
          if (h.children.length) return;
          const txt = h.textContent;
          h.innerHTML = [...txt].map((c) => `<span class="ch">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
          G.from(h.children, { opacity: 0, y: 22, rotationX: -90, filter: "blur(8px)", stagger: .03, duration: .8, delay: .25, ease: "power3.out", onComplete: () => { h.textContent = txt; } });
        });
        G.from([...next.querySelectorAll(".info-card,.tip-card,.type-card,.card-surface,.turn-step-btn")].slice(0, 20), { y: 36, opacity: 0, stagger: .05, duration: .7, ease: "back.out(1.3)", clearProps: "transform,opacity" });
      }
      if (focusHeading) {
        const head = next.querySelector("h1, h2");
        if (head) { head.setAttribute("tabindex", "-1"); head.focus({ preventScroll: true }); }
      }
      if (id === "karten" && !$("#cardGrid").children.length) searchCards();
    };
    const old = cur && document.getElementById(cur);
    cur = id; history.replaceState(null, "", "#" + id);
    if (old && G && !reduce()) {
      G.to(old, { opacity: 0, y: -14, duration: .22, onComplete: () => { G.set(old, { clearProps: "opacity,transform" }); show(); } });
    } else show();
  }
  window.mtgGo = (id) => go(id, true);
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (document.getElementById(id)?.classList.contains("page")) { e.preventDefault(); go(id, true); }
  });
  addEventListener("hashchange", () => { const h = location.hash.slice(1); if (ACC[h]) go(h, true); });

  /* Scryfall */
  let last = 0;
  async function api(url) {
    const w = 120 - (Date.now() - last);
    if (w > 0) await new Promise((r) => setTimeout(r, w));
    last = Date.now();
    const r = await fetch(url, { headers: { Accept: "application/json;q=0.9,*/*;q=0.8" } });
    if (r.status === 404) return { data: [], has_more: false };
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).details || "Fehler " + r.status);
    return r.json();
  }
  const slim = (c) => {
    const u = c.image_uris || c.card_faces?.[0]?.image_uris || {};
    return { name: c.name, img: u.normal, big: u.large || u.normal, art: u.art_crop, type: c.type_line, set: c.set_name, rarity: c.rarity, uri: c.scryfall_uri,
      text: c.oracle_text || (c.card_faces || []).map((f) => f.oracle_text).join("\n//\n") };
  };

  /* Großansicht (Dialog mit Fokusführung) */
  let opener = null;
  function openModal(c) {
    opener = document.activeElement;
    const m = $("#modal");
    m.innerHTML = `<div class="box mtg-frame" role="dialog" aria-modal="true" aria-label="${esc(c.name)}"><img src="${esc(c.big)}" alt="${esc(c.name)}"><div><h3>${esc(c.name)}</h3>
      <p class="meta">${esc(c.type)} · ${esc(c.set)} · ${esc(c.rarity)}</p><p>${esc(c.text).replace(/\n/g, "<br>")}</p>
      <div class="modal-actions"><a class="btn btn-secondary btn-sm" href="${esc(c.uri)}" target="_blank" rel="noopener">Scryfall</a><button type="button" class="btn btn-ghost btn-sm" id="mClose" aria-label="${esc(t("modalClose"))}">×</button></div></div></div>`;
    m.classList.add("open");
    if (G && !reduce()) G.fromTo(".box", { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .35, ease: "power2.out" });
    $("#mClose").onclick = closeModal;
    $("#mClose").focus();
  }
  function closeModal() {
    const m = $("#modal");
    const done = () => { m.classList.remove("open"); m.innerHTML = ""; if (opener && opener.focus) opener.focus(); };
    if (G && !reduce()) G.to(".box", { scale: .9, opacity: 0, duration: .2, onComplete: done }); else done();
  }
  $("#modal").addEventListener("click", (e) => e.target.id === "modal" && closeModal());
  addEventListener("keydown", (e) => {
    if (!$("#modal").classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") { // Fokus im Dialog halten
      const f = $$("#modal a, #modal button");
      if (!f.length) return;
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });

  /* Kartenregister */
  const cols = new Set();
  let kw = null, nextPage = null;
  const CARD_KW = ["Flying", "Reach", "First Strike", "Double Strike", "Deathtouch", "Trample", "Lifelink", "Vigilance", "Haste", "Menace"];
  $("#cardManas").innerHTML = ["W", "U", "B", "R", "G"].map((s) => `<button type="button" class="chip" data-c="${s}" aria-pressed="false">${s}</button>`).join("");
  $("#cardKw").innerHTML = CARD_KW.map((k) => `<button type="button" class="chip" data-k="${esc(k)}" aria-pressed="false">${esc(k)}</button>`).join("");
  $("#cardManas").addEventListener("click", (e) => {
    const b = e.target.closest("[data-c]"); if (!b) return;
    cols.has(b.dataset.c) ? cols.delete(b.dataset.c) : cols.add(b.dataset.c);
    b.classList.toggle("active"); b.setAttribute("aria-pressed", String(cols.has(b.dataset.c)));
    searchCards();
  });
  $("#cardKw").addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]"); if (!b) return;
    $$("#cardKw .chip").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
    kw = kw === b.dataset.k ? null : b.dataset.k;
    if (kw) { b.classList.add("active"); b.setAttribute("aria-pressed", "true"); }
    searchCards();
  });
  let searchSeq = 0;
  async function searchCards(more) {
    const g = $("#cardGrid"), seq = ++searchSeq;
    try {
      let j;
      if (more && nextPage) j = await api(nextPage);
      else {
        let q = $("#cardQ").value.trim();
        if (cols.size) q += " c>=" + [...cols].join("");
        if (kw) q += ` o:"${kw}"`;
        if (!q.trim()) q = "r:mythic";
        g.innerHTML = `<p class="msg">${esc(t("cardsSearching"))}</p>`;
        j = await api("https://api.scryfall.com/cards/search?unique=cards&order=edhrec&q=" + encodeURIComponent(q + " game:paper"));
      }
      if (seq !== searchSeq) return; // veraltete Antwort verwerfen
      nextPage = j.has_more ? j.next_page : null; $("#cardMore").hidden = !nextPage;
      if (!more) g.innerHTML = "";
      const cards = j.data.map(slim).filter((c) => c.img);
      if (!more && !cards.length) { g.innerHTML = `<p class="msg">${esc(t("cardsNone"))}</p>`; return; }
      const from = g.children.length;
      cards.forEach((c) => {
        const d = document.createElement("button");
        d.type = "button"; d.className = "scry"; d.setAttribute("aria-label", c.name);
        d.innerHTML = `<img loading="lazy" src="${esc(c.img)}" alt="">`;
        d.onclick = () => openModal(c); g.append(d);
      });
      if (G && !reduce()) G.from([...g.children].slice(from), { y: 30, opacity: 0, stagger: .03, duration: .6, ease: "power2.out", clearProps: "transform,opacity" });
    } catch (err) {
      if (seq !== searchSeq) return;
      g.innerHTML = `<p class="msg">${esc(err.message)}. ${esc(t("cardsRetry"))}</p>`; $("#cardMore").hidden = true;
    }
  }
  $("#cardGo").onclick = () => searchCards();
  // Sprung aus dem Lexikon: „Karten mit diesem Begriff“
  window.mtgShowCards = (q) => {
    cols.clear(); kw = null;
    $$("#cardManas .chip, #cardKw .chip").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
    $("#cardQ").value = q;
    const hadCards = $("#cardGrid").children.length > 0;
    if (cur === "karten") searchCards();
    else { go("karten", true); if (hadCards) searchCards(); }
  };
  $("#cardQ").addEventListener("keydown", (e) => e.key === "Enter" && searchCards());
  $("#cardMore").onclick = () => searchCards(true);

  /* Schaukasten: ein Request, zufällige Auswahl aus den beliebtesten Mythics */
  let S = [], si = 0, timer;
  function showAt(i, dir = 1) {
    si = (i + S.length) % S.length;
    const c = S[si], old = $("#scard img"), img = new Image();
    img.alt = c.name; img.src = c.img; img.tabIndex = 0; img.setAttribute("role", "button");
    img.onclick = () => openModal(c);
    img.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(c); } };
    img.onload = () => {
      $("#scard").append(img);
      $("#sbg").style.backgroundImage = `url(${c.art})`;
      $("#stitle").textContent = c.name;
      if (G && !reduce()) {
        G.fromTo(img, { x: 120 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: .9, ease: "power3.out" });
        if (old) G.to(old, { x: -120 * dir, opacity: 0, duration: .6, onComplete: () => old.remove() });
        G.fromTo("#sbg", { opacity: .3 }, { opacity: 1, duration: 1.4 }); // nur Deckkraft: Skalieren des weichgezeichneten Bildes kostete jedes Frame ein Neuzeichnen
        G.fromTo("#stitle", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .8, delay: .3 });
      } else if (old) old.remove();
    };
  }
  let showcaseFocus = false;
  const auto = () => { clearInterval(timer); if (!reduce()) timer = setInterval(() => document.hidden || cur !== "start" || showcaseFocus || reduce() || showAt(si + 1), 6500); };
  document.addEventListener("mtg:motion", () => { if (S.length) auto(); });
  $("#showcase")?.addEventListener("focusin", () => { showcaseFocus = true; });
  $("#showcase")?.addEventListener("focusout", () => { showcaseFocus = false; });
  $("#sn").onclick = () => { if (S.length) { showAt(si + 1); auto(); } };
  $("#sp").onclick = () => { if (S.length) { showAt(si - 1, -1); auto(); } };
  addEventListener("keydown", (e) => {
    if (cur !== "start" || !S.length || $("#modal").classList.contains("open")) return;
    if (e.target.closest?.("input,textarea,select")) return;
    if (e.key === "ArrowRight") $("#sn").click();
    if (e.key === "ArrowLeft") $("#sp").click();
  });
  api("https://api.scryfall.com/cards/search?unique=cards&order=edhrec&q=" + encodeURIComponent("r:mythic game:paper"))
    .then((j) => { S = j.data.map(slim).filter((c) => c.img && c.art).sort(() => Math.random() - .5).slice(0, 9); if (S.length) { showAt(0); auto(); } })
    .catch(() => { $("#stitle").textContent = t("showcaseOffline"); });

  /* Start */
  const h = location.hash.slice(1);
  go(ACC[h] ? h : "start");
  if (G && !reduce()) G.from(".hero h1", { opacity: 0, y: 30, duration: 1.2, ease: "power3.out", delay: .2 });
  }
  // Fällt irgendetwas aus, bleibt der Inhalt trotzdem sichtbar (alle Seiten untereinander statt leerer Seite).
  try { init(); } catch (e) { document.documentElement.classList.remove("tabs-on"); console.error("magic.js:", e); }
})();
