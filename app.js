/**
 * app.js
 * ---------------------------------------------------------------------------
 * Vanilla JS controller for the Check-In web application:
 *  - 11-question mobile-first quiz flow with smooth transitions & custom
 *    0–100 dual-handle age range slider
 *  - Deterministic weighted scoring engine with Dynamic Rarity Weighting
 *  - Stylized Top 5 results view & Co-Front / Blurry detection
 *  - Persistent Check-In Log (localStorage) with saved result snapshots
 *  - Fronting Stats tracker with tie-inclusive counting
 *  - Full Alter Manager CRUD, live aesthetic preview, JSON export/import
 */

(function () {
  "use strict";

  const DATA = window.CHECKIN_DATA;
  if (!DATA) {
    console.error("CHECKIN_DATA missing. Ensure alters.js is loaded before app.js.");
    return;
  }

  // -------------------------------------------------------------------------
  // 1. CONSTANTS & QUESTION DEFINITIONS
  // -------------------------------------------------------------------------
  const STORAGE_KEYS = {
    ALTERS: "checkin_alters_v1",
    LOG: "checkin_log_v1"
  };

  const COFRONT_THRESHOLD = 5; // Percentage points within #1 to flag co-front / tie

  const CORNER_RADII = {
    sharp: "3px",
    subtle: "10px",
    rounded: "16px",
    pill: "26px"
  };

  const QUESTIONS = [
    {
      id: "gender",
      type: "scale",
      label: "Gender identity",
      shortLabel: "Gender",
      weight: 3.0,
      minLabel: "Strongly feminine",
      midLabel: "Neutral / Androgynous",
      maxLabel: "Strongly masculine",
      valueLabels: {
        1: "Strongly feminine",
        2: "Mostly feminine",
        3: "Neutral / Androgynous",
        4: "Mostly masculine",
        5: "Strongly masculine"
      }
    },
    {
      id: "age",
      type: "age",
      label: "Felt age",
      shortLabel: "Felt age",
      weight: 3.0,
      hint: "Drag both handles to set a range, or stack them for an exact age."
    },
    {
      id: "confidence",
      type: "scale",
      label: "Confidence",
      shortLabel: "Confidence",
      weight: 1.0,
      minLabel: "Very low",
      midLabel: "",
      maxLabel: "Very high",
      valueLabels: {
        1: "Very low",
        2: "Low",
        3: "Moderate",
        4: "High",
        5: "Very high"
      }
    },
    {
      id: "anxiety",
      type: "scale",
      label: "Anxiety",
      shortLabel: "Anxiety",
      weight: 1.0,
      minLabel: "Very low",
      midLabel: "",
      maxLabel: "Very high",
      valueLabels: {
        1: "Very low",
        2: "Low",
        3: "Moderate",
        4: "High",
        5: "Very high"
      }
    },
    {
      id: "role",
      type: "scale",
      label: "Role instinct",
      shortLabel: "Role",
      weight: 1.0,
      minLabel: "Want to be cared for",
      midLabel: "",
      maxLabel: "Want to protect / take charge",
      valueLabels: {
        1: "Want to be cared for",
        2: "Lean cared for",
        3: "Balanced",
        4: "Lean protective",
        5: "Protect / take charge"
      }
    },
    {
      id: "clarity",
      type: "scale",
      label: "Mental clarity",
      shortLabel: "Clarity",
      weight: 1.0,
      minLabel: "Floaty",
      midLabel: "",
      maxLabel: "Sharp",
      valueLabels: {
        1: "Floaty",
        2: "Hazy",
        3: "Moderate",
        4: "Clear",
        5: "Sharp"
      }
    },
    {
      id: "talkativeness",
      type: "scale",
      label: "Talkativeness",
      shortLabel: "Talkativeness",
      weight: 1.0,
      minLabel: "Nonverbal",
      midLabel: "",
      maxLabel: "Chatty",
      valueLabels: {
        1: "Nonverbal",
        2: "Quiet",
        3: "Moderate",
        4: "Talkative",
        5: "Chatty"
      }
    },
    {
      id: "groundedness",
      type: "scale",
      label: "Body groundedness",
      shortLabel: "Groundedness",
      weight: 1.0,
      minLabel: "Dissociated",
      midLabel: "",
      maxLabel: "Grounded",
      valueLabels: {
        1: "Dissociated",
        2: "Detached",
        3: "In-between",
        4: "Mostly grounded",
        5: "Grounded"
      }
    },
    {
      id: "bodyGender",
      type: "scale",
      label: "Body gender presentation",
      shortLabel: "Body gender",
      weight: 1.0,
      minLabel: "Strong dysphoria / Feels wrong",
      midLabel: "",
      maxLabel: "Comfortable / Feels right",
      valueLabels: {
        1: "Strong dysphoria",
        2: "Uncomfortable",
        3: "Neutral",
        4: "Mostly comfortable",
        5: "Comfortable"
      }
    },
    {
      id: "wants",
      type: "multi",
      label: "What do you wanna do right now?",
      shortLabel: "Wants",
      weight: 1.2,
      hint: "Select any that fit, or skip."
    },
    {
      id: "colors",
      type: "multi",
      label: "What's your favorite color?",
      shortLabel: "Color",
      weight: 1.2,
      hint: "Select any that fit, or skip."
    }
  ];

  const TRAIT_EDITOR_META = [
    { id: "gender", label: "Gender identity (1–5)", min: 1, max: 5 },
    { id: "age", label: "Felt age (0–100)", min: 0, max: 100 },
    { id: "confidence", label: "Confidence (1–5)", min: 1, max: 5 },
    { id: "anxiety", label: "Anxiety (1–5)", min: 1, max: 5 },
    { id: "role", label: "Role instinct (1–5)", min: 1, max: 5 },
    { id: "clarity", label: "Mental clarity (1–5)", min: 1, max: 5 },
    { id: "talkativeness", label: "Talkativeness (1–5)", min: 1, max: 5 },
    { id: "groundedness", label: "Body groundedness (1–5)", min: 1, max: 5 },
    { id: "bodyGender", label: "Body gender presentation (1–5)", min: 1, max: 5 }
  ];

  // -------------------------------------------------------------------------
  // 2. APPLICATION STATE & STORAGE
  // -------------------------------------------------------------------------
  const state = {
    activeTab: "quiz",
    alters: [],
    log: [],
    quiz: {
      index: 0,
      answers: createEmptyAnswers(),
      ageDraft: [18, 25], // Visual position of dual-handle slider before/during selection
      viewingResults: false,
      viewingLogEntryId: null
    },
    editingAlterId: null,
    confirmCallback: null,
    toastTimer: null
  };

  function createEmptyAnswers() {
    return {
      gender: null,
      age: null,
      confidence: null,
      anxiety: null,
      role: null,
      clarity: null,
      talkativeness: null,
      groundedness: null,
      bodyGender: null,
      wants: [],
      colors: []
    };
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadAlters() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ALTERS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(normalizeAlter);
        }
      }
    } catch (err) {
      console.warn("Could not read alters from localStorage; falling back to defaults.", err);
    }
    const defaults = deepClone(DATA.DEFAULT_ALTERS).map(normalizeAlter);
    saveAlters(defaults);
    return defaults;
  }

  function saveAlters(altersList) {
    try {
      localStorage.setItem(STORAGE_KEYS.ALTERS, JSON.stringify(altersList));
    } catch (err) {
      console.error("Failed to save alters:", err);
      showToast("Storage full — could not save changes.");
    }
  }

  function loadLog() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LOG);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.warn("Could not read log from localStorage.", err);
    }
    return [];
  }

  function saveLog(logList) {
    try {
      localStorage.setItem(STORAGE_KEYS.LOG, JSON.stringify(logList));
    } catch (err) {
      console.error("Failed to save log:", err);
      showToast("Storage full — could not save log.");
    }
  }

  function normalizeAlter(alter) {
    const safeTheme = Object.assign(
      {
        bgPrimary: "#16181c",
        bgSecondary: "#262930",
        accent: "#9096a2",
        textColor: "#eceef2",
        fontPreset: "inter",
        corners: "rounded",
        textCase: "normal",
        vibe: "gradient",
        customOverride: !alter.themeClass
      },
      alter.theme || {}
    );

    const safeTraits = {};
    TRAIT_EDITOR_META.forEach(function (meta) {
      const val = alter.traits ? alter.traits[meta.id] : null;
      if (Array.isArray(val) && val.length === 2) {
        const lo = clamp(Number(val[0]), meta.min, meta.max);
        const hi = clamp(Number(val[1]), meta.min, meta.max);
        safeTraits[meta.id] = [Math.min(lo, hi), Math.max(lo, hi)];
      } else if (typeof val === "number" && !isNaN(val)) {
        const clamped = clamp(val, meta.min, meta.max);
        safeTraits[meta.id] = [clamped, clamped];
      } else {
        safeTraits[meta.id] = null;
      }
    });

    return {
      id: alter.id || generateId("alter"),
      name: String(alter.name || "Unnamed").trim(),
      themeClass: alter.themeClass || null,
      accentColor: alter.accentColor || safeTheme.accent || "#9096a2",
      traits: safeTraits,
      wants: Array.isArray(alter.wants) ? alter.wants.slice() : null,
      colors: Array.isArray(alter.colors) ? alter.colors.slice() : null,
      theme: safeTheme
    };
  }

  // -------------------------------------------------------------------------
  // 3. DOM REFERENCES
  // -------------------------------------------------------------------------
  const dom = {
    views: {
      quiz: document.getElementById("view-quiz"),
      log: document.getElementById("view-log"),
      stats: document.getElementById("view-stats"),
      alters: document.getElementById("view-alters")
    },
    tabButtons: Array.from(document.querySelectorAll(".tab-item")),

    // Quiz
    quizStage: document.getElementById("quiz-stage"),
    quizCounter: document.getElementById("quiz-counter"),
    quizProgressTrack: document.querySelector(".quiz-progress-track"),
    quizProgressFill: document.getElementById("quiz-progress-fill"),
    quizQuestionContainer: document.getElementById("quiz-question-container"),
    btnQuizRestart: document.getElementById("btn-quiz-restart"),
    btnQuizBack: document.getElementById("btn-quiz-back"),
    btnQuizSkip: document.getElementById("btn-quiz-skip"),
    btnQuizNext: document.getElementById("btn-quiz-next"),

    // Results
    quizResults: document.getElementById("quiz-results"),
    btnBackToLog: document.getElementById("btn-back-to-log"),
    resultsTitle: document.getElementById("results-title"),
    resultsTimestamp: document.getElementById("results-timestamp"),
    cofrontBanner: document.getElementById("cofront-banner"),
    resultsCards: document.getElementById("results-cards"),
    resultsFooterActions: document.getElementById("results-footer-actions"),
    btnRetakeQuiz: document.getElementById("btn-retake-quiz"),

    // Log
    logCount: document.getElementById("log-count"),
    logList: document.getElementById("log-list"),
    logEmpty: document.getElementById("log-empty"),

    // Stats
    statsSummary: document.getElementById("stats-summary"),
    statTotalCheckins: document.getElementById("stat-total-checkins"),
    statUniqueAlters: document.getElementById("stat-unique-alters"),
    statCofrontCount: document.getElementById("stat-cofront-count"),
    statsBars: document.getElementById("stats-bars"),
    statsEmpty: document.getElementById("stats-empty"),

    // Alters Manager
    altersCount: document.getElementById("alters-count"),
    altersSearch: document.getElementById("alters-search"),
    altersList: document.getElementById("alters-list"),
    btnAddAlter: document.getElementById("btn-add-alter"),
    btnExportJson: document.getElementById("btn-export-json"),
    btnImportJson: document.getElementById("btn-import-json"),
    btnResetDefaults: document.getElementById("btn-reset-defaults"),
    importJsonInput: document.getElementById("import-json-input"),

    // Alter Modal
    alterModal: document.getElementById("alter-modal"),
    alterModalTitle: document.getElementById("alter-modal-title"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    alterForm: document.getElementById("alter-form"),
    fieldAlterId: document.getElementById("field-alter-id"),
    fieldName: document.getElementById("field-name"),
    formTraitsContainer: document.getElementById("form-traits-container"),
    fieldWantsAny: document.getElementById("field-wants-any"),
    formWantsChips: document.getElementById("form-wants-chips"),
    fieldColorsAny: document.getElementById("field-colors-any"),
    formColorsChips: document.getElementById("form-colors-chips"),
    bespokeToggleWrap: document.getElementById("bespoke-toggle-wrap"),
    fieldCustomOverride: document.getElementById("field-custom-override"),
    aestheticPreview: document.getElementById("aesthetic-preview"),
    aestheticControls: document.getElementById("aesthetic-controls"),
    fieldBgPrimary: document.getElementById("field-bg-primary"),
    fieldBgSecondary: document.getElementById("field-bg-secondary"),
    fieldAccent: document.getElementById("field-accent"),
    fieldTextColor: document.getElementById("field-text-color"),
    fieldFontPreset: document.getElementById("field-font-preset"),
    fieldCorners: document.getElementById("field-corners"),
    fieldTextCase: document.getElementById("field-text-case"),
    fieldVibe: document.getElementById("field-vibe"),
    btnCancelAlter: document.getElementById("btn-cancel-alter"),

    // Confirm Modal & Toast
    confirmModal: document.getElementById("confirm-modal"),
    confirmTitle: document.getElementById("confirm-title"),
    confirmMessage: document.getElementById("confirm-message"),
    btnConfirmCancel: document.getElementById("btn-confirm-cancel"),
    btnConfirmOk: document.getElementById("btn-confirm-ok"),
    toast: document.getElementById("toast")
  };

  // -------------------------------------------------------------------------
  // 4. SCORING ENGINE (WITH DYNAMIC RARITY WEIGHTING)
  // -------------------------------------------------------------------------

  /**
   * Standard Dynamic Rarity Multiplier:
   * - If explicitMatches === 0 -> 1.0
   * - Otherwise -> 1 + (1 - prevalence)^2 * 1.5
   */
  function getRarityMultiplier(explicitMatches, rosterCount, scaleFactor) {
    const factor = typeof scaleFactor === "number" ? scaleFactor : 1.5;
    if (!explicitMatches || rosterCount <= 0) return 1.0;
    const prevalence = explicitMatches / rosterCount;
    return 1 + Math.pow(1 - prevalence, 2) * factor;
  }

  /**
   * Scores every alter in the active roster against the user's quiz answers.
   * Returns a sorted array of scored result objects.
   */
  function scoreAlters(answers, alters) {
    const N = alters.length;
    if (N === 0) return [];

    // Initialize accumulators per alter
    const accumulators = alters.map(function (alter) {
      return {
        alter: alter,
        weightedScoreSum: 0,
        totalWeightSum: 0,
        explicitReasons: [],
        wildcardReasons: []
      };
    });

    // --- 4A. Evaluate 1–5 Scale Questions ---
    const scaleQuestions = QUESTIONS.filter(function (q) {
      return q.type === "scale";
    });

    scaleQuestions.forEach(function (q) {
      const u = answers[q.id];
      if (u === null || u === undefined) return; // Skipped -> omit completely

      // Count how many alters explicitly include u in [min, max]
      let explicitMatches = 0;
      for (let i = 0; i < N; i++) {
        const range = alters[i].traits[q.id];
        if (Array.isArray(range) && u >= range[0] && u <= range[1]) {
          explicitMatches++;
        }
      }

      const rarityMult = getRarityMultiplier(explicitMatches, N, 1.5);
      const explicitEffWeight = q.weight * rarityMult;
      const valueDesc = q.valueLabels && q.valueLabels[u] ? q.valueLabels[u] : String(u);

      for (let i = 0; i < N; i++) {
        const acc = accumulators[i];
        const range = acc.alter.traits[q.id];

        if (!Array.isArray(range)) {
          // Wildcard "any": no rarity boost, neutral-positive 0.68 at 0.5 * baseWeight
          const w = 0.5 * q.weight;
          const s = 0.68;
          acc.weightedScoreSum += s * w;
          acc.totalWeightSum += w;
          acc.wildcardReasons.push({
            contribution: s * w,
            score: s,
            label: q.shortLabel + ": " + valueDesc + " (" + u + "/5)"
          });
          continue;
        }

        const min = range[0];
        const max = range[1];
        let s = 0;
        let isInside = false;

        if (u >= min && u <= max) {
          isInside = true;
          const width = max - min;
          if (width <= 2) s = 1.0;
          else if (width === 3) s = 0.98;
          else s = 0.95;
        } else {
          const dist = Math.min(Math.abs(u - min), Math.abs(u - max));
          s = Math.max(0, 1 - dist / 3.5);
        }

        acc.weightedScoreSum += s * explicitEffWeight;
        acc.totalWeightSum += explicitEffWeight;

        if (isInside || s >= 0.7) {
          acc.explicitReasons.push({
            contribution: s * explicitEffWeight,
            score: s,
            label: q.shortLabel + ": " + valueDesc + " (" + u + "/5)"
          });
        }
      }
    });

    // --- 4B. Evaluate Felt Age Dual-Range (0–100, base weight 3.0) ---
    if (Array.isArray(answers.age) && answers.age.length === 2) {
      const uMin = Math.min(answers.age[0], answers.age[1]);
      const uMax = Math.max(answers.age[0], answers.age[1]);
      const uSpan = uMax - uMin;
      const spanFactor = uSpan > 12 ? Math.max(0.45, 1 - (uSpan - 12) / 90) : 1.0;

      let explicitMatches = 0;
      for (let i = 0; i < N; i++) {
        const aRange = alters[i].traits.age;
        if (Array.isArray(aRange) && uMin <= aRange[1] && aRange[0] <= uMax) {
          explicitMatches++;
        }
      }

      const ageRarity = getRarityMultiplier(explicitMatches, N, 0.6);
      const explicitEffWeight = 3.0 * spanFactor * ageRarity;
      const userAgeText = uMin === uMax ? String(uMin) : uMin + "–" + uMax;

      for (let i = 0; i < N; i++) {
        const acc = accumulators[i];
        const aRange = acc.alter.traits.age;

        if (!Array.isArray(aRange)) {
          const w = 0.5 * 3.0 * spanFactor;
          const s = 0.68;
          acc.weightedScoreSum += s * w;
          acc.totalWeightSum += w;
          acc.wildcardReasons.push({
            contribution: s * w,
            score: s,
            label: "Felt age (" + userAgeText + ")"
          });
          continue;
        }

        const aMin = aRange[0];
        const aMax = aRange[1];
        const overlaps = uMin <= aMax && aMin <= uMax;
        let s = 0;

        if (overlaps) {
          const aSpan = aMax - aMin;
          s = aSpan > 45 ? 0.97 : 1.0;
        } else {
          const gap = Math.max(aMin - uMax, uMin - aMax);
          s = Math.exp(-gap / 14);
        }

        acc.weightedScoreSum += s * explicitEffWeight;
        acc.totalWeightSum += explicitEffWeight;

        if (overlaps || s >= 0.72) {
          acc.explicitReasons.push({
            contribution: s * explicitEffWeight,
            score: s,
            label: "Felt age (" + userAgeText + ")"
          });
        }
      }
    }

    // --- 4C. Evaluate Multi-Select Questions (Q10 Wants & Q11 Colors) ---
    [
      { id: "wants", prefix: "Wants", baseWeight: 1.2 },
      { id: "colors", prefix: "Color", baseWeight: 1.2 }
    ].forEach(function (cfg) {
      const selected = Array.isArray(answers[cfg.id]) ? answers[cfg.id] : [];
      const k = selected.length;
      if (k === 0) return; // Skipped -> omit completely

      const baseEffWeight = cfg.baseWeight / (1 + 0.35 * (k - 1));

      // Per-option rarity weight
      const optionWeights = {};
      let totalSelectedOptWeight = 0;

      selected.forEach(function (opt) {
        let optMatches = 0;
        for (let i = 0; i < N; i++) {
          const list = alters[i][cfg.id];
          if (Array.isArray(list) && list.indexOf(opt) !== -1) {
            optMatches++;
          }
        }
        const wOpt = getRarityMultiplier(optMatches, N, 1.5);
        optionWeights[opt] = wOpt;
        totalSelectedOptWeight += wOpt;
      });

      const avgRarity = totalSelectedOptWeight / k;
      const explicitEffWeight = Math.min(1.8 * baseEffWeight, baseEffWeight * avgRarity);

      for (let i = 0; i < N; i++) {
        const acc = accumulators[i];
        const alterList = acc.alter[cfg.id];

        if (!Array.isArray(alterList)) {
          // Wildcard "any"
          const w = 0.5 * baseEffWeight;
          const s = 0.68;
          acc.weightedScoreSum += s * w;
          acc.totalWeightSum += w;
          acc.wildcardReasons.push({
            contribution: s * w,
            score: s,
            label: cfg.prefix + ": " + selected.slice(0, 2).join(", ")
          });
          continue;
        }

        let matchedOptWeight = 0;
        const matchedItems = [];

        selected.forEach(function (opt) {
          if (alterList.indexOf(opt) !== -1) {
            matchedOptWeight += optionWeights[opt];
            matchedItems.push({ opt: opt, weight: optionWeights[opt] });
          }
        });

        const hits = matchedItems.length;
        let s = 0;
        if (hits > 0 && totalSelectedOptWeight > 0) {
          const ratioSelected = matchedOptWeight / totalSelectedOptWeight;
          const ratioAlter = alterList.length > 0 ? hits / alterList.length : 0;
          s = 0.85 * ratioSelected + 0.15 * ratioAlter;
        }

        acc.weightedScoreSum += s * explicitEffWeight;
        acc.totalWeightSum += explicitEffWeight;

        if (hits > 0) {
          // Sort matched options by rarity descending so standout matches show first
          matchedItems.sort(function (a, b) {
            return b.weight - a.weight;
          });
          const shown = matchedItems.slice(0, 2).map(function (m) {
            return m.opt;
          });
          const extra = matchedItems.length > 2 ? " +" + (matchedItems.length - 2) : "";

          acc.explicitReasons.push({
            contribution: s * explicitEffWeight,
            score: s,
            label: cfg.prefix + ": " + shown.join(", ") + extra
          });
        }
      }
    });

    // --- 4D. Compile Final Percentages & Top 3–4 Match Reasons ---
    const results = accumulators.map(function (acc) {
      const rawRatio = acc.totalWeightSum > 0 ? acc.weightedScoreSum / acc.totalWeightSum : 0;
      const pct = clamp(Math.round(rawRatio * 100), 0, 100);

      // Prefer explicit matched reasons; fall back to wildcard reasons only if none matched
      const sourceReasons =
        acc.explicitReasons.length > 0 ? acc.explicitReasons : acc.wildcardReasons;

      const sortedReasons = sourceReasons
        .slice()
        .sort(function (a, b) {
          return b.contribution - a.contribution;
        })
        .slice(0, 4)
        .map(function (r) {
          return r.label;
        });

      return {
        id: acc.alter.id,
        name: acc.alter.name,
        themeClass: acc.alter.themeClass,
        accentColor: acc.alter.accentColor,
        theme: deepClone(acc.alter.theme),
        pct: pct,
        rawRatio: rawRatio,
        reasons: sortedReasons
      };
    });

    // Deterministic sort: pct desc -> rawRatio desc -> alphabetical name asc
    results.sort(function (a, b) {
      if (b.pct !== a.pct) return b.pct - a.pct;
      if (Math.abs(b.rawRatio - a.rawRatio) > 1e-9) return b.rawRatio - a.rawRatio;
      return a.name.localeCompare(b.name);
    });

    return results;
  }

  // -------------------------------------------------------------------------
  // 5. QUIZ FLOW, TRANSITIONS & DUAL-HANDLE AGE SLIDER
  // -------------------------------------------------------------------------
  function startFreshQuiz() {
    state.quiz.index = 0;
    state.quiz.answers = createEmptyAnswers();
    state.quiz.ageDraft = [18, 25];
    state.quiz.viewingResults = false;
    state.quiz.viewingLogEntryId = null;

    dom.quizResults.classList.add("hidden");
    dom.quizStage.classList.remove("hidden");
    renderCurrentQuestion("none");
  }

  function renderCurrentQuestion(direction) {
    const q = QUESTIONS[state.quiz.index];
    const total = QUESTIONS.length;
    const stepNum = state.quiz.index + 1;

    dom.quizCounter.textContent = stepNum + " / " + total;
    dom.quizProgressTrack.setAttribute("aria-valuenow", String(stepNum));
    dom.quizProgressFill.style.width = ((stepNum / total) * 100).toFixed(2) + "%";

    dom.btnQuizBack.disabled = state.quiz.index === 0;
    dom.btnQuizNext.textContent = state.quiz.index === total - 1 ? "Finish" : "Next";

    const slide = document.createElement("div");
    slide.className = "question-slide";
    if (direction === "forward") slide.classList.add("enter-from-right");
    else if (direction === "back") slide.classList.add("enter-from-left");
    else slide.classList.add("is-visible");

    const titleEl = document.createElement("h2");
    titleEl.className = "question-title";
    titleEl.textContent = q.label;
    slide.appendChild(titleEl);

    if (q.hint) {
      const hintEl = document.createElement("p");
      hintEl.className = "question-hint";
      hintEl.textContent = q.hint;
      slide.appendChild(hintEl);
    } else {
      const spacer = document.createElement("div");
      spacer.style.height = "18px";
      slide.appendChild(spacer);
    }

    if (q.type === "scale") {
      slide.appendChild(buildScaleControl(q));
    } else if (q.type === "age") {
      slide.appendChild(buildDualAgeSlider());
    } else if (q.type === "multi") {
      slide.appendChild(buildMultiSelectChips(q));
    }

    dom.quizQuestionContainer.innerHTML = "";
    dom.quizQuestionContainer.appendChild(slide);

    if (direction === "forward" || direction === "back") {
      // Force layout before triggering calm slide/fade transition
      void slide.offsetWidth;
      slide.classList.remove("enter-from-right", "enter-from-left");
      slide.classList.add("is-visible");
    }

    updateQuizNextButtonState();
  }

  function updateQuizNextButtonState() {
    const q = QUESTIONS[state.quiz.index];
    if (q.type === "age") {
      // Age slider always displays a valid range ready to confirm (or Skip to omit)
      dom.btnQuizNext.disabled = false;
      return;
    }
    if (q.type === "scale") {
      dom.btnQuizNext.disabled = state.quiz.answers[q.id] === null;
      return;
    }
    if (q.type === "multi") {
      const list = state.quiz.answers[q.id];
      dom.btnQuizNext.disabled = !Array.isArray(list) || list.length === 0;
    }
  }

  function buildScaleControl(q) {
    const wrap = document.createElement("div");
    wrap.className = "scale-group";

    const btnRow = document.createElement("div");
    btnRow.className = "scale-buttons";
    btnRow.setAttribute("role", "radiogroup");
    btnRow.setAttribute("aria-label", q.label);

    const currentVal = state.quiz.answers[q.id];

    for (let n = 1; n <= 5; n++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scale-btn" + (currentVal === n ? " selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", currentVal === n ? "true" : "false");
      btn.setAttribute("aria-label", n + " — " + (q.valueLabels[n] || n));
      btn.innerHTML = '<span class="scale-num">' + n + "</span>";

      btn.addEventListener("click", function () {
        state.quiz.answers[q.id] = n;
        Array.from(btnRow.children).forEach(function (child, idx) {
          const isSel = idx + 1 === n;
          child.classList.toggle("selected", isSel);
          child.setAttribute("aria-checked", isSel ? "true" : "false");
        });
        updateQuizNextButtonState();
      });

      btnRow.appendChild(btn);
    }

    const anchors = document.createElement("div");
    anchors.className = "scale-anchors";
    anchors.innerHTML =
      '<span class="scale-anchor-left">1 · ' + escapeHtml(q.minLabel) + "</span>" +
      '<span class="scale-anchor-mid">' + (q.midLabel ? "3 · " + escapeHtml(q.midLabel) : "") + "</span>" +
      '<span class="scale-anchor-right">5 · ' + escapeHtml(q.maxLabel) + "</span>";

    wrap.appendChild(btnRow);
    wrap.appendChild(anchors);
    return wrap;
  }

  /**
   * Custom 0–100 Dual-Handle Range Slider
   * - Supports exact age (both thumbs on the same value)
   * - Smart stacked-thumb disambiguation so thumbs NEVER get stuck together
   * - Full mobile touch & desktop pointer support + keyboard arrows
   */
  function buildDualAgeSlider() {
    const initial = Array.isArray(state.quiz.answers.age)
      ? state.quiz.answers.age.slice()
      : state.quiz.ageDraft.slice();

    let minVal = clamp(Math.round(initial[0]), 0, 100);
    let maxVal = clamp(Math.round(initial[1]), 0, 100);
    if (minVal > maxVal) {
      const tmp = minVal;
      minVal = maxVal;
      maxVal = tmp;
    }

    const wrap = document.createElement("div");
    wrap.className = "dual-range-wrap";

    const readout = document.createElement("div");
    readout.className = "dual-range-readout";
    const valueEl = document.createElement("span");
    valueEl.className = "dual-range-value";
    const subEl = document.createElement("span");
    subEl.className = "dual-range-sub";
    readout.appendChild(valueEl);
    readout.appendChild(subEl);

    const trackArea = document.createElement("div");
    trackArea.className = "dual-range-track-area";

    const rail = document.createElement("div");
    rail.className = "dual-range-rail";
    const fill = document.createElement("div");
    fill.className = "dual-range-fill";
    rail.appendChild(fill);
    trackArea.appendChild(rail);

    const thumbMin = document.createElement("div");
    thumbMin.className = "dual-range-thumb";
    thumbMin.setAttribute("role", "slider");
    thumbMin.setAttribute("tabindex", "0");
    thumbMin.setAttribute("aria-label", "Minimum felt age");
    thumbMin.setAttribute("aria-valuemin", "0");
    thumbMin.setAttribute("aria-valuemax", "100");

    const thumbMax = document.createElement("div");
    thumbMax.className = "dual-range-thumb";
    thumbMax.setAttribute("role", "slider");
    thumbMax.setAttribute("tabindex", "0");
    thumbMax.setAttribute("aria-label", "Maximum felt age");
    thumbMax.setAttribute("aria-valuemin", "0");
    thumbMax.setAttribute("aria-valuemax", "100");

    trackArea.appendChild(thumbMin);
    trackArea.appendChild(thumbMax);

    const ticks = document.createElement("div");
    ticks.className = "dual-range-ticks";
    ticks.innerHTML = "<span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>";

    const note = document.createElement("p");
    note.className = "dual-range-note";
    note.textContent = "Tap Next to confirm this range, or Skip if unsure.";

    wrap.appendChild(readout);
    wrap.appendChild(trackArea);
    wrap.appendChild(ticks);
    wrap.appendChild(note);

    function syncVisuals(commitAnswer) {
      thumbMin.style.left = minVal + "%";
      thumbMax.style.left = maxVal + "%";
      fill.style.left = minVal + "%";
      fill.style.width = Math.max(0, maxVal - minVal) + "%";

      thumbMin.setAttribute("aria-valuenow", String(minVal));
      thumbMax.setAttribute("aria-valuenow", String(maxVal));

      if (minVal === maxVal) {
        valueEl.textContent = String(minVal);
        subEl.textContent = "exact";
      } else {
        valueEl.textContent = minVal + " – " + maxVal;
        subEl.textContent = "years";
      }

      // When stacked at 100, keep min thumb above so dragging left works cleanly
      if (minVal === maxVal && minVal === 100) {
        thumbMin.style.zIndex = "3";
        thumbMax.style.zIndex = "2";
      } else if (minVal === maxVal && maxVal === 0) {
        thumbMin.style.zIndex = "2";
        thumbMax.style.zIndex = "3";
      } else {
        thumbMin.style.zIndex = "";
        thumbMax.style.zIndex = "";
      }

      state.quiz.ageDraft = [minVal, maxVal];
      if (commitAnswer) {
        state.quiz.answers.age = [minVal, maxVal];
      }
    }

    function clientXToValue(clientX) {
      const rect = rail.getBoundingClientRect();
      if (rect.width <= 0) return minVal;
      const pct = (clientX - rect.left) / rect.width;
      return clamp(Math.round(pct * 100), 0, 100);
    }

    let activeThumb = null; // "min" | "max" | "stacked"
    let activePointerId = null;

    function startDrag(which, e) {
      e.preventDefault();
      activePointerId = e.pointerId;
      trackArea.setPointerCapture(e.pointerId);

      if (minVal === maxVal) {
        // Resolve which thumb moves on the very first drag delta so they never jam
        activeThumb = "stacked";
      } else {
        activeThumb = which;
      }

      thumbMin.classList.toggle("active", activeThumb === "min");
      thumbMax.classList.toggle("active", activeThumb === "max");
    }

    thumbMin.addEventListener("pointerdown", function (e) {
      startDrag("min", e);
    });

    thumbMax.addEventListener("pointerdown", function (e) {
      startDrag("max", e);
    });

    // Tapping anywhere on the track snaps the closest thumb and begins dragging
    trackArea.addEventListener("pointerdown", function (e) {
      if (e.target === thumbMin || e.target === thumbMax) return;
      e.preventDefault();
      const tapped = clientXToValue(e.clientX);
      const distMin = Math.abs(tapped - minVal);
      const distMax = Math.abs(tapped - maxVal);

      if (minVal === maxVal) {
        activeThumb = tapped < minVal ? "min" : "max";
      } else {
        activeThumb = distMin <= distMax ? "min" : "max";
      }

      if (activeThumb === "min") {
        minVal = Math.min(tapped, maxVal);
      } else {
        maxVal = Math.max(tapped, minVal);
      }

      activePointerId = e.pointerId;
      trackArea.setPointerCapture(e.pointerId);
      thumbMin.classList.toggle("active", activeThumb === "min");
      thumbMax.classList.toggle("active", activeThumb === "max");
      syncVisuals(true);
    });

    trackArea.addEventListener("pointermove", function (e) {
      if (activePointerId !== e.pointerId || !activeThumb) return;
      const val = clientXToValue(e.clientX);

      if (activeThumb === "stacked") {
        if (val < minVal) {
          activeThumb = "min";
        } else if (val > maxVal) {
          activeThumb = "max";
        } else {
          return;
        }
        thumbMin.classList.toggle("active", activeThumb === "min");
        thumbMax.classList.toggle("active", activeThumb === "max");
      }

      if (activeThumb === "min") {
        minVal = Math.min(val, maxVal);
      } else if (activeThumb === "max") {
        maxVal = Math.max(val, minVal);
      }
      syncVisuals(true);
    });

    function endDrag(e) {
      if (activePointerId !== e.pointerId) return;
      activeThumb = null;
      activePointerId = null;
      thumbMin.classList.remove("active");
      thumbMax.classList.remove("active");
    }

    trackArea.addEventListener("pointerup", endDrag);
    trackArea.addEventListener("pointercancel", endDrag);

    // Keyboard accessibility for both thumbs
    function handleThumbKey(which, e) {
      const step = e.shiftKey ? 5 : 1;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        if (which === "min") minVal = clamp(minVal - step, 0, maxVal);
        else maxVal = clamp(maxVal - step, minVal, 100);
        syncVisuals(true);
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        if (which === "min") minVal = clamp(minVal + step, 0, maxVal);
        else maxVal = clamp(maxVal + step, minVal, 100);
        syncVisuals(true);
      }
    }

    thumbMin.addEventListener("keydown", function (e) {
      handleThumbKey("min", e);
    });
    thumbMax.addEventListener("keydown", function (e) {
      handleThumbKey("max", e);
    });

    syncVisuals(false);
    return wrap;
  }

  function buildMultiSelectChips(q) {
    const wrap = document.createElement("div");
    const grid = document.createElement("div");
    grid.className = "chip-grid";

    const options = q.id === "wants" ? DATA.WANT_OPTIONS : DATA.COLOR_OPTIONS;
    const isColor = q.id === "colors";
    const selectedSet = new Set(state.quiz.answers[q.id] || []);

    const meta = document.createElement("p");
    meta.className = "chip-selection-meta";

    function updateMeta() {
      const count = selectedSet.size;
      meta.textContent = count > 0 ? count + " selected" : "";
    }

    options.forEach(function (opt) {
      const chip = document.createElement("button");
      chip.type = "button";
      const isSelected = selectedSet.has(opt);
      chip.className = "quiz-chip" + (isSelected ? " selected" : "");
      chip.setAttribute("aria-pressed", isSelected ? "true" : "false");

      if (isColor && DATA.COLOR_SWATCHES[opt]) {
        const dot = document.createElement("span");
        dot.className = "chip-dot";
        dot.style.backgroundColor = DATA.COLOR_SWATCHES[opt];
        chip.appendChild(dot);
      }

      const labelSpan = document.createElement("span");
      labelSpan.textContent = opt;
      chip.appendChild(labelSpan);

      chip.addEventListener("click", function () {
        if (selectedSet.has(opt)) {
          selectedSet.delete(opt);
          chip.classList.remove("selected");
          chip.setAttribute("aria-pressed", "false");
        } else {
          selectedSet.add(opt);
          chip.classList.add("selected");
          chip.setAttribute("aria-pressed", "true");
        }
        state.quiz.answers[q.id] = Array.from(selectedSet);
        updateMeta();
        updateQuizNextButtonState();
      });

      grid.appendChild(chip);
    });

    updateMeta();
    wrap.appendChild(grid);
    wrap.appendChild(meta);
    return wrap;
  }

  function handleQuizNext() {
    const q = QUESTIONS[state.quiz.index];

    // If user tapped Next on Age without dragging, commit the visible draft range
    if (q.type === "age" && state.quiz.answers.age === null) {
      state.quiz.answers.age = state.quiz.ageDraft.slice();
    }

    if (state.quiz.index < QUESTIONS.length - 1) {
      state.quiz.index++;
      renderCurrentQuestion("forward");
    } else {
      completeQuiz();
    }
  }

  function handleQuizSkip() {
    const q = QUESTIONS[state.quiz.index];

    // Explicitly clear this question's answer so it is completely omitted from scoring
    if (q.type === "multi") {
      state.quiz.answers[q.id] = [];
    } else {
      state.quiz.answers[q.id] = null;
    }

    if (state.quiz.index < QUESTIONS.length - 1) {
      state.quiz.index++;
      renderCurrentQuestion("forward");
    } else {
      completeQuiz();
    }
  }

  function handleQuizBack() {
    if (state.quiz.index > 0) {
      state.quiz.index--;
      renderCurrentQuestion("back");
    }
  }

  function hasAnyAnswer(answers) {
    if (Array.isArray(answers.age)) return true;
    if (answers.wants.length > 0 || answers.colors.length > 0) return true;
    const scaleIds = [
      "gender",
      "confidence",
      "anxiety",
      "role",
      "clarity",
      "talkativeness",
      "groundedness",
      "bodyGender"
    ];
    return scaleIds.some(function (id) {
      return answers[id] !== null && answers[id] !== undefined;
    });
  }

  function completeQuiz() {
    if (state.alters.length === 0) {
      showToast("Add at least one alter in the Alters tab first.");
      return;
    }

    if (!hasAnyAnswer(state.quiz.answers)) {
      showToast("Answer at least one question to check in.");
      return;
    }

    const allScored = scoreAlters(state.quiz.answers, state.alters);
    const top5 = allScored.slice(0, 5);
    const topScore = top5.length > 0 ? top5[0].pct : 0;

    // Identify all alters tied within 5 percentage points of #1
    const tiedTopAlters = allScored
      .filter(function (item) {
        return topScore - item.pct <= COFRONT_THRESHOLD;
      })
      .map(function (item) {
        return {
          id: item.id,
          name: item.name,
          pct: item.pct,
          accentColor: item.accentColor
        };
      });

    const entry = {
      id: generateId("log"),
      timestamp: new Date().toISOString(),
      answers: deepClone(state.quiz.answers),
      tiedTopAlters: tiedTopAlters,
      top5: top5
    };

    // Save immediately to localStorage
    state.log.unshift(entry);
    saveLog(state.log);

    // Render Results View
    state.quiz.viewingResults = true;
    state.quiz.viewingLogEntryId = null;
    renderResultsView(entry, false);
  }

  // -------------------------------------------------------------------------
  // 6. RESULTS RENDERER & CARD THEME BUILDER
  // -------------------------------------------------------------------------
  function renderResultsView(entry, fromLog) {
    dom.quizStage.classList.add("hidden");
    dom.quizResults.classList.remove("hidden");

    dom.btnBackToLog.classList.toggle("hidden", !fromLog);
    dom.resultsFooterActions.classList.toggle("hidden", fromLog);

    dom.resultsTitle.textContent = fromLog ? "Saved Check-In" : "Check-In Results";
    dom.resultsTimestamp.textContent = formatDateTime(entry.timestamp);

    // Co-Front / Blurry Banner
    const tied = Array.isArray(entry.tiedTopAlters) ? entry.tiedTopAlters : [];
    if (tied.length > 1) {
      const names = tied
        .map(function (t) {
          return t.name;
        })
        .join(", ");
      dom.cofrontBanner.innerHTML =
        '<span class="cofront-label">Possible Co-Front / Blurry</span>' +
        '<span class="cofront-names">' + escapeHtml(names) + "</span>";
      dom.cofrontBanner.classList.remove("hidden");
    } else {
      dom.cofrontBanner.classList.add("hidden");
      dom.cofrontBanner.innerHTML = "";
    }

    // Stacked Top 5 Cards
    dom.resultsCards.innerHTML = "";
    (entry.top5 || []).forEach(function (resultItem, index) {
      const card = buildResultCardElement(resultItem, index + 1);
      dom.resultsCards.appendChild(card);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyCardTheme(cardEl, item) {
    const theme = item.theme || {};
    const useBespoke = Boolean(item.themeClass) && !theme.customOverride;

    if (useBespoke) {
      cardEl.classList.add(item.themeClass);
      return;
    }

    cardEl.classList.add("alter-theme-custom");
    if (theme.vibe) {
      cardEl.classList.add("vibe-" + theme.vibe);
    }

    const fontObj = DATA.FONT_PRESETS.find(function (f) {
      return f.id === theme.fontPreset;
    });

    cardEl.style.setProperty("--card-bg-1", theme.bgPrimary || "#16181c");
    cardEl.style.setProperty("--card-bg-2", theme.bgSecondary || "#262930");
    cardEl.style.setProperty("--card-accent", theme.accent || "#9096a2");
    cardEl.style.setProperty("--card-text", theme.textColor || "#eceef2");
    cardEl.style.setProperty("--card-font", fontObj ? fontObj.family : "'Inter', sans-serif");
    cardEl.style.setProperty("--card-radius", CORNER_RADII[theme.corners] || "14px");
    cardEl.style.setProperty(
      "--card-case",
      theme.textCase === "uppercase"
        ? "uppercase"
        : theme.textCase === "capitalize"
        ? "capitalize"
        : "none"
    );
  }

  function buildResultCardElement(item, rank) {
    const card = document.createElement("article");
    card.className = "result-card";
    applyCardTheme(card, item);

    const reasonsHtml =
      item.reasons && item.reasons.length > 0
        ? item.reasons
            .map(function (r) {
              return '<span class="reason-tag">' + escapeHtml(r) + "</span>";
            })
            .join("")
        : '<span class="result-card-empty-reason">Broad / flexible trait match</span>';

    card.innerHTML =
      '<div class="result-card-inner">' +
        '<div class="result-card-top">' +
          '<div class="result-card-identity">' +
            '<span class="result-card-rank">#' + rank + "</span>" +
            '<h2 class="result-card-name">' + escapeHtml(item.name) + "</h2>" +
          "</div>" +
          '<div class="result-card-score">' +
            '<span class="result-card-pct">' + item.pct + "%</span>" +
            '<span class="result-card-pct-label">match</span>' +
          "</div>" +
        "</div>" +
        '<div class="result-card-divider"></div>' +
        '<div class="result-card-reasons">' + reasonsHtml + "</div>" +
      "</div>";

    return card;
  }

  // -------------------------------------------------------------------------
  // 7. LOG TAB
  // -------------------------------------------------------------------------
  function renderLogView() {
    const total = state.log.length;
    dom.logCount.textContent = total === 1 ? "1 entry" : total + " entries";

    if (total === 0) {
      dom.logList.innerHTML = "";
      dom.logEmpty.classList.remove("hidden");
      return;
    }

    dom.logEmpty.classList.add("hidden");
    dom.logList.innerHTML = "";

    state.log.forEach(function (entry) {
      const card = document.createElement("div");
      card.className = "log-card";

      const mainBtn = document.createElement("button");
      mainBtn.type = "button";
      mainBtn.className = "log-card-main";

      const tied =
        Array.isArray(entry.tiedTopAlters) && entry.tiedTopAlters.length > 0
          ? entry.tiedTopAlters
          : entry.top5 && entry.top5[0]
          ? [entry.top5[0]]
          : [];

      const isCofront = tied.length > 1;
      const pillsHtml = tied
        .map(function (t) {
          const dotColor = t.accentColor || getAlterAccentById(t.id);
          return (
            '<span class="log-card-alter-pill">' +
              '<span class="log-card-alter-dot" style="background:' + escapeHtml(dotColor) + '"></span>' +
              '<span>' + escapeHtml(t.name) + "</span>" +
              '<span class="log-card-alter-pct">' + t.pct + "%</span>" +
            "</span>"
          );
        })
        .join("");

      mainBtn.innerHTML =
        '<div class="log-card-top">' +
          '<span class="log-card-date">' + escapeHtml(formatDateTime(entry.timestamp)) + "</span>" +
          (isCofront ? '<span class="log-card-badge">Co-Front</span>' : "") +
        "</div>" +
        '<div class="log-card-alters">' + pillsHtml + "</div>";

      mainBtn.addEventListener("click", function () {
        openSavedLogEntry(entry);
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "log-card-delete";
      delBtn.setAttribute("aria-label", "Delete log entry");
      delBtn.innerHTML =
        '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
          '<polyline points="3 6 5 6 21 6"></polyline>' +
          '<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>' +
          '<path d="M10 11v6"></path>' +
          '<path d="M14 11v6"></path>' +
        "</svg>";

      delBtn.addEventListener("click", function () {
        openConfirmDialog(
          "Delete entry?",
          "Remove the check-in from " + formatDateTime(entry.timestamp) + "?",
          function () {
            state.log = state.log.filter(function (item) {
              return item.id !== entry.id;
            });
            saveLog(state.log);
            renderLogView();
            showToast("Log entry deleted.");
          }
        );
      });

      card.appendChild(mainBtn);
      card.appendChild(delBtn);
      dom.logList.appendChild(card);
    });
  }

  function openSavedLogEntry(entry) {
    state.quiz.viewingResults = true;
    state.quiz.viewingLogEntryId = entry.id;

    // Show the results view inside view-quiz while keeping Log tab highlighted
    Object.keys(dom.views).forEach(function (key) {
      dom.views[key].classList.toggle("active", key === "quiz");
    });

    renderResultsView(entry, true);
  }

  // -------------------------------------------------------------------------
  // 8. STATS TAB
  // -------------------------------------------------------------------------
  function renderStatsView() {
    const totalCheckins = state.log.length;

    if (totalCheckins === 0) {
      dom.statsSummary.classList.add("hidden");
      dom.statsBars.innerHTML = "";
      dom.statsEmpty.classList.remove("hidden");
      return;
    }

    dom.statsEmpty.classList.add("hidden");
    dom.statsSummary.classList.remove("hidden");

    const countsMap = {};
    let totalAppearances = 0;
    let cofrontCount = 0;

    state.log.forEach(function (entry) {
      const tied =
        Array.isArray(entry.tiedTopAlters) && entry.tiedTopAlters.length > 0
          ? entry.tiedTopAlters
          : entry.top5 && entry.top5[0]
          ? [entry.top5[0]]
          : [];

      if (tied.length > 1) cofrontCount++;

      // Tie Rule: increment every alter in the tie
      tied.forEach(function (t) {
        const key = t.id || t.name.toLowerCase();
        if (!countsMap[key]) {
          countsMap[key] = {
            id: t.id,
            name: t.name,
            count: 0,
            accentColor: getAlterAccentById(t.id) || t.accentColor || "#9096a2"
          };
        }
        countsMap[key].count++;
        totalAppearances++;
      });
    });

    const sortedStats = Object.keys(countsMap)
      .map(function (k) {
        return countsMap[k];
      })
      .sort(function (a, b) {
        if (b.count !== a.count) return b.count - a.count;
        return a.name.localeCompare(b.name);
      });

    dom.statTotalCheckins.textContent = String(totalCheckins);
    dom.statUniqueAlters.textContent = String(sortedStats.length);
    dom.statCofrontCount.textContent = String(cofrontCount);

    const maxCount = sortedStats.length > 0 ? sortedStats[0].count : 1;
    dom.statsBars.innerHTML = "";

    sortedStats.forEach(function (item) {
      const sharePct =
        totalAppearances > 0 ? Math.round((item.count / totalAppearances) * 100) : 0;
      const barWidth = Math.max(4, Math.round((item.count / maxCount) * 100));

      const row = document.createElement("div");
      row.className = "stat-row";
      row.innerHTML =
        '<div class="stat-row-header">' +
          '<span class="stat-row-name">' +
            '<span class="stat-row-dot" style="background:' + escapeHtml(item.accentColor) + '"></span>' +
            "<span>" + escapeHtml(item.name) + "</span>" +
          "</span>" +
          '<span class="stat-row-meta">' + item.count + " · " + sharePct + "%</span>" +
        "</div>" +
        '<div class="stat-bar-track">' +
          '<div class="stat-bar-fill" style="width:' + barWidth + "%;background:" + escapeHtml(item.accentColor) + '"></div>' +
        "</div>";

      dom.statsBars.appendChild(row);
    });
  }

  // -------------------------------------------------------------------------
  // 9. ALTER MANAGER (CRUD, LIVE PREVIEW, JSON EXPORT / IMPORT, RESET)
  // -------------------------------------------------------------------------
  function renderAltersView() {
    const query = (dom.altersSearch.value || "").trim().toLowerCase();
    const total = state.alters.length;
    dom.altersCount.textContent = total === 1 ? "1 profile" : total + " profiles";

    const filtered = state.alters.filter(function (a) {
      return !query || a.name.toLowerCase().indexOf(query) !== -1;
    });

    dom.altersList.innerHTML = "";

    if (filtered.length === 0) {
      dom.altersList.innerHTML =
        '<div class="empty-state"><p class="empty-title">No matching alters</p></div>';
      return;
    }

    filtered.forEach(function (alter) {
      const item = document.createElement("div");
      item.className = "alter-list-item";

      const ageText = Array.isArray(alter.traits.age)
        ? alter.traits.age[0] === alter.traits.age[1]
          ? "Age " + alter.traits.age[0]
          : "Age " + alter.traits.age[0] + "–" + alter.traits.age[1]
        : "Age: any";

      const genderText = Array.isArray(alter.traits.gender)
        ? "Gender " +
          (alter.traits.gender[0] === alter.traits.gender[1]
            ? alter.traits.gender[0]
            : alter.traits.gender[0] + "–" + alter.traits.gender[1])
        : "Gender: any";

      const barColor =
        alter.theme && alter.theme.customOverride
          ? alter.theme.accent
          : alter.accentColor || "#9096a2";

      item.innerHTML =
        '<span class="alter-swatch-bar" style="background:' + escapeHtml(barColor) + '"></span>' +
        '<div class="alter-list-info">' +
          '<div class="alter-list-name">' + escapeHtml(alter.name) + "</div>" +
          '<div class="alter-list-meta">' + escapeHtml(ageText + " · " + genderText) + "</div>" +
        "</div>" +
        '<div class="alter-list-actions">' +
          '<button type="button" class="btn btn-secondary btn-xs" data-action="edit">Edit</button>' +
          '<button type="button" class="btn btn-ghost btn-xs" data-action="delete" aria-label="Delete ' + escapeHtml(alter.name) + '">Delete</button>' +
        "</div>";

      item.querySelector('[data-action="edit"]').addEventListener("click", function () {
        openAlterModal(alter);
      });

      item.querySelector('[data-action="delete"]').addEventListener("click", function () {
        openConfirmDialog(
          "Delete " + alter.name + "?",
          "This removes " + alter.name + " from future quizzes. Past saved log snapshots remain intact.",
          function () {
            state.alters = state.alters.filter(function (a) {
              return a.id !== alter.id;
            });
            saveAlters(state.alters);
            renderAltersView();
            showToast(alter.name + " deleted.");
          }
        );
      });

      dom.altersList.appendChild(item);
    });
  }

  function populateAlterEditorStaticControls() {
    // Font presets dropdown
    dom.fieldFontPreset.innerHTML = "";
    DATA.FONT_PRESETS.forEach(function (preset) {
      const opt = document.createElement("option");
      opt.value = preset.id;
      opt.textContent = preset.label;
      dom.fieldFontPreset.appendChild(opt);
    });

    // Trait min/max rows
    dom.formTraitsContainer.innerHTML = "";
    TRAIT_EDITOR_META.forEach(function (meta) {
      const row = document.createElement("div");
      row.className = "trait-editor-row";
      row.dataset.traitId = meta.id;

      const isAge = meta.id === "age";
      const inputHtml = isAge
        ? '<input type="number" class="input-control trait-min" min="0" max="100" value="18" aria-label="' + meta.label + ' min" />' +
          '<span class="trait-range-sep">to</span>' +
          '<input type="number" class="input-control trait-max" min="0" max="100" value="25" aria-label="' + meta.label + ' max" />'
        : buildScaleSelectHtml("trait-min", meta.label + " min") +
          '<span class="trait-range-sep">to</span>' +
          buildScaleSelectHtml("trait-max", meta.label + " max");

      row.innerHTML =
        '<div class="trait-editor-head">' +
          "<span>" + escapeHtml(meta.label) + "</span>" +
          '<label class="toggle-chip">' +
            '<input type="checkbox" class="trait-any" />' +
            "<span>Any</span>" +
          "</label>" +
        "</div>" +
        '<div class="trait-editor-inputs">' + inputHtml + "</div>";

      const anyCheckbox = row.querySelector(".trait-any");
      const inputsWrap = row.querySelector(".trait-editor-inputs");
      const minEl = row.querySelector(".trait-min");
      const maxEl = row.querySelector(".trait-max");

      anyCheckbox.addEventListener("change", function () {
        inputsWrap.classList.toggle("is-disabled", anyCheckbox.checked);
      });

      minEl.addEventListener("change", function () {
        const lo = clamp(Number(minEl.value), meta.min, meta.max);
        let hi = clamp(Number(maxEl.value), meta.min, meta.max);
        if (lo > hi) hi = lo;
        minEl.value = String(lo);
        maxEl.value = String(hi);
      });

      maxEl.addEventListener("change", function () {
        let lo = clamp(Number(minEl.value), meta.min, meta.max);
        const hi = clamp(Number(maxEl.value), meta.min, meta.max);
        if (hi < lo) lo = hi;
        minEl.value = String(lo);
        maxEl.value = String(hi);
      });

      dom.formTraitsContainer.appendChild(row);
    });

    // Q10 Wants checkboxes
    dom.formWantsChips.innerHTML = "";
    DATA.WANT_OPTIONS.forEach(function (opt) {
      dom.formWantsChips.appendChild(buildFormToggleChip("wants", opt));
    });

    // Q11 Colors checkboxes
    dom.formColorsChips.innerHTML = "";
    DATA.COLOR_OPTIONS.forEach(function (opt) {
      dom.formColorsChips.appendChild(buildFormToggleChip("colors", opt));
    });
  }

  function buildScaleSelectHtml(className, ariaLabel) {
    let html = '<select class="input-control ' + className + '" aria-label="' + escapeHtml(ariaLabel) + '">';
    for (let i = 1; i <= 5; i++) {
      html += '<option value="' + i + '">' + i + "</option>";
    }
    html += "</select>";
    return html;
  }

  function buildFormToggleChip(groupName, value) {
    const label = document.createElement("label");
    label.className = "form-chip";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = groupName;
    input.value = value;

    input.addEventListener("change", function () {
      label.classList.toggle("is-checked", input.checked);
    });

    label.appendChild(input);

    if (groupName === "colors" && DATA.COLOR_SWATCHES[value]) {
      const dot = document.createElement("span");
      dot.className = "chip-dot";
      dot.style.backgroundColor = DATA.COLOR_SWATCHES[value];
      label.appendChild(dot);
    }

    const textSpan = document.createElement("span");
    textSpan.textContent = value;
    label.appendChild(textSpan);
    return label;
  }

  function openAlterModal(alter) {
    const isEdit = Boolean(alter);
    state.editingAlterId = isEdit ? alter.id : null;

    dom.alterModalTitle.textContent = isEdit ? "Edit " + alter.name : "Add Alter";
    dom.fieldAlterId.value = isEdit ? alter.id : "";
    dom.fieldName.value = isEdit ? alter.name : "";

    // Populate traits
    TRAIT_EDITOR_META.forEach(function (meta) {
      const row = dom.formTraitsContainer.querySelector('[data-trait-id="' + meta.id + '"]');
      const anyCheckbox = row.querySelector(".trait-any");
      const inputsWrap = row.querySelector(".trait-editor-inputs");
      const minEl = row.querySelector(".trait-min");
      const maxEl = row.querySelector(".trait-max");

      const val = isEdit ? alter.traits[meta.id] : null;
      if (Array.isArray(val)) {
        anyCheckbox.checked = false;
        inputsWrap.classList.remove("is-disabled");
        minEl.value = String(val[0]);
        maxEl.value = String(val[1]);
      } else {
        anyCheckbox.checked = true;
        inputsWrap.classList.add("is-disabled");
        minEl.value = meta.id === "age" ? "18" : "2";
        maxEl.value = meta.id === "age" ? "30" : "4";
      }
    });

    // Populate Wants (Q10)
    const wantsAny = isEdit ? alter.wants === null : false;
    dom.fieldWantsAny.checked = wantsAny;
    dom.formWantsChips.classList.toggle("is-disabled", wantsAny);
    Array.from(dom.formWantsChips.querySelectorAll("input")).forEach(function (input) {
      const checked = isEdit && Array.isArray(alter.wants) && alter.wants.indexOf(input.value) !== -1;
      input.checked = checked;
      input.parentElement.classList.toggle("is-checked", checked);
    });

    // Populate Colors (Q11)
    const colorsAny = isEdit ? alter.colors === null : false;
    dom.fieldColorsAny.checked = colorsAny;
    dom.formColorsChips.classList.toggle("is-disabled", colorsAny);
    Array.from(dom.formColorsChips.querySelectorAll("input")).forEach(function (input) {
      const checked = isEdit && Array.isArray(alter.colors) && alter.colors.indexOf(input.value) !== -1;
      input.checked = checked;
      input.parentElement.classList.toggle("is-checked", checked);
    });

    // Populate Aesthetic Controls
    const theme = isEdit && alter.theme ? alter.theme : {
      bgPrimary: "#1b2029",
      bgSecondary: "#28303d",
      accent: "#9bb0cc",
      textColor: "#eef2f7",
      fontPreset: "inter",
      corners: "rounded",
      textCase: "normal",
      vibe: "gradient",
      customOverride: true
    };

    const hasBespoke = isEdit && Boolean(alter.themeClass);
    dom.bespokeToggleWrap.classList.toggle("hidden", !hasBespoke);
    dom.fieldCustomOverride.checked = hasBespoke ? Boolean(theme.customOverride) : true;
    dom.aestheticControls.classList.toggle("is-disabled", hasBespoke && !dom.fieldCustomOverride.checked);

    dom.fieldBgPrimary.value = toHexColor(theme.bgPrimary, "#1b2029");
    dom.fieldBgSecondary.value = toHexColor(theme.bgSecondary, "#28303d");
    dom.fieldAccent.value = toHexColor(theme.accent, "#9bb0cc");
    dom.fieldTextColor.value = toHexColor(theme.textColor, "#eef2f7");
    dom.fieldFontPreset.value = theme.fontPreset || "inter";
    dom.fieldCorners.value = theme.corners || "rounded";
    dom.fieldTextCase.value = theme.textCase || "normal";
    dom.fieldVibe.value = theme.vibe || "gradient";

    updateAestheticPreview();
    dom.alterModal.classList.remove("hidden");
  }

  function closeAlterModal() {
    dom.alterModal.classList.add("hidden");
    state.editingAlterId = null;
  }

  function readThemeFromForm(existingThemeClass) {
    const hasBespoke = Boolean(existingThemeClass);
    return {
      bgPrimary: dom.fieldBgPrimary.value,
      bgSecondary: dom.fieldBgSecondary.value,
      accent: dom.fieldAccent.value,
      textColor: dom.fieldTextColor.value,
      fontPreset: dom.fieldFontPreset.value,
      corners: dom.fieldCorners.value,
      textCase: dom.fieldTextCase.value,
      vibe: dom.fieldVibe.value,
      customOverride: hasBespoke ? dom.fieldCustomOverride.checked : true
    };
  }

  function updateAestheticPreview() {
    const existing = state.editingAlterId
      ? state.alters.find(function (a) {
          return a.id === state.editingAlterId;
        })
      : null;

    const themeClass = existing ? existing.themeClass : null;
    const theme = readThemeFromForm(themeClass);
    const previewItem = {
      name: (dom.fieldName.value || "").trim() || "Preview",
      themeClass: themeClass,
      theme: theme,
      pct: 94,
      reasons: ["Felt age (20–26)", "Talkativeness: Quiet (2/5)"]
    };

    dom.aestheticPreview.innerHTML = "";
    dom.aestheticPreview.appendChild(buildResultCardElement(previewItem, 1));
  }

  function handleSaveAlter(e) {
    e.preventDefault();

    const name = dom.fieldName.value.trim();
    if (!name) {
      showToast("Please enter a name.");
      dom.fieldName.focus();
      return;
    }

    const existing = state.editingAlterId
      ? state.alters.find(function (a) {
          return a.id === state.editingAlterId;
        })
      : null;

    // Collect traits
    const traits = {};
    TRAIT_EDITOR_META.forEach(function (meta) {
      const row = dom.formTraitsContainer.querySelector('[data-trait-id="' + meta.id + '"]');
      const isAny = row.querySelector(".trait-any").checked;
      if (isAny) {
        traits[meta.id] = null;
      } else {
        const lo = clamp(Number(row.querySelector(".trait-min").value), meta.min, meta.max);
        const hi = clamp(Number(row.querySelector(".trait-max").value), meta.min, meta.max);
        traits[meta.id] = [Math.min(lo, hi), Math.max(lo, hi)];
      }
    });

    // Collect Wants
    const wants = dom.fieldWantsAny.checked
      ? null
      : Array.from(dom.formWantsChips.querySelectorAll("input:checked")).map(function (i) {
          return i.value;
        });

    // Collect Colors
    const colors = dom.fieldColorsAny.checked
      ? null
      : Array.from(dom.formColorsChips.querySelectorAll("input:checked")).map(function (i) {
          return i.value;
        });

    const themeClass = existing ? existing.themeClass : null;
    const theme = readThemeFromForm(themeClass);
    const accentColor =
      themeClass && !theme.customOverride
        ? existing.accentColor || theme.accent
        : theme.accent;

    const updatedAlter = normalizeAlter({
      id: existing ? existing.id : generateId("alter"),
      name: name,
      themeClass: themeClass,
      accentColor: accentColor,
      traits: traits,
      wants: wants,
      colors: colors,
      theme: theme
    });

    if (existing) {
      state.alters = state.alters.map(function (a) {
        return a.id === existing.id ? updatedAlter : a;
      });
      showToast(name + " updated.");
    } else {
      state.alters.push(updatedAlter);
      showToast(name + " added.");
    }

    saveAlters(state.alters);
    closeAlterModal();
    renderAltersView();
  }

  function handleExportJson() {
    const payload = JSON.stringify(state.alters, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = "alters-backup-" + stamp + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Exported " + state.alters.length + " alters.");
  }

  function handleImportJsonFile(e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = ""; // Allow re-selecting the same file later
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed)
          ? parsed
          : parsed && Array.isArray(parsed.alters)
          ? parsed.alters
          : null;

        if (!list || list.length === 0) {
          showToast("Invalid JSON — expected an array of alters.");
          return;
        }

        const normalized = list.map(normalizeAlter);
        openConfirmDialog(
          "Import " + normalized.length + " alters?",
          "This will replace your current alter roster with the imported file.",
          function () {
            state.alters = normalized;
            saveAlters(state.alters);
            renderAltersView();
            showToast("Imported " + normalized.length + " alters.");
          }
        );
      } catch (err) {
        console.error(err);
        showToast("Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
  }

  function handleResetDefaults() {
    openConfirmDialog(
      "Reset alters to defaults?",
      "This restores the original 21 alters from alters.js and discards custom edits. Your check-in log will not be affected.",
      function () {
        state.alters = deepClone(DATA.DEFAULT_ALTERS).map(normalizeAlter);
        saveAlters(state.alters);
        renderAltersView();
        showToast("Alters reset to defaults.");
      }
    );
  }

  // -------------------------------------------------------------------------
  // 10. NAVIGATION, DIALOGS, HELPERS & INITIALIZATION
  // -------------------------------------------------------------------------
  function switchTab(tabName) {
    state.activeTab = tabName;

    dom.tabButtons.forEach(function (btn) {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isActive);
      if (isActive) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    Object.keys(dom.views).forEach(function (key) {
      dom.views[key].classList.toggle("active", key === tabName);
    });

    if (tabName === "quiz") {
      // If we were inspecting a saved log entry, return to the active quiz state
      if (state.quiz.viewingLogEntryId) {
        state.quiz.viewingLogEntryId = null;
        if (!state.quiz.viewingResults) {
          dom.quizResults.classList.add("hidden");
          dom.quizStage.classList.remove("hidden");
        } else {
          startFreshQuiz();
        }
      }
    } else if (tabName === "log") {
      renderLogView();
    } else if (tabName === "stats") {
      renderStatsView();
    } else if (tabName === "alters") {
      renderAltersView();
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openConfirmDialog(title, message, onConfirm) {
    dom.confirmTitle.textContent = title;
    dom.confirmMessage.textContent = message;
    state.confirmCallback = onConfirm;
    dom.confirmModal.classList.remove("hidden");
  }

  function closeConfirmDialog() {
    dom.confirmModal.classList.add("hidden");
    state.confirmCallback = null;
  }

  function showToast(message) {
    if (state.toastTimer) clearTimeout(state.toastTimer);
    dom.toast.textContent = message;
    dom.toast.classList.remove("hidden");
    // Trigger reflow for smooth transition
    void dom.toast.offsetWidth;
    dom.toast.classList.add("show");

    state.toastTimer = setTimeout(function () {
      dom.toast.classList.remove("show");
      setTimeout(function () {
        dom.toast.classList.add("hidden");
      }, 240);
    }, 2400);
  }

  function getAlterAccentById(id) {
    const found = state.alters.find(function (a) {
      return a.id === id;
    });
    if (!found) return "#9096a2";
    if (found.theme && found.theme.customOverride) {
      return found.theme.accent || "#9096a2";
    }
    return found.accentColor || "#9096a2";
  }

  function formatDateTime(isoString) {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;
    return date.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  }

  function clamp(num, min, max) {
    if (isNaN(num)) return min;
    return Math.min(max, Math.max(min, num));
  }

  function generateId(prefix) {
    return prefix + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
  }

  function toHexColor(value, fallback) {
    if (typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value)) {
      return value;
    }
    return fallback;
  }

  function escapeHtml(str) {
    const map = {
      "&": "\x26amp;",
      "<": "\x26lt;",
      ">": "\x26gt;",
      '"': "\x26quot;",
      "'": "\x26#39;"
    };
    return String(str).replace(/[&<>"']/g, function (ch) {
      return map[ch];
    });
  }

  // -------------------------------------------------------------------------
  // EVENT LISTENERS & BOOTSTRAP
  // -------------------------------------------------------------------------
  function bindEvents() {
    // Bottom Navigation Tabs
    dom.tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.dataset.tab);
      });
    });

    // Quiz Controls
    dom.btnQuizNext.addEventListener("click", handleQuizNext);
    dom.btnQuizSkip.addEventListener("click", handleQuizSkip);
    dom.btnQuizBack.addEventListener("click", handleQuizBack);
    dom.btnQuizRestart.addEventListener("click", function () {
      if (state.quiz.index === 0 && !hasAnyAnswer(state.quiz.answers)) {
        startFreshQuiz();
        return;
      }
      openConfirmDialog(
        "Start quiz over?",
        "Your current in-progress answers will be cleared.",
        function () {
          startFreshQuiz();
        }
      );
    });

    // Results Controls
    dom.btnRetakeQuiz.addEventListener("click", startFreshQuiz);
    dom.btnBackToLog.addEventListener("click", function () {
      state.quiz.viewingLogEntryId = null;
      switchTab("log");
    });

    // Alters Manager Controls
    dom.altersSearch.addEventListener("input", renderAltersView);
    dom.btnAddAlter.addEventListener("click", function () {
      openAlterModal(null);
    });
    dom.btnExportJson.addEventListener("click", handleExportJson);
    dom.btnImportJson.addEventListener("click", function () {
      dom.importJsonInput.click();
    });
    dom.importJsonInput.addEventListener("change", handleImportJsonFile);
    dom.btnResetDefaults.addEventListener("click", handleResetDefaults);

    // Alter Modal Form Events
    dom.btnCloseModal.addEventListener("click", closeAlterModal);
    dom.btnCancelAlter.addEventListener("click", closeAlterModal);
    dom.alterModal.addEventListener("click", function (e) {
      if (e.target === dom.alterModal) closeAlterModal();
    });
    dom.alterForm.addEventListener("submit", handleSaveAlter);

    dom.fieldWantsAny.addEventListener("change", function () {
      dom.formWantsChips.classList.toggle("is-disabled", dom.fieldWantsAny.checked);
    });
    dom.fieldColorsAny.addEventListener("change", function () {
      dom.formColorsChips.classList.toggle("is-disabled", dom.fieldColorsAny.checked);
    });
    dom.fieldCustomOverride.addEventListener("change", function () {
      dom.aestheticControls.classList.toggle("is-disabled", !dom.fieldCustomOverride.checked);
      updateAestheticPreview();
    });

    // Live Aesthetic Preview updates
    [
      dom.fieldName,
      dom.fieldBgPrimary,
      dom.fieldBgSecondary,
      dom.fieldAccent,
      dom.fieldTextColor,
      dom.fieldFontPreset,
      dom.fieldCorners,
      dom.fieldTextCase,
      dom.fieldVibe
    ].forEach(function (el) {
      el.addEventListener("input", updateAestheticPreview);
      el.addEventListener("change", updateAestheticPreview);
    });

    // Confirm Modal Events
    dom.btnConfirmCancel.addEventListener("click", closeConfirmDialog);
    dom.confirmModal.addEventListener("click", function (e) {
      if (e.target === dom.confirmModal) closeConfirmDialog();
    });
    dom.btnConfirmOk.addEventListener("click", function () {
      const cb = state.confirmCallback;
      closeConfirmDialog();
      if (typeof cb === "function") cb();
    });

    // Escape key closes open modals
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (!dom.confirmModal.classList.contains("hidden")) {
        closeConfirmDialog();
      } else if (!dom.alterModal.classList.contains("hidden")) {
        closeAlterModal();
      }
    });
  }

  function init() {
    state.alters = loadAlters();
    state.log = loadLog();
    populateAlterEditorStaticControls();
    bindEvents();
    startFreshQuiz();
  }

  init();
})();
