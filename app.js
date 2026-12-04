/* ============================================================
   MTG Kompendium — Zweisprachige interaktive Logik (DE / EN)
   Abhängigkeiten: data.js, keywords.js, quiz.js (global)
   ============================================================ */

(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadSavedLang() {
    try {
      const saved = localStorage.getItem("mtg_kompendium_lang");
      if (saved === "de" || saved === "en") return saved;
    } catch (_) {
      // Speicher kann unter file:// oder im privaten Modus gesperrt sein
    }
    return "de";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("mtg_kompendium_lang", lang);
    } catch (_) {
      // ignorieren
    }
  }

  let currentLang = loadSavedLang();

  function ui() {
    return UI_STRINGS[currentLang];
  }

  function pick(val) {
    if (val && typeof val === "object" && ("de" in val || "en" in val)) {
      return val[currentLang];
    }
    return val;
  }

  function renderManaPip(symbol, extraClass = "") {
    const map = { W: "pip-w", U: "pip-u", B: "pip-b", R: "pip-r", G: "pip-g", C: "pip-c" };
    if (map[symbol]) {
      return `<span class="mana-pip ${map[symbol]} ${extraClass}">${MANA_SVGS[symbol]}</span>`;
    }
    return `<span class="mana-pip pip-c ${extraClass}">${escapeHtml(symbol)}</span>`;
  }

  // ------------------------------------------------------------
  // 1. Navigation & statische Mana-Symbole
  // ------------------------------------------------------------
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let currentId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) currentId = sec.id;
    }
    navLinks.forEach((a) => {
      const target = a.getAttribute("href").slice(1);
      a.classList.toggle("active", target === currentId);
      if (target === currentId) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  const heroManaRow = document.getElementById("heroManaRow");
  if (heroManaRow) {
    heroManaRow.innerHTML = ["W", "U", "B", "R", "G"].map((s) => renderManaPip(s)).join("");
  }

  const mockCostPips = document.getElementById("mockCostPips");
  if (mockCostPips) {
    mockCostPips.innerHTML = ["3", "W", "W"].map((s) => renderManaPip(s)).join("");
  }

  // ------------------------------------------------------------
  // 2. Fünfeck-Farbrad & Farb-Explorer (ARIA-Tabs mit Pfeiltasten)
  // ------------------------------------------------------------
  const colorWheel = document.getElementById("colorWheel");
  const manaSelector = document.getElementById("manaSelector");
  const manaDetail = document.getElementById("manaDetail");
  let activeManaId = "W";
  const MANA_ORDER = ["W", "U", "B", "R", "G"];

  // Koordinaten im 232x226-Container (W oben, U rechts oben, B rechts unten, R links unten, G links oben)
  const WHEEL_POS = {
    W: { x: 116, y: 34 },
    U: { x: 196, y: 92 },
    B: { x: 165, y: 186 },
    R: { x: 67, y: 186 },
    G: { x: 36, y: 92 }
  };

  function renderManaExplorer() {
    if (colorWheel) {
      const pts = MANA_ORDER.map((id) => `${WHEEL_POS[id].x},${WHEEL_POS[id].y}`).join(" ");
      // Feindschaften: jede Farbe zu den beiden nicht benachbarten Farben
      const enemyLines = [
        ["W", "B"],
        ["B", "G"],
        ["G", "U"],
        ["U", "R"],
        ["R", "W"]
      ]
        .map(
          ([a, b]) =>
            `<line x1="${WHEEL_POS[a].x}" y1="${WHEEL_POS[a].y}" x2="${WHEEL_POS[b].x}" y2="${WHEEL_POS[b].y}" stroke="rgba(224,84,70,0.32)" stroke-width="1.2" stroke-dasharray="3 3"/>`
        )
        .join("");

      const nodesHtml = MANA_COLORS.map((c) => {
        const p = WHEEL_POS[c.id];
        const isActive = c.id === activeManaId;
        return `
          <button
            type="button"
            class="wheel-node ${isActive ? "active" : ""}"
            data-mana-id="${escapeHtml(c.id)}"
            style="left:${p.x}px; top:${p.y}px; --mana-accent:${escapeHtml(c.accent)}"
            title="${escapeHtml(pick(c.name))}"
            aria-label="${escapeHtml(pick(c.name))}"
            aria-pressed="${isActive}"
          >
            ${renderManaPip(c.symbol)}
          </button>
        `;
      }).join("");

      colorWheel.innerHTML = `
        <svg class="wheel-svg" viewBox="0 0 232 226" aria-hidden="true">
          <circle cx="116" cy="116" r="82" fill="none" stroke="rgba(224,84,70,0.16)" stroke-width="1"/>
          <polygon points="${pts}" fill="rgba(224,84,70,0.05)" stroke="rgba(224,84,70,0.5)" stroke-width="1.5"/>
          ${enemyLines}
        </svg>
        ${nodesHtml}
      `;
    }

    if (!manaSelector || !manaDetail) return;

    manaSelector.innerHTML = MANA_COLORS.map((c) => {
      const isActive = c.id === activeManaId;
      return `
        <button
          type="button"
          class="mana-tab ${isActive ? "active" : ""}"
          id="mana-tab-${escapeHtml(c.id)}"
          data-mana-id="${escapeHtml(c.id)}"
          style="--mana-accent: ${escapeHtml(c.accent)}"
          role="tab"
          aria-selected="${isActive}"
          aria-controls="manaDetail"
          tabindex="${isActive ? 0 : -1}"
        >
          ${renderManaPip(c.symbol)}
          <span>
            <span class="mana-tab-name">${escapeHtml(pick(c.name))}</span>
            <span class="mana-tab-en">${escapeHtml(pick(c.land))}</span>
          </span>
        </button>
      `;
    }).join("");

    const selected = MANA_COLORS.find((c) => c.id === activeManaId) || MANA_COLORS[0];
    const labels = ui().manaLabels;
    const altLang = currentLang === "de" ? "en" : "de";

    manaDetail.setAttribute("aria-labelledby", `mana-tab-${selected.id}`);
    manaDetail.innerHTML = `
      <div class="mana-detail-grid">
        <div>
          <div class="mana-detail-header">
            ${renderManaPip(selected.symbol)}
            <div>
              <h3>${escapeHtml(pick(selected.name))} <span class="muted">(${escapeHtml(selected.name[altLang])})</span></h3>
              <span class="muted">${escapeHtml(labels.land)}: <strong>${escapeHtml(pick(selected.land))}</strong> (${escapeHtml(selected.land[altLang])})</span>
            </div>
          </div>
          <p>${escapeHtml(pick(selected.philosophy))}</p>
          <div class="mana-meta-box mt-sm">
            <strong>${escapeHtml(labels.keywords)}</strong>
            ${escapeHtml(pick(selected.keywords))}
          </div>
        </div>
        <div class="mana-meta-list">
          <div class="mana-meta-box">
            <strong>${escapeHtml(labels.strengths)}</strong>
            ${escapeHtml(pick(selected.strengths))}
          </div>
          <div class="mana-meta-box">
            <strong>${escapeHtml(labels.weaknesses)}</strong>
            ${escapeHtml(pick(selected.weaknesses))}
          </div>
        </div>
      </div>
    `;
  }

  function handleManaSelect(e) {
    const btn = e.target.closest("[data-mana-id]");
    if (!btn) return;
    activeManaId = btn.dataset.manaId;
    renderManaExplorer();
  }

  if (manaSelector) {
    manaSelector.addEventListener("click", handleManaSelect);
    manaSelector.addEventListener("keydown", (e) => {
      const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      let idx = MANA_ORDER.indexOf(activeManaId);
      if (e.key === "Home") idx = 0;
      else if (e.key === "End") idx = MANA_ORDER.length - 1;
      else if (e.key === "ArrowRight" || e.key === "ArrowDown") idx = (idx + 1) % MANA_ORDER.length;
      else idx = (idx - 1 + MANA_ORDER.length) % MANA_ORDER.length;
      activeManaId = MANA_ORDER[idx];
      renderManaExplorer();
      const next = document.getElementById(`mana-tab-${activeManaId}`);
      if (next) next.focus();
    });
  }
  if (colorWheel) colorWheel.addEventListener("click", handleManaSelect);

  // ------------------------------------------------------------
  // 3. Kartenaufbau (nur Klick / Tastatur — kein Maus-Hover), Kartentypen, Zonen
  // ------------------------------------------------------------
  const mockCard = document.getElementById("mockCard");
  const anatomyExplanation = document.getElementById("anatomyExplanation");
  let activeZone = "name-mana";

  function renderAnatomy() {
    if (!mockCard || !anatomyExplanation) return;
    mockCard.querySelectorAll(".anatomy-zone").forEach((el) => {
      const on = el.dataset.zone === activeZone;
      el.classList.toggle("active", on);
      el.setAttribute("aria-pressed", String(on));
    });
    const info = CARD_ANATOMY[activeZone] && CARD_ANATOMY[activeZone][currentLang];
    if (info) {
      anatomyExplanation.innerHTML = `
        <h4>${escapeHtml(info.title)}</h4>
        <p>${escapeHtml(info.text)}</p>
      `;
    }
  }

  if (mockCard) {
    const activateZone = (el) => {
      const zone = el.closest(".anatomy-zone");
      if (!zone) return;
      activeZone = zone.dataset.zone;
      renderAnatomy();
    };
    mockCard.addEventListener("click", (e) => activateZone(e.target));
    mockCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateZone(e.target);
      }
    });
  }

  function renderCardTypesAndZones() {
    const cardTypesGrid = document.getElementById("cardTypesGrid");
    if (cardTypesGrid) {
      cardTypesGrid.innerHTML = CARD_TYPES.map((t) => {
        const primary = currentLang === "de" ? t.de : t.en;
        const secondary = currentLang === "de" ? t.en : t.de;
        return `
          <article class="type-card">
            <div class="type-card-head">
              <strong>${escapeHtml(primary)}</strong>
              <span class="type-en">${escapeHtml(secondary)}</span>
            </div>
            <span class="type-badge">${escapeHtml(pick(t.timing))}</span>
            <p>${escapeHtml(pick(t.desc))}</p>
          </article>
        `;
      }).join("");
    }

    const zonesList = document.getElementById("zonesList");
    if (zonesList) {
      zonesList.innerHTML = ui().zonesItems
        .map((item) => `<li><strong>${escapeHtml(item.title)}:</strong> ${item.desc}</li>`)
        .join("");
    }
  }

  // ------------------------------------------------------------
  // 4. Zugphasen-Stepper
  // ------------------------------------------------------------
  const turnStepper = document.getElementById("turnStepper");
  const turnDetail = document.getElementById("turnDetail");
  let activePhaseIdx = 0;

  function renderTurnPhase() {
    if (!turnStepper || !turnDetail) return;

    turnStepper.innerHTML = TURN_PHASES.map((phase, idx) => {
      const primary = currentLang === "de" ? phase.de : phase.en;
      const secondary = currentLang === "de" ? phase.en : phase.de;
      return `
        <button type="button" class="turn-step-btn ${idx === activePhaseIdx ? "active" : ""}" data-phase-idx="${idx}" aria-pressed="${idx === activePhaseIdx}">
          <span class="step-num">${escapeHtml(pick(phase.num))}</span>
          <span class="step-title">${escapeHtml(primary)}</span>
          <span class="step-en">${escapeHtml(secondary)}</span>
        </button>
      `;
    }).join("");

    const p = TURN_PHASES[activePhaseIdx];
    const primaryTitle = currentLang === "de" ? p.de : p.en;
    const secondaryTitle = currentLang === "de" ? p.en : p.de;
    const texts = ui();

    turnDetail.innerHTML = `
      <div class="turn-detail-grid">
        <div>
          <span class="section-tag">${escapeHtml(pick(p.num))} · ${escapeHtml(secondaryTitle)}</span>
          <h3>${escapeHtml(primaryTitle)}</h3>
          <p class="muted">${escapeHtml(pick(p.summary))}</p>
          <div class="substep-list">
            ${p.steps.map((s) => `
              <div class="substep-item">
                <strong>${escapeHtml(pick(s.name))}</strong>
                <p class="mt-xs">${escapeHtml(pick(s.desc))}</p>
              </div>
            `).join("")}
          </div>
        </div>
        <div>
          <div class="turn-tip-box">
            <h4>${escapeHtml(pick(p.tipTitle))}</h4>
            <p>${escapeHtml(pick(p.tipText))}</p>
          </div>
          <div class="mana-meta-box mt-sm">
            <strong>${escapeHtml(texts.phaseNavLabel)}</strong>
            <div class="phase-nav">
              <button type="button" class="btn btn-ghost btn-sm" id="prevPhaseBtn" ${activePhaseIdx === 0 ? "disabled" : ""}>${escapeHtml(texts.prevPhase)}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="nextPhaseBtn" ${activePhaseIdx === TURN_PHASES.length - 1 ? "disabled" : ""}>${escapeHtml(texts.nextPhase)}</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (turnStepper) {
    turnStepper.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-phase-idx]");
      if (!btn) return;
      activePhaseIdx = Number(btn.dataset.phaseIdx);
      renderTurnPhase();
    });
  }
  if (turnDetail) {
    // Ereignis-Delegation: die Buttons werden bei jedem Rendern neu erzeugt
    turnDetail.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn || btn.disabled) return;
      if (btn.id === "prevPhaseBtn" && activePhaseIdx > 0) {
        activePhaseIdx--;
        renderTurnPhase();
        const again = document.getElementById("prevPhaseBtn");
        if (again && !again.disabled) again.focus();
      } else if (btn.id === "nextPhaseBtn" && activePhaseIdx < TURN_PHASES.length - 1) {
        activePhaseIdx++;
        renderTurnPhase();
        const again = document.getElementById("nextPhaseBtn");
        if (again && !again.disabled) again.focus();
      }
    });
  }

  // ------------------------------------------------------------
  // 5. Lexikon: Suche mit Gewichtung, Umlaut-Toleranz und Wortgrenzen
  // ------------------------------------------------------------
  const keywordCountStat = document.getElementById("keywordCountStat");
  const keywordSearch = document.getElementById("keywordSearch");
  const clearKeywordSearch = document.getElementById("clearKeywordSearch");
  const keywordFilters = document.getElementById("keywordFilters");
  const keywordsGrid = document.getElementById("keywordsGrid");
  const keywordResultCount = document.getElementById("keywordResultCount");

  if (keywordCountStat) {
    keywordCountStat.textContent = String(KEYWORDS.length);
  }

  // Umlaute/Akzente werden zusammengefaltet; „ue/ae/oe“ gelten als Umlaut-Schreibweise (Überlast ≈ Ueberlast)
  function norm(str) {
    return String(str)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/ß/g, "ss")
      .replace(/ae|oe|ue/g, (m) => m[0]);
  }

  const searchIndex = KEYWORDS.map((kw, order) => {
    const names = [kw.de, kw.en, ...(kw.alias || [])].map(norm);
    const nameWords = names.flatMap((n) => n.split(/[^a-z0-9]+/).filter(Boolean));
    const cat = KEYWORD_CATEGORIES[kw.cat];
    return {
      kw,
      order,
      names,
      nameWords,
      cats: norm(`${cat.de} ${cat.en}`),
      text: norm(`${kw.desc.de} ${kw.desc.en} ${kw.tip.de} ${kw.tip.en}`)
    };
  });

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function scoreToken(entry, token) {
    if (entry.names.some((n) => n === token)) return 100;
    if (entry.names.some((n) => n.startsWith(token))) return 80;
    if (entry.nameWords.some((w) => w.startsWith(token))) return 60;
    if (token.length >= 3 && entry.names.some((n) => n.includes(token))) return 40;
    const wordStart = new RegExp(`(^|[^a-z0-9])${escapeRegExp(token)}`);
    if (wordStart.test(entry.cats)) return 20;
    if (wordStart.test(entry.text)) return 10;
    return 0;
  }

  function searchKeywords(query, catKey) {
    const tokens = norm(query).split(/\s+/).filter(Boolean);
    const pool = searchIndex.filter((e) => catKey === "ALL" || e.kw.cat === catKey);
    if (tokens.length === 0) return pool.map((e) => e.kw);
    const scored = [];
    for (const entry of pool) {
      let total = 0;
      let ok = true;
      for (const t of tokens) {
        const s = scoreToken(entry, t);
        if (s === 0) { ok = false; break; }
        total += s;
      }
      if (ok) scored.push({ entry, total });
    }
    scored.sort((a, b) => b.total - a.total || a.entry.order - b.entry.order);
    return scored.map((s) => s.entry.kw);
  }

  const categoryKeys = ["ALL", ...KEYWORD_CATEGORY_ORDER.filter((k) => KEYWORDS.some((kw) => kw.cat === k))];
  let activeCategoryKey = "ALL";
  let searchQuery = "";

  function getCategoryLabel(catKey) {
    if (catKey === "ALL") return ui().allCategory;
    return pick(KEYWORD_CATEGORIES[catKey]);
  }

  function typeLabel(type) {
    const t = ui();
    if (type === "action") return t.kwTypeAction;
    if (type === "term") return t.kwTypeTerm;
    if (type === "abilityword") return t.kwTypeAbilityWord;
    return t.kwTypeKeyword;
  }

  function renderKeywordFilters() {
    if (!keywordFilters) return;
    keywordFilters.innerHTML = categoryKeys.map((key) => `
      <button type="button" class="chip ${key === activeCategoryKey ? "active" : ""}" data-cat-key="${escapeHtml(key)}" aria-pressed="${key === activeCategoryKey}">
        ${escapeHtml(getCategoryLabel(key))}
      </button>
    `).join("");
  }

  function renderKeywords() {
    if (!keywordsGrid) return;
    const texts = ui();
    const filtered = searchKeywords(searchQuery, activeCategoryKey);

    if (keywordResultCount) {
      keywordResultCount.textContent = texts.resultsCount(filtered.length, KEYWORDS.length);
    }
    if (clearKeywordSearch) {
      clearKeywordSearch.hidden = searchQuery.trim().length === 0;
    }

    if (filtered.length === 0) {
      keywordsGrid.innerHTML = `
        <div class="empty-state">
          <p><strong>${escapeHtml(texts.emptyKeywordsTitle)}</strong></p>
          <p class="mt-xs">${escapeHtml(texts.emptyKeywordsSub)}</p>
        </div>
      `;
      return;
    }

    keywordsGrid.innerHTML = filtered.map((kw) => {
      const primaryName = currentLang === "de" ? kw.de : kw.en;
      const secondaryName = currentLang === "de" ? `EN: ${kw.en}` : `DE: ${kw.de}`;
      const known = [kw.de, kw.en].map((s) => s.toLowerCase());
      const informal = (kw.alias || []).filter((a) => !known.includes(a.toLowerCase()));
      const aliasLine = informal.length
        ? `<span class="kw-alias">${escapeHtml(texts.kwAlias)} ${escapeHtml(informal.join(", "))}</span>`
        : "";
      return `
        <article class="keyword-card">
          <div class="kw-top">
            <div>
              <h3 class="kw-de">${escapeHtml(primaryName)}</h3>
              <span class="kw-en">${escapeHtml(secondaryName)}</span>
              ${aliasLine}
            </div>
            <span class="kw-badges">
              <span class="kw-cat">${escapeHtml(pick(KEYWORD_CATEGORIES[kw.cat]))}</span>
              <span class="kw-type kw-type-${escapeHtml(kw.type)}">${escapeHtml(typeLabel(kw.type))}</span>
            </span>
          </div>
          <p class="kw-desc">${escapeHtml(pick(kw.desc))}</p>
          <div class="kw-tip"><strong>${escapeHtml(texts.tipPrefix)}</strong> ${escapeHtml(pick(kw.tip))}</div>
        </article>
      `;
    }).join("");
  }

  if (keywordFilters) {
    keywordFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat-key]");
      if (!btn) return;
      activeCategoryKey = btn.dataset.catKey;
      renderKeywordFilters();
      renderKeywords();
    });
  }

  if (keywordSearch) {
    keywordSearch.addEventListener("input", () => {
      searchQuery = keywordSearch.value;
      renderKeywords();
    });
  }

  if (clearKeywordSearch) {
    clearKeywordSearch.addEventListener("click", () => {
      searchQuery = "";
      keywordSearch.value = "";
      renderKeywords();
      keywordSearch.focus();
    });
  }

  // Hero-Schnellsuche
  const heroSearchInput = document.getElementById("heroSearchInput");
  const heroSearchBtn = document.getElementById("heroSearchBtn");

  function jumpToKeywordSearch(term) {
    searchQuery = term;
    activeCategoryKey = "ALL";
    if (keywordSearch) keywordSearch.value = term;
    renderKeywordFilters();
    renderKeywords();
    const targetSec = document.getElementById("schluesselwoerter");
    if (targetSec) targetSec.scrollIntoView({ behavior: "smooth" });
  }

  if (heroSearchBtn && heroSearchInput) {
    heroSearchBtn.addEventListener("click", () => jumpToKeywordSearch(heroSearchInput.value));
    heroSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        jumpToKeywordSearch(heroSearchInput.value);
      }
    });
  }

  document.querySelectorAll("[data-quick-search]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const term = btn.dataset.quickSearch;
      if (heroSearchInput) heroSearchInput.value = term;
      jumpToKeywordSearch(term);
    });
  });

  // ------------------------------------------------------------
  // 6. Commander: statische Listen & interaktiver Deck-Planer
  // ------------------------------------------------------------
  const deckSliders = document.getElementById("deckSliders");
  const deckPresets = document.getElementById("deckPresets");
  const deckTotalCount = document.getElementById("deckTotalCount");
  const deckTotalStatus = document.getElementById("deckTotalStatus");
  const deckProgressFill = document.getElementById("deckProgressFill");
  const deckFeedback = document.getElementById("deckFeedback");
  const partnerToggle = document.getElementById("partnerToggle");

  let activePresetKey = "balanced";
  let partner = false;
  const deckCounts = { ...COMMANDER_PRESETS.balanced.counts };

  function commanderCount() {
    return partner ? 2 : 1;
  }

  function sliderBounds(key) {
    return COMMANDER_CATEGORIES.find((c) => c.key === key);
  }

  function renderCommanderStaticLists() {
    const texts = ui();
    const idEx = document.getElementById("identityExamples");
    if (idEx) {
      idEx.innerHTML = texts.identityChips
        .map((c) => `<div class="id-chip ${c.ok ? "ok" : "bad"}">${c.html}</div>`)
        .join("");
    }

    const lists = [
      ["staplesList", texts.staplesItems],
      ["rule0List", texts.rule0Items],
      ["politicsList", texts.politicsItems]
    ];
    for (const [id, items] of lists) {
      const el = document.getElementById(id);
      if (el) el.innerHTML = items.map((html) => `<li>${html}</li>`).join("");
    }
  }

  function renderDeckPresets() {
    if (!deckPresets) return;
    deckPresets.innerHTML = Object.entries(COMMANDER_PRESETS).map(([key, p]) => `
      <button type="button" class="chip ${key === activePresetKey ? "active" : ""}" data-preset="${escapeHtml(key)}" aria-pressed="${key === activePresetKey}">
        ${escapeHtml(pick(p.label))}
      </button>
    `).join("");
  }

  function renderDeckPlanner() {
    renderDeckPresets();
    if (!deckSliders) return;

    deckSliders.innerHTML = COMMANDER_CATEGORIES.map((cat) => {
      const val = deckCounts[cat.key];
      return `
        <div class="slider-row">
          <div class="slider-top">
            <strong>${escapeHtml(pick(cat.label))}</strong>
            <span class="slider-val" id="val-${escapeHtml(cat.key)}">${val}</span>
          </div>
          <input
            type="range"
            min="${cat.min}"
            max="${cat.max}"
            value="${val}"
            data-deck-key="${escapeHtml(cat.key)}"
            aria-label="${escapeHtml(pick(cat.label))}"
          />
          <div class="slider-hint">${escapeHtml(pick(cat.hint))}</div>
        </div>
      `;
    }).join("");

    updateDeckSummary();
  }

  function levelFor(value, ok, mid) {
    if (value >= ok) return "ok";
    if (value >= mid) return "mid";
    return "low";
  }

  function updateDeckSummary() {
    const texts = ui();
    const cmd = commanderCount();
    const others = Object.values(deckCounts).reduce((sum, n) => sum + n, 0);
    const total = others + cmd;
    const diff = 100 - total;

    if (deckTotalCount) deckTotalCount.textContent = `${total} / 100`;

    if (deckTotalStatus) {
      if (diff === 0) deckTotalStatus.textContent = texts.deckPerfect(cmd);
      else if (diff > 0) deckTotalStatus.textContent = texts.deckMissing(diff);
      else deckTotalStatus.textContent = texts.deckOver(Math.abs(diff));
    }

    if (deckProgressFill) {
      const pct = Math.min(100, Math.max(0, total));
      deckProgressFill.style.width = `${pct}%`;
      deckProgressFill.style.backgroundColor =
        diff === 0 ? "var(--success)" : diff > 0 ? "var(--warning)" : "var(--danger)";
    }

    if (deckFeedback) {
      const notes = [];
      const lands = deckCounts.lands;
      if (lands < 33) notes.push({ cls: "fb-err", text: texts.fbLandsLow });
      else if (lands < 35) notes.push({ cls: "fb-warn", text: texts.fbLandsTight });
      else if (lands > 40) notes.push({ cls: "fb-warn", text: texts.fbLandsHigh });
      else notes.push({ cls: "fb-ok", text: texts.fbLandsOk });

      const tiers = {
        ok: "fb-ok",
        mid: "fb-warn",
        low: "fb-warn"
      };
      const ramp = levelFor(deckCounts.ramp, 10, 8);
      notes.push({ cls: tiers[ramp], text: ramp === "ok" ? texts.fbRampOk : ramp === "mid" ? texts.fbRampMid : texts.fbRampLow });
      const draw = levelFor(deckCounts.draw, 10, 8);
      notes.push({ cls: tiers[draw], text: draw === "ok" ? texts.fbDrawOk : draw === "mid" ? texts.fbDrawMid : texts.fbDrawLow });
      const interaction = levelFor(deckCounts.removal + deckCounts.wipes, 10, 8);
      notes.push({
        cls: tiers[interaction],
        text: interaction === "ok" ? texts.fbRemovalOk : interaction === "mid" ? texts.fbRemovalMid : texts.fbRemovalLow
      });

      deckFeedback.innerHTML = notes.map((n) => `<div class="fb-item ${n.cls}">${escapeHtml(n.text)}</div>`).join("");
    }
  }

  function applyPreset(key) {
    const preset = COMMANDER_PRESETS[key];
    if (!preset) return;
    activePresetKey = key;
    Object.assign(deckCounts, preset.counts);
    // Presets sind für 1 Kommandeur + 99 Karten ausgelegt; Partner nimmt eine Karte aus der Kernstrategie
    if (partner) deckCounts.synergy = Math.max(sliderBounds("synergy").min, deckCounts.synergy - 1);
  }

  if (deckSliders) {
    deckSliders.addEventListener("input", (e) => {
      const input = e.target;
      if (!input.dataset.deckKey) return;
      const key = input.dataset.deckKey;
      deckCounts[key] = Number(input.value);
      const valEl = document.getElementById(`val-${key}`);
      if (valEl) valEl.textContent = String(deckCounts[key]);

      activePresetKey = null;
      renderDeckPresets();
      updateDeckSummary();
    });
  }

  if (deckPresets) {
    deckPresets.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset]");
      if (!btn) return;
      applyPreset(btn.dataset.preset);
      renderDeckPlanner();
    });
  }

  if (partnerToggle) {
    partnerToggle.addEventListener("change", () => {
      partner = partnerToggle.checked;
      const b = sliderBounds("synergy");
      // Eine Karte weniger (oder mehr) in der Kernstrategie, damit die Summe bei 100 bleibt
      deckCounts.synergy = Math.min(b.max, Math.max(b.min, deckCounts.synergy + (partner ? -1 : 1)));
      renderDeckPlanner();
    });
  }

  // ------------------------------------------------------------
  // 7. Anfänger-Tipps & Tools
  // ------------------------------------------------------------
  function renderTipsAndTools() {
    const tipsGrid = document.getElementById("tipsGrid");
    if (tipsGrid) {
      tipsGrid.innerHTML = BEGINNER_TIPS.map((tip) => `
        <article class="tip-card">
          <span class="tip-num">${escapeHtml(pick(tip.num))}</span>
          <h3>${escapeHtml(pick(tip.title))}</h3>
          <p>${escapeHtml(pick(tip.text))}</p>
        </article>
      `).join("");
    }

    const toolsGrid = document.getElementById("toolsGrid");
    if (toolsGrid) {
      toolsGrid.innerHTML = ui().toolsCols.map((col) => `
        <div>
          <h4>${escapeHtml(col.title)}</h4>
          <ul class="clean-list compact">
            ${col.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
      `).join("");
    }
  }

  // ------------------------------------------------------------
  // 8. Quiz (Fragen- und Antwortreihenfolge werden bei jedem Durchgang gemischt)
  // ------------------------------------------------------------
  const quizBox = document.getElementById("quizBox");
  let quizIndex = 0;
  let quizScore = 0;
  let answeredPos = null;
  let quizOrder = [];
  let optionPerms = {};

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startQuiz() {
    quizIndex = 0;
    quizScore = 0;
    answeredPos = null;
    quizOrder = shuffled(QUIZ_QUESTIONS.map((_, i) => i));
    optionPerms = {};
    QUIZ_QUESTIONS.forEach((q, i) => {
      optionPerms[i] = shuffled(q.options.de.map((_, k) => k));
    });
  }

  function renderQuiz() {
    if (!quizBox) return;
    const texts = ui();
    const total = QUIZ_QUESTIONS.length;

    if (quizIndex >= total) {
      const pct = Math.round((quizScore / total) * 100);
      let verdict = texts.quizVerdictStart;
      if (pct === 100) verdict = texts.quizVerdictPerf;
      else if (pct >= 65) verdict = texts.quizVerdictGood;

      quizBox.innerHTML = `
        <span class="section-tag">${escapeHtml(texts.quizResultTag)}</span>
        <h3>${escapeHtml(texts.quizScoreTitle(quizScore, total, pct))}</h3>
        <p class="muted mb-sm">${escapeHtml(verdict)}</p>
        <button type="button" class="btn btn-primary" id="quizRestartBtn">${escapeHtml(texts.quizRestart)}</button>
      `;
      return;
    }

    const qi = quizOrder[quizIndex];
    const q = QUIZ_QUESTIONS[qi];
    const perm = optionPerms[qi];
    const options = pick(q.options);
    const correctPos = perm.indexOf(q.correct);
    const hasAnswered = answeredPos !== null;

    quizBox.innerHTML = `
      <div class="quiz-progress">
        <span>${escapeHtml(texts.quizProgress(quizIndex + 1, total))}</span>
        <span>${escapeHtml(texts.quizPoints)} <strong>${quizScore}</strong></span>
      </div>
      <h3 class="quiz-question">${escapeHtml(pick(q.question))}</h3>
      <div class="quiz-options">
        ${perm.map((origIdx, pos) => {
          let cls = "quiz-opt";
          if (hasAnswered) {
            if (pos === correctPos) cls += " correct";
            else if (pos === answeredPos) cls += " wrong";
          }
          return `
            <button type="button" class="${cls}" data-opt-pos="${pos}" ${hasAnswered ? "disabled" : ""}>
              ${escapeHtml(options[origIdx])}
            </button>
          `;
        }).join("")}
      </div>
      ${hasAnswered ? `
        <div class="quiz-explain" role="status">
          <strong>${escapeHtml(answeredPos === correctPos ? texts.quizRight : texts.quizWrong)}</strong>
          ${escapeHtml(pick(q.explanation))}
        </div>
      ` : ""}
      <div class="quiz-actions">
        <span class="muted quiz-hint">${escapeHtml(texts.quizChoosePrompt)}</span>
        ${hasAnswered ? `<button type="button" class="btn btn-primary btn-sm" id="quizNextBtn">${escapeHtml(quizIndex === total - 1 ? texts.quizShowResult : texts.quizNext)}</button>` : ""}
      </div>
    `;

    const next = document.getElementById("quizNextBtn");
    if (next) next.focus();
  }

  if (quizBox) {
    quizBox.addEventListener("click", (e) => {
      const opt = e.target.closest("[data-opt-pos]");
      if (opt && answeredPos === null) {
        const qi = quizOrder[quizIndex];
        const correctPos = optionPerms[qi].indexOf(QUIZ_QUESTIONS[qi].correct);
        answeredPos = Number(opt.dataset.optPos);
        if (answeredPos === correctPos) quizScore++;
        renderQuiz();
        return;
      }
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.id === "quizNextBtn") {
        quizIndex++;
        answeredPos = null;
        renderQuiz();
      } else if (btn.id === "quizRestartBtn") {
        startQuiz();
        renderQuiz();
      }
    });
  }

  // ------------------------------------------------------------
  // 9. Sprachumschalter
  // ------------------------------------------------------------
  const langSwitch = document.getElementById("langSwitch");

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "de";
    saveLang(currentLang);
    document.documentElement.lang = currentLang;

    const texts = ui();
    document.title = texts.pageTitle;

    if (langSwitch) {
      langSwitch.querySelectorAll(".lang-btn").forEach((btn) => {
        const on = btn.dataset.lang === currentLang;
        btn.classList.toggle("active", on);
        btn.setAttribute("aria-pressed", String(on));
      });
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof texts[key] === "string") el.textContent = texts[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (typeof texts[key] === "string") el.innerHTML = texts[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (typeof texts[key] === "string") el.setAttribute("placeholder", texts[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (typeof texts[key] === "string") el.setAttribute("aria-label", texts[key]);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (typeof texts[key] === "string") el.setAttribute("title", texts[key]);
    });

    renderManaExplorer();
    renderAnatomy();
    renderCardTypesAndZones();
    renderTurnPhase();
    renderKeywordFilters();
    renderKeywords();
    renderCommanderStaticLists();
    renderDeckPlanner();
    renderTipsAndTools();
    renderQuiz();
  }

  if (langSwitch) {
    langSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn || btn.dataset.lang === currentLang) return;
      applyLanguage(btn.dataset.lang);
    });
  }

  startQuiz();
  applyLanguage(currentLang);
})();
