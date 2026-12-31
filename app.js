/**
 * app.js
 * ---------------------------------------------------------------------------
 * Vanilla JS controller for the Check-In web application:
 *  - 12-question mobile-first quiz flow (including Energy) with custom
 *    0–100 dual-handle age range slider
 *  - Deterministic weighted scoring engine with Dynamic Rarity Weighting
 *  - Manual confirmation Results view (multi-select Top 5, full-roster picker,
 *    discard option, and Save to Log)
 *  - Cards Gallery tab for direct manual fronting logs (no quiz required)
 *  - Backwards-compatible Log & Stats tabs (counting confirmed & manual logs)
 *  - Full Alter Manager CRUD, quick color palettes, 26 fonts, 20 vibes,
 *    93 subtle background watermark SVG icons, live preview, JSON export/import
 */

(function () {
  "use strict";

  const DATA = window.CHECKIN_DATA;
  if (!DATA) {
    console.error("CHECKIN_DATA missing. Ensure alters.js is loaded before app.js.");
    return;
  }

  // -------------------------------------------------------------------------
  // 1. CONSTANTS & QUESTION DEFINITIONS (12 QUESTIONS)
  // -------------------------------------------------------------------------
  const STORAGE_KEYS = {
    ALTERS: "checkin_alters_v1",
    LOG: "checkin_log_v1",
    ICON_MIGRATION_V1: "checkin_icon_defaults_migrated_v1"
  };

  const COFRONT_THRESHOLD = 5; // Percentage points within #1 to flag co-front / blurry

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
      id: "energy",
      type: "scale",
      label: "Energy",
      shortLabel: "Energy",
      weight: 1.0,
      minLabel: "Sluggish",
      midLabel: "",
      maxLabel: "Energetic",
      valueLabels: {
        1: "Sluggish",
        2: "Low energy",
        3: "Moderate",
        4: "High energy",
        5: "Energetic"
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
    { id: "energy", label: "Energy (1–5)", min: 1, max: 5 },
    { id: "groundedness", label: "Body groundedness (1–5)", min: 1, max: 5 },
    { id: "bodyGender", label: "Body gender presentation (1–5)", min: 1, max: 5 }
  ];

  // Lookup map of default alters for safe migration of missing new traits
  const DEFAULT_ALTER_MAP = {};
  (DATA.DEFAULT_ALTERS || []).forEach(function (a) {
    DEFAULT_ALTER_MAP[a.id] = a;
  });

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
      ageDraft: [18, 25],
      viewingResults: false,
      viewingLogEntryId: null,
      pendingRun: null,
      selectedIds: new Set(),
      manualPickerOpen: false,
      isSaved: false
    },
    cards: {
      selectedIds: new Set(),
      isLogging: false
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
      energy: null,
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
          let needsMigrationSave = false;
          const needsIconMigration = !localStorage.getItem(STORAGE_KEYS.ICON_MIGRATION_V1);

          const normalized = parsed.map(function (a) {
            if (!a.traits || !Object.prototype.hasOwnProperty.call(a.traits, "energy")) {
              needsMigrationSave = true;
            }
            const norm = normalizeAlter(a);
            if (needsIconMigration) {
              const defaultMatch = norm.id ? DEFAULT_ALTER_MAP[norm.id] : null;
              const defaultIcon =
                defaultMatch && defaultMatch.theme ? defaultMatch.theme.icon : "none";
              if (
                defaultIcon &&
                defaultIcon !== "none" &&
                (!norm.theme.icon || norm.theme.icon === "none")
              ) {
                norm.theme.icon = defaultIcon;
                needsMigrationSave = true;
              }
            }
            return norm;
          });

          if (needsMigrationSave) {
            saveAlters(normalized);
          }
          if (needsIconMigration) {
            try {
              localStorage.setItem(STORAGE_KEYS.ICON_MIGRATION_V1, "1");
            } catch (e) {
              // Ignore storage flag failure
            }
          }
          return normalized;
        }
      }
    } catch (err) {
      console.warn("Could not read alters from localStorage; falling back to defaults.", err);
    }
    const defaults = deepClone(DATA.DEFAULT_ALTERS).map(normalizeAlter);
    saveAlters(defaults);
    try {
      localStorage.setItem(STORAGE_KEYS.ICON_MIGRATION_V1, "1");
    } catch (e) {
      // Ignore storage flag failure
    }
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
        icon: "none",
        customOverride: !alter.themeClass
      },
      alter.theme || {}
    );

    const safeTraits = {};
    const defaultMatch = alter.id ? DEFAULT_ALTER_MAP[alter.id] : null;

    TRAIT_EDITOR_META.forEach(function (meta) {
      const hasProp =
        alter.traits && Object.prototype.hasOwnProperty.call(alter.traits, meta.id);

      let val;
      if (hasProp) {
        val = alter.traits[meta.id];
      } else if (
        meta.id === "energy" &&
        defaultMatch &&
        defaultMatch.traits &&
        Object.prototype.hasOwnProperty.call(defaultMatch.traits, "energy")
      ) {
        // Populate newly introduced default Energy scores for default alters;
        // custom or unknown alters safely fallback to null ("any")
        val = defaultMatch.traits.energy;
      } else {
        val = null;
      }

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
      cards: document.getElementById("view-cards"),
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
    resultsInstruction: document.getElementById("results-instruction"),
    resultsCards: document.getElementById("results-cards"),
    resultsManualSection: document.getElementById("results-manual-section"),
    btnToggleManualPick: document.getElementById("btn-toggle-manual-pick"),
    btnDiscardRun: document.getElementById("btn-discard-run"),
    resultsManualPicker: document.getElementById("results-manual-picker"),
    resultsManualChips: document.getElementById("results-manual-chips"),
    resultsFooterActions: document.getElementById("results-footer-actions"),
    btnSaveLog: document.getElementById("btn-save-log"),
    btnRetakeQuiz: document.getElementById("btn-retake-quiz"),

    // Cards Gallery
    cardsSearch: document.getElementById("cards-search"),
    cardsGallery: document.getElementById("cards-gallery"),
    cardsStickyBar: document.getElementById("cards-sticky-bar"),
    cardsSelectedNames: document.getElementById("cards-selected-names"),
    btnCardsClear: document.getElementById("btn-cards-clear"),
    btnCardsLog: document.getElementById("btn-cards-log"),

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
    palettePresetsGrid: document.getElementById("palette-presets-grid"),
    fieldVibe: document.getElementById("field-vibe"),
    fieldIcon: document.getElementById("field-icon"),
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
  function getRarityMultiplier(explicitMatches, rosterCount, scaleFactor) {
    const factor = typeof scaleFactor === "number" ? scaleFactor : 1.5;
    if (!explicitMatches || rosterCount <= 0) return 1.0;
    const prevalence = explicitMatches / rosterCount;
    return 1 + Math.pow(1 - prevalence, 2) * factor;
  }

  function scoreAlters(answers, alters) {
    const N = alters.length;
    if (N === 0) return [];

    const accumulators = alters.map(function (alter) {
      return {
        alter: alter,
        weightedScoreSum: 0,
        totalWeightSum: 0,
        explicitReasons: [],
        wildcardReasons: []
      };
    });

    // --- 4A. Evaluate 1–5 Scale Questions (including Energy) ---
    const scaleQuestions = QUESTIONS.filter(function (q) {
      return q.type === "scale";
    });

    scaleQuestions.forEach(function (q) {
      const u = answers[q.id];
      if (u === null || u === undefined) return; // Skipped -> omit completely

      let explicitMatches = 0;
      for (let i = 0; i < N; i++) {
        const range = alters[i].traits ? alters[i].traits[q.id] : null;
        if (Array.isArray(range) && u >= range[0] && u <= range[1]) {
          explicitMatches++;
        }
      }

      const rarityMult = getRarityMultiplier(explicitMatches, N, 1.5);
      const explicitEffWeight = q.weight * rarityMult;
      const valueDesc = q.valueLabels && q.valueLabels[u] ? q.valueLabels[u] : String(u);

      for (let i = 0; i < N; i++) {
        const acc = accumulators[i];
        const range = acc.alter.traits ? acc.alter.traits[q.id] : null;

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
        const aRange = alters[i].traits ? alters[i].traits.age : null;
        if (Array.isArray(aRange) && uMin <= aRange[1] && aRange[0] <= uMax) {
          explicitMatches++;
        }
      }

      const ageRarity = getRarityMultiplier(explicitMatches, N, 0.6);
      const explicitEffWeight = 3.0 * spanFactor * ageRarity;
      const userAgeText = uMin === uMax ? String(uMin) : uMin + "–" + uMax;

      for (let i = 0; i < N; i++) {
        const acc = accumulators[i];
        const aRange = acc.alter.traits ? acc.alter.traits.age : null;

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

    // --- 4C. Evaluate Multi-Select Questions (Q11 Wants & Q12 Colors) ---
    [
      { id: "wants", prefix: "Wants", baseWeight: 1.2 },
      { id: "colors", prefix: "Color", baseWeight: 1.2 }
    ].forEach(function (cfg) {
      const selected = Array.isArray(answers[cfg.id]) ? answers[cfg.id] : [];
      const k = selected.length;
      if (k === 0) return;

      const baseEffWeight = cfg.baseWeight / (1 + 0.35 * (k - 1));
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
    state.quiz.pendingRun = null;
    state.quiz.selectedIds = new Set();
    state.quiz.manualPickerOpen = false;
    state.quiz.isSaved = false;

    dom.quizResults.classList.add("hidden");
    dom.quizStage.classList.remove("hidden");
    renderCurrentQuestion("none");
  }

  function renderCurrentQuestion(direction) {
    const q = QUESTIONS[state.quiz.index];
    const total = QUESTIONS.length;
    const stepNum = state.quiz.index + 1;

    dom.quizCounter.textContent = stepNum + " / " + total;
    dom.quizProgressTrack.setAttribute("aria-valuemax", String(total));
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
      void slide.offsetWidth;
      slide.classList.remove("enter-from-right", "enter-from-left");
      slide.classList.add("is-visible");
    }

    updateQuizNextButtonState();
  }

  function updateQuizNextButtonState() {
    const q = QUESTIONS[state.quiz.index];
    if (q.type === "age") {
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

    let activeThumb = null;
    let activePointerId = null;

    function startDrag(which, e) {
      e.preventDefault();
      activePointerId = e.pointerId;
      trackArea.setPointerCapture(e.pointerId);

      if (minVal === maxVal) {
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
      "energy",
      "groundedness",
      "bodyGender"
    ];
    return scaleIds.some(function (id) {
      return answers[id] !== null && answers[id] !== undefined;
    });
  }

  /**
   * Completing the quiz calculates results and enters the manual confirmation
   * screen WITHOUT saving to localStorage until the user confirms & clicks Save.
   */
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

    state.quiz.pendingRun = {
      timestamp: new Date().toISOString(),
      answers: deepClone(state.quiz.answers),
      allScored: allScored,
      top5: top5,
      tiedTopAlters: tiedTopAlters
    };
    state.quiz.selectedIds = new Set();
    state.quiz.manualPickerOpen = false;
    state.quiz.isSaved = false;
    state.quiz.viewingResults = true;
    state.quiz.viewingLogEntryId = null;

    renderPendingResultsView();
  }

  // -------------------------------------------------------------------------
  // 6. RESULTS RENDERER (MANUAL CONFIRMATION & SAVED LOG VIEWER)
  // -------------------------------------------------------------------------
  function renderPendingResultsView() {
    const run = state.quiz.pendingRun;
    if (!run) return;

    dom.quizStage.classList.add("hidden");
    dom.quizResults.classList.remove("hidden");

    dom.btnBackToLog.classList.add("hidden");
    dom.resultsFooterActions.classList.remove("hidden");
    dom.btnSaveLog.classList.remove("hidden");

    dom.resultsTitle.textContent = "Check-In Results";
    dom.resultsTimestamp.textContent = formatDateTime(run.timestamp);

    // Co-Front / Blurry Banner
    const tied = Array.isArray(run.tiedTopAlters) ? run.tiedTopAlters : [];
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

    dom.resultsInstruction.classList.toggle("hidden", state.quiz.isSaved);
    dom.resultsManualSection.classList.toggle("hidden", state.quiz.isSaved);
    dom.resultsManualPicker.classList.toggle(
      "hidden",
      !state.quiz.manualPickerOpen || state.quiz.isSaved
    );

    // Top 5 Cards with interactive Confirm toggle buttons
    dom.resultsCards.innerHTML = "";
    run.top5.forEach(function (resultItem, index) {
      const isSelected = state.quiz.selectedIds.has(resultItem.id);
      const card = buildResultCardElement(resultItem, {
        rankLabel: "#" + (index + 1),
        showPct: true,
        selectable: !state.quiz.isSaved,
        selected: isSelected,
        lockedConfirmed: state.quiz.isSaved && isSelected,
        onToggle: function () {
          togglePendingAlterSelection(resultItem.id);
        }
      });
      dom.resultsCards.appendChild(card);
    });

    // If already saved and user confirmed alters outside Top 5, display them too
    if (state.quiz.isSaved) {
      const top5Ids = new Set(
        run.top5.map(function (item) {
          return item.id;
        })
      );
      run.allScored.forEach(function (item) {
        if (state.quiz.selectedIds.has(item.id) && !top5Ids.has(item.id)) {
          const extraCard = buildResultCardElement(item, {
            rankLabel: "Manual Pick",
            showPct: true,
            selectable: false,
            selected: true,
            lockedConfirmed: true
          });
          dom.resultsCards.insertBefore(extraCard, dom.resultsCards.firstChild);
        }
      });
    }

    renderManualRosterPicker(run);
    updateSaveLogButtonState();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderManualRosterPicker(run) {
    dom.resultsManualChips.innerHTML = "";
    const sortedAlpha = run.allScored.slice().sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });

    sortedAlpha.forEach(function (item) {
      const isSel = state.quiz.selectedIds.has(item.id);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "manual-picker-chip" + (isSel ? " selected" : "");
      chip.dataset.alterId = item.id;
      chip.setAttribute("aria-pressed", isSel ? "true" : "false");
      chip.innerHTML =
        '<span class="manual-chip-dot" style="background:' +
          escapeHtml(item.accentColor || "#9096a2") +
        '"></span>' +
        '<span class="manual-chip-name">' + escapeHtml(item.name) + "</span>" +
        '<span class="manual-chip-pct">' + item.pct + "%</span>";

      chip.addEventListener("click", function () {
        togglePendingAlterSelection(item.id);
      });

      dom.resultsManualChips.appendChild(chip);
    });
  }

  function togglePendingAlterSelection(alterId) {
    if (state.quiz.isSaved || !state.quiz.pendingRun) return;

    if (state.quiz.selectedIds.has(alterId)) {
      state.quiz.selectedIds.delete(alterId);
    } else {
      state.quiz.selectedIds.add(alterId);
    }

    // Sync Top 5 cards in place (smooth, no scroll jump)
    Array.from(dom.resultsCards.querySelectorAll(".result-card[data-alter-id]")).forEach(function (cardEl) {
      const id = cardEl.dataset.alterId;
      const isSel = state.quiz.selectedIds.has(id);
      cardEl.classList.toggle("is-selected", isSel);
      const btn = cardEl.querySelector(".card-select-btn");
      if (btn) {
        btn.classList.toggle("is-selected", isSel);
        btn.setAttribute("aria-pressed", isSel ? "true" : "false");
        btn.textContent = isSel ? "Confirmed \u2713" : "Select";
      }
    });

    // Sync manual picker chips in place
    Array.from(dom.resultsManualChips.querySelectorAll(".manual-picker-chip")).forEach(function (chipEl) {
      const isSel = state.quiz.selectedIds.has(chipEl.dataset.alterId);
      chipEl.classList.toggle("selected", isSel);
      chipEl.setAttribute("aria-pressed", isSel ? "true" : "false");
    });

    updateSaveLogButtonState();
  }

  function updateSaveLogButtonState() {
    if (state.quiz.isSaved) {
      dom.btnSaveLog.disabled = true;
      dom.btnSaveLog.classList.add("btn-saved-state");
      dom.btnSaveLog.textContent = "Saved to Log \u2713";
      return;
    }

    const count = state.quiz.selectedIds.size;
    dom.btnSaveLog.classList.remove("btn-saved-state");
    dom.btnSaveLog.disabled = count === 0;
    dom.btnSaveLog.textContent = count > 1 ? "Save to Log (" + count + ")" : "Save to Log";
  }

  function handleSaveConfirmedQuizRun() {
    if (state.quiz.isSaved || !state.quiz.pendingRun) return;
    if (state.quiz.selectedIds.size === 0) return;

    const run = state.quiz.pendingRun;
    const confirmedFull = run.allScored.filter(function (item) {
      return state.quiz.selectedIds.has(item.id);
    });

    if (confirmedFull.length === 0) return;

    const confirmedAlters = confirmedFull.map(function (item) {
      return {
        id: item.id,
        name: item.name,
        pct: item.pct,
        accentColor: item.accentColor
      };
    });

    const entry = {
      id: generateId("log"),
      timestamp: run.timestamp,
      manual: false,
      answers: deepClone(run.answers),
      confirmedAlters: confirmedAlters,
      confirmedSnapshots: deepClone(confirmedFull),
      tiedTopAlters: deepClone(run.tiedTopAlters),
      top5: deepClone(run.top5)
    };

    state.log.unshift(entry);
    saveLog(state.log);

    state.quiz.isSaved = true;
    state.quiz.manualPickerOpen = false;
    renderPendingResultsView();
    showToast("Saved to Log \u2713");
  }

  function handleDiscardQuizRun() {
    openConfirmDialog(
      "Discard check-in?",
      "This run won't be saved to your Log or Stats.",
      function () {
        startFreshQuiz();
        showToast("Check-in discarded.");
      }
    );
  }

  /**
   * Renders a previously saved Log entry (supports confirmed quiz logs,
   * manual Cards logs, and legacy pre-update logs seamlessly).
   */
  function renderSavedLogResultsView(entry) {
    dom.quizStage.classList.add("hidden");
    dom.quizResults.classList.remove("hidden");

    dom.btnBackToLog.classList.remove("hidden");
    dom.resultsFooterActions.classList.add("hidden");
    dom.resultsInstruction.classList.add("hidden");
    dom.resultsManualSection.classList.add("hidden");
    dom.resultsManualPicker.classList.add("hidden");

    const isManual = Boolean(entry.manual);
    dom.resultsTitle.textContent = isManual ? "Manual Log" : "Saved Check-In";
    dom.resultsTimestamp.textContent = formatDateTime(entry.timestamp);

    const loggedAlters = getEntryLoggedAlters(entry);
    const confirmedIdSet = new Set(
      loggedAlters.map(function (a) {
        return a.id;
      })
    );

    if (isManual) {
      dom.cofrontBanner.classList.add("hidden");
      dom.cofrontBanner.innerHTML = "";
      dom.resultsCards.innerHTML = "";

      const snapshots =
        Array.isArray(entry.cardSnapshots) && entry.cardSnapshots.length > 0
          ? entry.cardSnapshots
          : loggedAlters.map(function (a) {
              const live = state.alters.find(function (x) {
                return x.id === a.id;
              });
              return live
                ? buildGalleryCardSnapshot(live)
                : {
                    id: a.id,
                    name: a.name,
                    themeClass: null,
                    accentColor: a.accentColor || "#9096a2",
                    theme: { accent: a.accentColor || "#9096a2", customOverride: true },
                    reasons: ["Logged manually"]
                  };
            });

      snapshots.forEach(function (snap) {
        const card = buildResultCardElement(snap, {
          rankLabel: "Logged",
          showPct: false,
          selectable: false,
          selected: false,
          lockedConfirmed: false
        });
        dom.resultsCards.appendChild(card);
      });
    } else {
      const hasExplicitConfirmed =
        Array.isArray(entry.confirmedAlters) && entry.confirmedAlters.length > 0;

      if (hasExplicitConfirmed) {
        const names = entry.confirmedAlters
          .map(function (a) {
            return a.name + (typeof a.pct === "number" ? " (" + a.pct + "%)" : "");
          })
          .join(", ");
        dom.cofrontBanner.innerHTML =
          '<span class="cofront-label">' +
            (entry.confirmedAlters.length > 1 ? "Confirmed Co-Front" : "Confirmed") +
          "</span>" +
          '<span class="cofront-names">' + escapeHtml(names) + "</span>";
        dom.cofrontBanner.classList.remove("hidden");
      } else {
        // Legacy pre-update log fallback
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
      }

      dom.resultsCards.innerHTML = "";

      const top5List = Array.isArray(entry.top5) ? entry.top5 : [];
      const top5Ids = new Set(
        top5List.map(function (item) {
          return item.id;
        })
      );

      if (Array.isArray(entry.confirmedSnapshots)) {
        entry.confirmedSnapshots.forEach(function (snap) {
          if (!top5Ids.has(snap.id)) {
            const extraCard = buildResultCardElement(snap, {
              rankLabel: "Manual Pick",
              showPct: true,
              selectable: false,
              selected: true,
              lockedConfirmed: true
            });
            dom.resultsCards.appendChild(extraCard);
          }
        });
      }

      top5List.forEach(function (resultItem, index) {
        const wasConfirmed = hasExplicitConfirmed && confirmedIdSet.has(resultItem.id);
        const card = buildResultCardElement(resultItem, {
          rankLabel: "#" + (index + 1),
          showPct: true,
          selectable: false,
          selected: wasConfirmed,
          lockedConfirmed: wasConfirmed
        });
        dom.resultsCards.appendChild(card);
      });
    }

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

  /**
   * Shared stylized card builder used by Quiz Results, Saved Logs, Cards Gallery,
   * and Alter Editor Live Preview.
   */
  function buildResultCardElement(item, options) {
    const opts = Object.assign(
      {
        rankLabel: "",
        showPct: true,
        selectable: false,
        selected: false,
        lockedConfirmed: false,
        isGallery: false,
        selectText: "Select",
        selectedText: "Confirmed \u2713",
        onToggle: null
      },
      options || {}
    );

    const card = document.createElement("article");
    card.className = "result-card";
    if (item.id) card.dataset.alterId = item.id;
    if (opts.selected) card.classList.add("is-selected");
    if (opts.isGallery) card.classList.add("gallery-card");
    applyCardTheme(card, item);

    const reasonsList = Array.isArray(item.reasons) ? item.reasons : [];
    const reasonsHtml =
      reasonsList.length > 0
        ? reasonsList
            .map(function (r) {
              return '<span class="reason-tag">' + escapeHtml(r) + "</span>";
            })
            .join("")
        : opts.showPct
        ? '<span class="result-card-empty-reason">Broad / flexible trait match</span>'
        : "";

    let rightSlotHtml = "";
    if (opts.showPct) {
      rightSlotHtml =
        '<div class="result-card-score">' +
          '<span class="result-card-pct">' + item.pct + "%</span>" +
          '<span class="result-card-pct-label">match</span>' +
        "</div>";
    } else if (opts.selectable) {
      rightSlotHtml =
        '<div class="result-card-score">' +
          '<button type="button" class="card-select-btn' +
            (opts.selected ? " is-selected" : "") +
          '" aria-pressed="' + (opts.selected ? "true" : "false") + '">' +
            escapeHtml(opts.selected ? opts.selectedText : opts.selectText) +
          "</button>" +
        "</div>";
    }

    let actionFooterHtml = "";
    if (opts.showPct && opts.selectable) {
      actionFooterHtml =
        '<div class="card-action-row">' +
          '<button type="button" class="card-select-btn' +
            (opts.selected ? " is-selected" : "") +
          '" aria-pressed="' + (opts.selected ? "true" : "false") + '">' +
            escapeHtml(opts.selected ? opts.selectedText : opts.selectText) +
          "</button>" +
        "</div>";
    } else if (opts.lockedConfirmed) {
      actionFooterHtml =
        '<div class="card-action-row">' +
          '<span class="card-confirmed-pill">Confirmed \u2713</span>' +
        "</div>";
    }

    const rankHtml = opts.rankLabel
      ? '<span class="result-card-rank">' + escapeHtml(opts.rankLabel) + "</span>"
      : "";

    const bodyHtml = reasonsHtml
      ? '<div class="result-card-divider"></div><div class="result-card-reasons">' +
          reasonsHtml +
        "</div>"
      : "";

    const theme = item.theme || {};
    const iconObj = getCardIconById(theme.icon);
    const watermarkHtml = iconObj
      ? '<div class="card-watermark" aria-hidden="true">' +
          '<svg viewBox="0 0 64 64">' + iconObj.svg + "</svg>" +
        "</div>"
      : "";

    card.innerHTML =
      watermarkHtml +
      '<div class="result-card-inner">' +
        '<div class="result-card-top">' +
          '<div class="result-card-identity">' +
            rankHtml +
            '<h2 class="result-card-name">' + escapeHtml(item.name) + "</h2>" +
          "</div>" +
          rightSlotHtml +
        "</div>" +
        bodyHtml +
        actionFooterHtml +
      "</div>";

    if (opts.selectable && typeof opts.onToggle === "function") {
      const btn = card.querySelector(".card-select-btn");
      if (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          opts.onToggle();
        });
      }
      if (opts.isGallery) {
        card.addEventListener("click", function () {
          opts.onToggle();
        });
      }
    }

    return card;
  }

  // -------------------------------------------------------------------------
  // 7. CARDS GALLERY TAB & MANUAL FRONTING LOG
  // -------------------------------------------------------------------------
  function buildGalleryCardSnapshot(alter) {
    const details = [];

    if (Array.isArray(alter.traits && alter.traits.age)) {
      const a = alter.traits.age;
      details.push("Age " + (a[0] === a[1] ? a[0] : a[0] + "–" + a[1]));
    } else {
      details.push("Age: any");
    }

    if (Array.isArray(alter.traits && alter.traits.gender)) {
      const g = alter.traits.gender;
      details.push("Gender " + (g[0] === g[1] ? g[0] : g[0] + "–" + g[1]));
    }

    if (Array.isArray(alter.colors) && alter.colors.length > 0) {
      details.push(alter.colors.slice(0, 2).join(" · "));
    }

    return {
      id: alter.id,
      name: alter.name,
      themeClass: alter.themeClass,
      accentColor: alter.accentColor,
      theme: deepClone(alter.theme),
      reasons: details
    };
  }

  function renderCardsView() {
    const query = (dom.cardsSearch.value || "").trim().toLowerCase();
    const filtered = state.alters.filter(function (a) {
      return !query || a.name.toLowerCase().indexOf(query) !== -1;
    });

    dom.cardsGallery.innerHTML = "";

    if (filtered.length === 0) {
      dom.cardsGallery.innerHTML =
        '<div class="empty-state"><p class="empty-title">No matching alters</p></div>';
      updateCardsStickyBar();
      return;
    }

    filtered.forEach(function (alter) {
      const isSel = state.cards.selectedIds.has(alter.id);
      const snap = buildGalleryCardSnapshot(alter);

      const card = buildResultCardElement(snap, {
        rankLabel: "",
        showPct: false,
        selectable: true,
        selected: isSel,
        isGallery: true,
        selectText: "Select",
        selectedText: "Selected \u2713",
        onToggle: function () {
          toggleGalleryAlterSelection(alter.id);
        }
      });

      dom.cardsGallery.appendChild(card);
    });

    updateCardsStickyBar();
  }

  function toggleGalleryAlterSelection(alterId) {
    if (state.cards.isLogging) return;

    if (state.cards.selectedIds.has(alterId)) {
      state.cards.selectedIds.delete(alterId);
    } else {
      state.cards.selectedIds.add(alterId);
    }

    const cardEl = dom.cardsGallery.querySelector(
      '.gallery-card[data-alter-id="' + alterId + '"]'
    );
    if (cardEl) {
      const isSel = state.cards.selectedIds.has(alterId);
      cardEl.classList.toggle("is-selected", isSel);
      const btn = cardEl.querySelector(".card-select-btn");
      if (btn) {
        btn.classList.toggle("is-selected", isSel);
        btn.setAttribute("aria-pressed", isSel ? "true" : "false");
        btn.textContent = isSel ? "Selected \u2713" : "Select";
      }
    }

    updateCardsStickyBar();
  }

  function updateCardsStickyBar() {
    const selectedAlters = state.alters.filter(function (a) {
      return state.cards.selectedIds.has(a.id);
    });

    const showBar = state.activeTab === "cards" && selectedAlters.length > 0;
    dom.cardsStickyBar.classList.toggle("hidden", !showBar);
    dom.views.cards.classList.toggle("has-sticky-bar", showBar);

    if (selectedAlters.length > 0) {
      dom.cardsSelectedNames.textContent = selectedAlters
        .map(function (a) {
          return a.name;
        })
        .join(", ");
    }

    if (!state.cards.isLogging) {
      dom.btnCardsLog.disabled = selectedAlters.length === 0;
      dom.btnCardsLog.textContent = "Log Fronting";
      dom.btnCardsLog.classList.remove("btn-saved-state");
    }
  }

  function clearCardsSelection() {
    if (state.cards.isLogging) return;
    state.cards.selectedIds.clear();
    Array.from(dom.cardsGallery.querySelectorAll(".gallery-card")).forEach(function (cardEl) {
      cardEl.classList.remove("is-selected");
      const btn = cardEl.querySelector(".card-select-btn");
      if (btn) {
        btn.classList.remove("is-selected");
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = "Select";
      }
    });
    updateCardsStickyBar();
  }

  function handleLogManualFronting() {
    if (state.cards.isLogging) return;

    const selectedAlters = state.alters.filter(function (a) {
      return state.cards.selectedIds.has(a.id);
    });
    if (selectedAlters.length === 0) return;

    state.cards.isLogging = true;

    const confirmedAlters = selectedAlters.map(function (a) {
      return {
        id: a.id,
        name: a.name,
        pct: null,
        accentColor:
          a.theme && a.theme.customOverride ? a.theme.accent : a.accentColor || "#9096a2"
      };
    });

    const cardSnapshots = selectedAlters.map(buildGalleryCardSnapshot);

    const entry = {
      id: generateId("log"),
      timestamp: new Date().toISOString(),
      manual: true,
      confirmedAlters: confirmedAlters,
      cardSnapshots: cardSnapshots
    };

    state.log.unshift(entry);
    saveLog(state.log);

    dom.btnCardsLog.disabled = true;
    dom.btnCardsLog.classList.add("btn-saved-state");
    dom.btnCardsLog.textContent = "Logged \u2713";
    showToast("Logged \u2713");

    setTimeout(function () {
      state.cards.isLogging = false;
      clearCardsSelection();
    }, 700);
  }

  // -------------------------------------------------------------------------
  // 8. LOG TAB (BACKWARDS COMPATIBLE + CONFIRMED + MANUAL ENTRIES)
  // -------------------------------------------------------------------------
  function getEntryLoggedAlters(entry) {
    if (Array.isArray(entry.confirmedAlters) && entry.confirmedAlters.length > 0) {
      return entry.confirmedAlters;
    }
    if (Array.isArray(entry.tiedTopAlters) && entry.tiedTopAlters.length > 0) {
      return entry.tiedTopAlters;
    }
    if (Array.isArray(entry.top5) && entry.top5[0]) {
      return [entry.top5[0]];
    }
    return [];
  }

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

      const isManual = Boolean(entry.manual);
      const loggedAlters = getEntryLoggedAlters(entry);
      const isCofront = loggedAlters.length > 1;

      const pillsHtml = loggedAlters
        .map(function (t) {
          const dotColor = t.accentColor || getAlterAccentById(t.id);
          const pctPart =
            !isManual && typeof t.pct === "number"
              ? '<span class="log-card-alter-pct">' + t.pct + "%</span>"
              : "";
          return (
            '<span class="log-card-alter-pill">' +
              '<span class="log-card-alter-dot" style="background:' + escapeHtml(dotColor) + '"></span>' +
              "<span>" + escapeHtml(t.name) + "</span>" +
              pctPart +
            "</span>"
          );
        })
        .join("");

      const badgesHtml =
        '<span class="log-card-badges">' +
          (isManual ? '<span class="log-card-badge log-card-badge-manual">Manual</span>' : "") +
          (isCofront ? '<span class="log-card-badge">Co-Front</span>' : "") +
        "</span>";

      mainBtn.innerHTML =
        '<div class="log-card-top">' +
          '<span class="log-card-date">' + escapeHtml(formatDateTime(entry.timestamp)) + "</span>" +
          badgesHtml +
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

    Object.keys(dom.views).forEach(function (key) {
      dom.views[key].classList.toggle("active", key === "quiz");
    });

    renderSavedLogResultsView(entry);
  }

  // -------------------------------------------------------------------------
  // 9. STATS TAB (COUNTS CONFIRMED QUIZ LOGS, MANUAL LOGS & LEGACY LOGS)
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
      const loggedAlters = getEntryLoggedAlters(entry);
      if (loggedAlters.length > 1) cofrontCount++;

      loggedAlters.forEach(function (t) {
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
  // 10. ALTER MANAGER (CRUD, LIVE PREVIEW, JSON EXPORT / IMPORT, RESET)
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
            state.cards.selectedIds.delete(alter.id);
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

    // Quick color palette presets
    if (dom.palettePresetsGrid && Array.isArray(DATA.COLOR_PALETTES)) {
      dom.palettePresetsGrid.innerHTML = "";
      DATA.COLOR_PALETTES.forEach(function (palette) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "palette-preset-btn";
        btn.dataset.paletteId = palette.id;
        btn.title = palette.label;
        btn.innerHTML =
          '<span class="palette-swatch" style="background:' + escapeHtml(palette.bgPrimary) + '">' +
            '<span class="palette-swatch-accent" style="background:' + escapeHtml(palette.accent) + '"></span>' +
          "</span>" +
          "<span>" + escapeHtml(palette.label) + "</span>";

        btn.addEventListener("click", function () {
          dom.fieldBgPrimary.value = toHexColor(palette.bgPrimary, "#16181c");
          dom.fieldBgSecondary.value = toHexColor(palette.bgSecondary, "#262930");
          dom.fieldAccent.value = toHexColor(palette.accent, "#9096a2");
          dom.fieldTextColor.value = toHexColor(palette.textColor, "#eceef2");
          syncActivePaletteButton();
          updateAestheticPreview();
        });

        dom.palettePresetsGrid.appendChild(btn);
      });
    }

    // Flat alphabetical background watermark icon dropdown
    if (dom.fieldIcon) {
      dom.fieldIcon.innerHTML = "";
      const noneOpt = document.createElement("option");
      noneOpt.value = "none";
      noneOpt.textContent = "None";
      dom.fieldIcon.appendChild(noneOpt);

      if (Array.isArray(DATA.CARD_ICONS)) {
        const sortedIcons = DATA.CARD_ICONS.slice().sort(function (a, b) {
          return String(a.label || "").localeCompare(String(b.label || ""));
        });

        sortedIcons.forEach(function (icon) {
          const opt = document.createElement("option");
          opt.value = icon.id;
          opt.textContent = icon.label;
          dom.fieldIcon.appendChild(opt);
        });
      }
    }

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

    dom.formWantsChips.innerHTML = "";
    DATA.WANT_OPTIONS.forEach(function (opt) {
      dom.formWantsChips.appendChild(buildFormToggleChip("wants", opt));
    });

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

    TRAIT_EDITOR_META.forEach(function (meta) {
      const row = dom.formTraitsContainer.querySelector('[data-trait-id="' + meta.id + '"]');
      const anyCheckbox = row.querySelector(".trait-any");
      const inputsWrap = row.querySelector(".trait-editor-inputs");
      const minEl = row.querySelector(".trait-min");
      const maxEl = row.querySelector(".trait-max");

      const val = isEdit && alter.traits ? alter.traits[meta.id] : null;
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

    const wantsAny = isEdit ? alter.wants === null : false;
    dom.fieldWantsAny.checked = wantsAny;
    dom.formWantsChips.classList.toggle("is-disabled", wantsAny);
    Array.from(dom.formWantsChips.querySelectorAll("input")).forEach(function (input) {
      const checked = isEdit && Array.isArray(alter.wants) && alter.wants.indexOf(input.value) !== -1;
      input.checked = checked;
      input.parentElement.classList.toggle("is-checked", checked);
    });

    const colorsAny = isEdit ? alter.colors === null : false;
    dom.fieldColorsAny.checked = colorsAny;
    dom.formColorsChips.classList.toggle("is-disabled", colorsAny);
    Array.from(dom.formColorsChips.querySelectorAll("input")).forEach(function (input) {
      const checked = isEdit && Array.isArray(alter.colors) && alter.colors.indexOf(input.value) !== -1;
      input.checked = checked;
      input.parentElement.classList.toggle("is-checked", checked);
    });

    const theme = isEdit && alter.theme ? alter.theme : {
      bgPrimary: "#1b2029",
      bgSecondary: "#28303d",
      accent: "#9bb0cc",
      textColor: "#eef2f7",
      fontPreset: "inter",
      corners: "rounded",
      textCase: "normal",
      vibe: "gradient",
      icon: "none",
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
    if (dom.fieldIcon) {
      dom.fieldIcon.value = theme.icon || "none";
    }

    syncActivePaletteButton();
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
      icon: dom.fieldIcon ? dom.fieldIcon.value : "none",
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
      reasons: ["Felt age (20–26)", "Energy: Moderate (3/5)"]
    };

    dom.aestheticPreview.innerHTML = "";
    dom.aestheticPreview.appendChild(
      buildResultCardElement(previewItem, {
        rankLabel: "#1",
        showPct: true,
        selectable: false
      })
    );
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

    const wants = dom.fieldWantsAny.checked
      ? null
      : Array.from(dom.formWantsChips.querySelectorAll("input:checked")).map(function (i) {
          return i.value;
        });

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
    e.target.value = "";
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
        try {
          localStorage.setItem(STORAGE_KEYS.ICON_MIGRATION_V1, "1");
        } catch (e) {
          // Ignore storage flag failure
        }
        renderAltersView();
        showToast("Alters reset to defaults.");
      }
    );
  }

  // -------------------------------------------------------------------------
  // 11. NAVIGATION, DIALOGS, HELPERS & INITIALIZATION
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
      if (state.quiz.viewingLogEntryId) {
        state.quiz.viewingLogEntryId = null;
        if (state.quiz.pendingRun) {
          renderPendingResultsView();
        } else {
          dom.quizResults.classList.add("hidden");
          dom.quizStage.classList.remove("hidden");
        }
      }
    } else if (tabName === "cards") {
      renderCardsView();
    } else if (tabName === "log") {
      renderLogView();
    } else if (tabName === "stats") {
      renderStatsView();
    } else if (tabName === "alters") {
      renderAltersView();
    }

    updateCardsStickyBar();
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
    void dom.toast.offsetWidth;
    dom.toast.classList.add("show");

    state.toastTimer = setTimeout(function () {
      dom.toast.classList.remove("show");
      setTimeout(function () {
        dom.toast.classList.add("hidden");
      }, 240);
    }, 2400);
  }

  function getCardIconById(iconId) {
    if (!iconId || iconId === "none" || !Array.isArray(DATA.CARD_ICONS)) return null;
    return (
      DATA.CARD_ICONS.find(function (icon) {
        return icon.id === iconId;
      }) || null
    );
  }

  function syncActivePaletteButton() {
    if (!dom.palettePresetsGrid || !Array.isArray(DATA.COLOR_PALETTES)) return;
    const p1 = (dom.fieldBgPrimary.value || "").toLowerCase();
    const p2 = (dom.fieldBgSecondary.value || "").toLowerCase();
    const acc = (dom.fieldAccent.value || "").toLowerCase();
    const txt = (dom.fieldTextColor.value || "").toLowerCase();

    Array.from(dom.palettePresetsGrid.querySelectorAll(".palette-preset-btn")).forEach(function (btn) {
      const pal = DATA.COLOR_PALETTES.find(function (x) {
        return x.id === btn.dataset.paletteId;
      });
      const matches =
        Boolean(pal) &&
        pal.bgPrimary.toLowerCase() === p1 &&
        pal.bgSecondary.toLowerCase() === p2 &&
        pal.accent.toLowerCase() === acc &&
        pal.textColor.toLowerCase() === txt;
      btn.classList.toggle("is-active", matches);
    });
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

    // Results Confirmation & Manual Fallback Controls
    dom.btnSaveLog.addEventListener("click", handleSaveConfirmedQuizRun);
    dom.btnRetakeQuiz.addEventListener("click", startFreshQuiz);
    dom.btnDiscardRun.addEventListener("click", handleDiscardQuizRun);
    dom.btnToggleManualPick.addEventListener("click", function () {
      state.quiz.manualPickerOpen = !state.quiz.manualPickerOpen;
      dom.resultsManualPicker.classList.toggle("hidden", !state.quiz.manualPickerOpen);
    });
    dom.btnBackToLog.addEventListener("click", function () {
      state.quiz.viewingLogEntryId = null;
      switchTab("log");
    });

    // Cards Gallery Controls
    dom.cardsSearch.addEventListener("input", renderCardsView);
    dom.btnCardsClear.addEventListener("click", clearCardsSelection);
    dom.btnCardsLog.addEventListener("click", handleLogManualFronting);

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

    [
      dom.fieldName,
      dom.fieldBgPrimary,
      dom.fieldBgSecondary,
      dom.fieldAccent,
      dom.fieldTextColor,
      dom.fieldFontPreset,
      dom.fieldCorners,
      dom.fieldTextCase,
      dom.fieldVibe,
      dom.fieldIcon
    ].forEach(function (el) {
      if (!el) return;
      el.addEventListener("input", function () {
        syncActivePaletteButton();
        updateAestheticPreview();
      });
      el.addEventListener("change", function () {
        syncActivePaletteButton();
        updateAestheticPreview();
      });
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
