/* ============================================================
   MTG Kompendium — Zweisprachige Interaktive Logik (DE / EN)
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
      // Ignore storage errors under restricted file:// contexts
    }
    return "de";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem("mtg_kompendium_lang", lang);
    } catch (_) {
      // Ignore storage errors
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
  // 1. Navigation & Static Mana Icons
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
  // 2. 5-Color Pentagon Wheel & Explorer
  // ------------------------------------------------------------
  const colorWheel = document.getElementById("colorWheel");
  const manaSelector = document.getElementById("manaSelector");
  const manaDetail = document.getElementById("manaDetail");
  let activeManaId = "W";

  // Pentagon coordinates inside 232x226 container (W top, U top-right, B bottom-right, R bottom-left, G top-left)
  const WHEEL_POS = {
    W: { x: 116, y: 34 },
    U: { x: 196, y: 92 },
    B: { x: 165, y: 186 },
    R: { x: 67, y: 186 },
    G: { x: 36, y: 92 }
  };

  function renderManaExplorer() {
    if (colorWheel) {
      const pts = ["W", "U", "B", "R", "G"].map((id) => `${WHEEL_POS[id].x},${WHEEL_POS[id].y}`).join(" ");
      const starPts = [
        ["W", "B"],
        ["B", "G"],
        ["G", "U"],
        ["U", "R"],
        ["R", "W"]
      ]
        .map(
          ([a, b]) =>
            `<line x1="${WHEEL_POS[a].x}" y1="${WHEEL_POS[a].y}" x2="${WHEEL_POS[b].x}" y2="${WHEEL_POS[b].y}" stroke="rgba(217,174,78,0.22)" stroke-width="1.2" stroke-dasharray="3 3"/>`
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
          >
            ${renderManaPip(c.symbol)}
          </button>
        `;
      }).join("");

      colorWheel.innerHTML = `
        <svg class="wheel-svg" viewBox="0 0 232 226" aria-hidden="true">
          <circle cx="116" cy="116" r="82" fill="none" stroke="rgba(217,174,78,0.16)" stroke-width="1"/>
          <polygon points="${pts}" fill="rgba(217,174,78,0.04)" stroke="rgba(217,174,78,0.45)" stroke-width="1.5"/>
          ${starPts}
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
          data-mana-id="${escapeHtml(c.id)}"
          style="--mana-accent: ${escapeHtml(c.accent)}"
          role="tab"
          aria-selected="${isActive}"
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

  if (manaSelector) manaSelector.addEventListener("click", handleManaSelect);
  if (colorWheel) colorWheel.addEventListener("click", handleManaSelect);

  // ------------------------------------------------------------
  // 3. Card Anatomy, Card Types, Zones
  // ------------------------------------------------------------
  const mockCard = document.getElementById("mockCard");
  const anatomyExplanation = document.getElementById("anatomyExplanation");
  let activeZone = "name-mana";

  function renderAnatomy() {
    if (!mockCard || !anatomyExplanation) return;
    mockCard.querySelectorAll(".anatomy-zone").forEach((el) => {
      el.classList.toggle("active", el.dataset.zone === activeZone);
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
    mockCard.addEventListener("mouseover", (e) => activateZone(e.target));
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
  // 4. Turn Structure Stepper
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
        <button type="button" class="turn-step-btn ${idx === activePhaseIdx ? "active" : ""}" data-phase-idx="${idx}">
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
            <div style="display:flex; gap:0.5rem; margin-top:0.4rem; flex-wrap:wrap;">
              <button type="button" class="btn btn-ghost btn-sm" id="prevPhaseBtn" ${activePhaseIdx === 0 ? "disabled" : ""}>${escapeHtml(texts.prevPhase)}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="nextPhaseBtn" ${activePhaseIdx === TURN_PHASES.length - 1 ? "disabled" : ""}>${escapeHtml(texts.nextPhase)}</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const prevBtn = document.getElementById("prevPhaseBtn");
    const nextBtn = document.getElementById("nextPhaseBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (activePhaseIdx > 0) {
          activePhaseIdx--;
          renderTurnPhase();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (activePhaseIdx < TURN_PHASES.length - 1) {
          activePhaseIdx++;
          renderTurnPhase();
        }
      });
    }
  }

  if (turnStepper) {
    turnStepper.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-phase-idx]");
      if (!btn) return;
      activePhaseIdx = Number(btn.dataset.phaseIdx);
      renderTurnPhase();
    });
  }

  // ------------------------------------------------------------
  // 5. Keywords Glossary (DE & EN Search + Filter)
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

  // Track category by its German key ("ALL" or category.de) so switching language keeps filter active!
  const categoryKeys = ["ALL", ...Array.from(new Set(KEYWORDS.map((k) => k.category.de)))];
  let activeCategoryKey = "ALL";
  let searchQuery = "";

  function getCategoryLabel(catKey) {
    if (catKey === "ALL") return ui().allCategory;
    const match = KEYWORDS.find((k) => k.category.de === catKey);
    return match ? pick(match.category) : catKey;
  }

  function renderKeywordFilters() {
    if (!keywordFilters) return;
    keywordFilters.innerHTML = categoryKeys.map((key) => `
      <button type="button" class="chip ${key === activeCategoryKey ? "active" : ""}" data-cat-key="${escapeHtml(key)}">
        ${escapeHtml(getCategoryLabel(key))}
      </button>
    `).join("");
  }

  function renderKeywords() {
    if (!keywordsGrid) return;
    const q = searchQuery.trim().toLowerCase();
    const texts = ui();

    const filtered = KEYWORDS.filter((kw) => {
      const catMatch = activeCategoryKey === "ALL" || kw.category.de === activeCategoryKey;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = `${kw.de} ${kw.en} ${kw.category.de} ${kw.category.en} ${kw.desc.de} ${kw.desc.en} ${kw.tip.de} ${kw.tip.en}`.toLowerCase();
      return haystack.includes(q);
    });

    if (keywordResultCount) {
      keywordResultCount.textContent = texts.resultsCount(filtered.length, KEYWORDS.length);
    }
    if (clearKeywordSearch) {
      clearKeywordSearch.hidden = q.length === 0;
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
      return `
        <article class="keyword-card">
          <div class="kw-top">
            <div>
              <h3 class="kw-de">${escapeHtml(primaryName)}</h3>
              <span class="kw-en">${escapeHtml(secondaryName)}</span>
            </div>
            <span class="kw-cat">${escapeHtml(pick(kw.category))}</span>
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

  // Hero quick search integration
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
  // 6. Commander Sections & Interactive Deck Planner
  // ------------------------------------------------------------
  const deckSliders = document.getElementById("deckSliders");
  const deckPresets = document.getElementById("deckPresets");
  const deckTotalCount = document.getElementById("deckTotalCount");
  const deckTotalStatus = document.getElementById("deckTotalStatus");
  const deckProgressFill = document.getElementById("deckProgressFill");
  const deckFeedback = document.getElementById("deckFeedback");

  let activePresetKey = "balanced";
  const deckCounts = { ...COMMANDER_PRESETS.balanced.counts };

  function renderCommanderStaticLists() {
    const texts = ui();
    const idEx = document.getElementById("identityExamples");
    if (idEx) {
      idEx.innerHTML = texts.identityChips
        .map((c) => `<div class="id-chip ${c.ok ? "ok" : "bad"}">${c.html}</div>`)
        .join("");
    }

    const staplesList = document.getElementById("staplesList");
    if (staplesList) {
      staplesList.innerHTML = texts.staplesItems.map((html) => `<li>${html}</li>`).join("");
    }

    const rule0List = document.getElementById("rule0List");
    if (rule0List) {
      rule0List.innerHTML = texts.rule0Items.map((html) => `<li>${html}</li>`).join("");
    }

    const politicsList = document.getElementById("politicsList");
    if (politicsList) {
      politicsList.innerHTML = texts.politicsItems.map((html) => `<li>${html}</li>`).join("");
    }
  }

  function renderDeckPresets() {
    if (!deckPresets) return;
    deckPresets.innerHTML = Object.entries(COMMANDER_PRESETS).map(([key, p]) => `
      <button type="button" class="chip ${key === activePresetKey ? "active" : ""}" data-preset="${escapeHtml(key)}">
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

  function updateDeckSummary() {
    const texts = ui();
    const cards99 = Object.values(deckCounts).reduce((sum, n) => sum + n, 0);
    const total = cards99 + 1;
    const diff = 100 - total;

    if (deckTotalCount) deckTotalCount.textContent = `${total} / 100`;

    if (deckTotalStatus) {
      if (diff === 0) deckTotalStatus.textContent = texts.deckPerfect;
      else if (diff > 0) deckTotalStatus.textContent = texts.deckMissing(diff);
      else deckTotalStatus.textContent = texts.deckOver(Math.abs(diff));
    }

    if (deckProgressFill) {
      const pct = Math.min(100, Math.round((total / 100) * 100));
      deckProgressFill.style.width = `${pct}%`;
      deckProgressFill.style.backgroundColor =
        diff === 0 ? "var(--success)" : diff > 0 ? "var(--warning)" : "var(--danger)";
    }

    if (deckFeedback) {
      const notes = [];
      if (deckCounts.lands < 34) notes.push({ cls: "fb-err", text: texts.fbLandsLow });
      else if (deckCounts.lands > 40) notes.push({ cls: "fb-warn", text: texts.fbLandsHigh });
      else notes.push({ cls: "fb-ok", text: texts.fbLandsOk });

      notes.push(deckCounts.ramp < 8 ? { cls: "fb-warn", text: texts.fbRampLow } : { cls: "fb-ok", text: texts.fbRampOk });
      notes.push(deckCounts.draw < 8 ? { cls: "fb-warn", text: texts.fbDrawLow } : { cls: "fb-ok", text: texts.fbDrawOk });
      notes.push(
        deckCounts.removal + deckCounts.wipes < 8
          ? { cls: "fb-warn", text: texts.fbRemovalLow }
          : { cls: "fb-ok", text: texts.fbRemovalOk }
      );

      deckFeedback.innerHTML = notes.map((n) => `<div class="fb-item ${n.cls}">${escapeHtml(n.text)}</div>`).join("");
    }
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
      const key = btn.dataset.preset;
      const preset = COMMANDER_PRESETS[key];
      if (!preset) return;
      activePresetKey = key;
      Object.assign(deckCounts, preset.counts);
      renderDeckPlanner();
    });
  }

  // ------------------------------------------------------------
  // 7. Beginner Tips & Tools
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
  // 8. Beginner Rules Quiz
  // ------------------------------------------------------------
  const quizBox = document.getElementById("quizBox");
  let quizIndex = 0;
  let quizScore = 0;
  let answeredIdx = null;

  function renderQuiz() {
    if (!quizBox) return;
    const texts = ui();

    if (quizIndex >= QUIZ_QUESTIONS.length) {
      const pct = Math.round((quizScore / QUIZ_QUESTIONS.length) * 100);
      let verdict = texts.quizVerdictStart;
      if (pct === 100) verdict = texts.quizVerdictPerf;
      else if (pct >= 65) verdict = texts.quizVerdictGood;

      quizBox.innerHTML = `
        <span class="section-tag">${escapeHtml(texts.quizResultTag)}</span>
        <h3>${escapeHtml(texts.quizScoreTitle(quizScore, QUIZ_QUESTIONS.length, pct))}</h3>
        <p class="muted mb-sm">${escapeHtml(verdict)}</p>
        <button type="button" class="btn btn-primary" id="quizRestartBtn">${escapeHtml(texts.quizRestart)}</button>
      `;

      document.getElementById("quizRestartBtn").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        answeredIdx = null;
        renderQuiz();
      });
      return;
    }

    const q = QUIZ_QUESTIONS[quizIndex];
    const hasAnswered = answeredIdx !== null;
    const options = pick(q.options);

    quizBox.innerHTML = `
      <div class="quiz-progress">
        <span>${escapeHtml(texts.quizProgress(quizIndex + 1, QUIZ_QUESTIONS.length))}</span>
        <span>${escapeHtml(texts.quizPoints)} <strong>${quizScore}</strong></span>
      </div>
      <h3 class="quiz-question">${escapeHtml(pick(q.question))}</h3>
      <div class="quiz-options">
        ${options.map((opt, idx) => {
          let cls = "quiz-opt";
          if (hasAnswered) {
            if (idx === q.correct) cls += " correct";
            else if (idx === answeredIdx) cls += " wrong";
          }
          return `
            <button type="button" class="${cls}" data-opt-idx="${idx}" ${hasAnswered ? "disabled" : ""}>
              ${escapeHtml(opt)}
            </button>
          `;
        }).join("")}
      </div>
      ${hasAnswered ? `
        <div class="quiz-explain">
          <strong>${escapeHtml(answeredIdx === q.correct ? texts.quizRight : texts.quizWrong)}</strong>
          ${escapeHtml(pick(q.explanation))}
        </div>
      ` : ""}
      <div class="quiz-actions">
        <span class="muted" style="font-size:0.85rem;">${escapeHtml(texts.quizChoosePrompt)}</span>
        ${hasAnswered ? `<button type="button" class="btn btn-primary btn-sm" id="quizNextBtn">${escapeHtml(quizIndex === QUIZ_QUESTIONS.length - 1 ? texts.quizShowResult : texts.quizNext)}</button>` : ""}
      </div>
    `;

    quizBox.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answeredIdx !== null) return;
        answeredIdx = Number(btn.dataset.optIdx);
        if (answeredIdx === q.correct) quizScore++;
        renderQuiz();
      });
    });

    const nextBtn = document.getElementById("quizNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        quizIndex++;
        answeredIdx = null;
        renderQuiz();
      });
    }
  }

  // ------------------------------------------------------------
  // 9. Master Language Switcher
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
        btn.classList.toggle("active", btn.dataset.lang === currentLang);
      });
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (key in texts) el.textContent = texts[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (key in texts) el.innerHTML = texts[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (key in texts) el.setAttribute("placeholder", texts[key]);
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

  applyLanguage(currentLang);
})();
