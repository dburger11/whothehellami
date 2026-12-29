/**
 * alters.js
 * ---------------------------------------------------------------------------
 * Master option lists (Wants & Colors), font presets, and the complete
 * hardcoded default roster of all 21 alters (including Energy scores).
 *
 * Editing tips:
 * - Renaming an item in WANT_OPTIONS or COLOR_OPTIONS automatically updates
 *   the quiz UI. Be sure to update any matching strings inside DEFAULT_ALTERS
 *   (or edit alters directly in the app's Alters tab).
 * - Any trait set to `null` is treated by the scoring engine as "any".
 * - Single numeric traits are stored as [n, n] (e.g., [5, 5]).
 */

(function (global) {
  "use strict";

  // -------------------------------------------------------------------------
  // Q11: "What do you wanna do right now?" (Alphabetical)
  // -------------------------------------------------------------------------
  const WANT_OPTIONS = [
    "Argue",
    "Be taken care of",
    "Bully someone",
    "Cry",
    "Eat",
    "Get out of the house",
    "Get something done",
    "cum",
    "suck dick",
    "Scream",
    "Shower",
    "Sleep",
    "Smoke",
    "Snuggle",
    "Something creative",
    "Take care of someone",
    "Veg out"
  ];

  // -------------------------------------------------------------------------
  // Q12: "What's your favorite color?" (Alphabetical)
  // -------------------------------------------------------------------------
  const COLOR_OPTIONS = [
    "Black",
    "Blue",
    "Brown",
    "Copper",
    "Dark green",
    "Dark orange",
    "Dark pink",
    "Dark red",
    "Gray",
    "Green",
    "Light blue",
    "Light green",
    "Light pink",
    "Orange",
    "Pink",
    "Purple",
    "Red",
    "White"
  ];

  // Subtle dot swatch hints for Color chips (tiny muted dots so quiz stays neutral)
  const COLOR_SWATCHES = {
    "Black": "#202226",
    "Blue": "#4a78c2",
    "Brown": "#7c563c",
    "Copper": "#b86f46",
    "Dark green": "#254d38",
    "Dark orange": "#b55224",
    "Dark pink": "#9e355b",
    "Dark red": "#7c1d24",
    "Gray": "#7d838e",
    "Green": "#4a8c5d",
    "Light blue": "#8abbe8",
    "Light green": "#93c99b",
    "Light pink": "#e3a6be",
    "Orange": "#d97834",
    "Pink": "#d66b97",
    "Purple": "#7c58b3",
    "Red": "#c4333a",
    "White": "#e4e7ec"
  };

  // -------------------------------------------------------------------------
  // Font Presets for Alter Manager Customizer
  // -------------------------------------------------------------------------
  const FONT_PRESETS = [
    { id: "inter", label: "Clean Sans (Inter)", family: "'Inter', sans-serif" },
    { id: "playfair", label: "Editorial Serif (Playfair)", family: "'Playfair Display', Georgia, serif" },
    { id: "cinzel", label: "Gothic / Classic Serif (Cinzel)", family: "'Cinzel', Georgia, serif" },
    { id: "cormorant", label: "Ornate Serif (Cormorant)", family: "'Cormorant Garamond', Georgia, serif" },
    { id: "classic", label: "Classic Print (Times / Arial)", family: "'Times New Roman', Times, serif" },
    { id: "quicksand", label: "Soft Rounded (Quicksand)", family: "'Quicksand', sans-serif" },
    { id: "oswald", label: "Bold Condensed (Oswald)", family: "'Oswald', sans-serif" },
    { id: "anton", label: "Heavy Impact (Anton)", family: "'Anton', Impact, sans-serif" },
    { id: "great-vibes", label: "Fancy Cursive (Great Vibes)", family: "'Great Vibes', cursive" },
    { id: "caveat", label: "Messy Handwriting (Caveat)", family: "'Caveat', cursive" },
    { id: "patrick-hand", label: "Cozy Kid Print (Patrick Hand)", family: "'Patrick Hand', cursive" },
    { id: "rye", label: "Western Slab (Rye)", family: "'Rye', 'Alfa Slab One', serif" },
    { id: "courier", label: "Retro Mono (Courier Prime)", family: "'Courier Prime', 'Courier New', monospace" },
    { id: "tech-mono", label: "Terminal Mono (Share Tech)", family: "'Share Tech Mono', monospace" }
  ];

  // -------------------------------------------------------------------------
  // Complete Hardcoded Roster of All 21 Alters (with Energy scores)
  // -------------------------------------------------------------------------
  const DEFAULT_ALTERS = [
    {
      id: "daniel",
      name: "Daniel",
      themeClass: "alter-theme-daniel",
      accentColor: "#6d9773",
      traits: {
        gender: [3, 5],
        age: [22, 35],
        confidence: [2, 4],
        anxiety: [3, 5],
        role: null,
        clarity: [3, 5],
        talkativeness: [4, 5],
        energy: [1, 4],
        groundedness: null,
        bodyGender: [4, 5]
      },
      wants: [
        "Sleep",
        "Cry",
        "Snuggle",
        "Shower",
        "Get something done",
        "Something creative",
        "Veg out",
        "Be taken care of",
        "Eat",
        "Get out of the house"
      ],
      colors: ["Green", "Light green", "Dark green", "Copper"],
      theme: {
        bgPrimary: "#18281f",
        bgSecondary: "#263c2e",
        accent: "#c47d4e",
        textColor: "#eef3ec",
        fontPreset: "playfair",
        corners: "subtle",
        textCase: "normal",
        vibe: "gradient",
        customOverride: false
      }
    },

    {
      id: "adelaide",
      name: "Adelaide",
      themeClass: "alter-theme-adelaide",
      accentColor: "#b8456f",
      traits: {
        gender: [1, 1],
        age: [10, 17],
        confidence: [4, 5],
        anxiety: [1, 2],
        role: null,
        clarity: null,
        talkativeness: [4, 5],
        energy: [2, 5],
        groundedness: null,
        bodyGender: [2, 4]
      },
      wants: [
        "suck dick",
        "Cry",
        "cum",
        "Smoke",
        "Bully someone",
        "Be taken care of",
        "Scream",
        "Veg out",
        "Eat",
        "Argue"
      ],
      colors: ["Pink", "Dark pink", "Black"],
      theme: {
        bgPrimary: "#151115",
        bgSecondary: "#321322",
        accent: "#c94c7a",
        textColor: "#f7e8ee",
        fontPreset: "playfair",
        corners: "subtle",
        textCase: "normal",
        vibe: "botanical",
        customOverride: false
      }
    },

    {
      id: "alexander",
      name: "Alexander",
      themeClass: "alter-theme-alexander",
      accentColor: "#e6e8ec",
      traits: {
        gender: [4, 5],
        age: [10, 20],
        confidence: [5, 5],
        anxiety: [1, 2],
        role: null,
        clarity: [4, 5],
        talkativeness: [4, 5],
        energy: [4, 5],
        groundedness: null,
        bodyGender: [4, 5]
      },
      wants: [
        "Eat",
        "cum",
        "Get out of the house",
        "Something creative",
        "Get something done",
        "Scream"
      ],
      colors: ["White", "Black", "Red"],
      theme: {
        bgPrimary: "#f7f7f7",
        bgSecondary: "#e9e9e9",
        accent: "#b81d24",
        textColor: "#0e0e10",
        fontPreset: "classic",
        corners: "sharp",
        textCase: "capitalize",
        vibe: "solid",
        customOverride: false
      }
    },

    {
      id: "clover",
      name: "Clover",
      themeClass: "alter-theme-clover",
      accentColor: "#9fd6a7",
      traits: {
        gender: [1, 2],
        age: [5, 14],
        confidence: [3, 5],
        anxiety: [1, 4],
        role: [1, 2],
        clarity: null,
        talkativeness: [4, 5],
        energy: [3, 5],
        groundedness: [3, 5],
        bodyGender: [2, 5]
      },
      wants: [
        "Eat",
        "cum",
        "Snuggle",
        "Get out of the house",
        "Be taken care of"
      ],
      colors: ["Light green", "Pink"],
      theme: {
        bgPrimary: "#d9efdc",
        bgSecondary: "#c4e4cb",
        accent: "#e58fb0",
        textColor: "#243b2a",
        fontPreset: "quicksand",
        corners: "pill",
        textCase: "normal",
        vibe: "soft-floral",
        customOverride: false
      }
    },

    {
      id: "dahlia",
      name: "Dahlia",
      themeClass: "alter-theme-dahlia",
      accentColor: "#9e2954",
      traits: {
        gender: [1, 3],
        age: [20, 50],
        confidence: [3, 4],
        anxiety: null,
        role: [5, 5],
        clarity: [4, 5],
        talkativeness: [2, 5],
        energy: null,
        groundedness: null,
        bodyGender: [2, 5]
      },
      wants: [
        "Shower",
        "Eat",
        "Get something done",
        "Get out of the house"
      ],
      colors: ["Dark pink", "Black"],
      theme: {
        bgPrimary: "#0a080a",
        bgSecondary: "#240c17",
        accent: "#a82957",
        textColor: "#f3e3ea",
        fontPreset: "cinzel",
        corners: "sharp",
        textCase: "normal",
        vibe: "gothic-frame",
        customOverride: false
      }
    },

    {
      id: "dandy",
      name: "Dandy",
      themeClass: "alter-theme-dandy",
      accentColor: "#8b9d8e",
      traits: {
        gender: [3, 4],
        age: [18, 100],
        confidence: [2, 4],
        anxiety: [2, 4],
        role: [2, 4],
        clarity: null,
        talkativeness: [1, 3],
        energy: [1, 3],
        groundedness: null,
        bodyGender: [4, 5]
      },
      wants: [
        "Sleep",
        "Something creative",
        "Get out of the house"
      ],
      colors: ["Gray", "Black", "White", "Dark green"],
      theme: {
        bgPrimary: "#242826",
        bgSecondary: "#303632",
        accent: "#94a697",
        textColor: "#e6eae7",
        fontPreset: "inter",
        corners: "rounded",
        textCase: "normal",
        vibe: "solid",
        customOverride: false
      }
    },

    {
      id: "davie",
      name: "Davie",
      themeClass: "alter-theme-davie",
      accentColor: "#c8622f",
      traits: {
        gender: [3, 5],
        age: [13, 24],
        confidence: [3, 5],
        anxiety: [1, 2],
        role: null,
        clarity: null,
        talkativeness: [2, 4],
        energy: [1, 3],
        groundedness: null,
        bodyGender: [3, 5]
      },
      wants: [
        "Smoke",
        "Sleep",
        "cum",
        "Eat",
        "Get out of the house",
        "Veg out"
      ],
      colors: ["Orange", "Red", "Green"],
      theme: {
        bgPrimary: "#331e14",
        bgSecondary: "#4d2a19",
        accent: "#88a885",
        textColor: "#f5ede6",
        fontPreset: "inter",
        corners: "rounded",
        textCase: "normal",
        vibe: "gradient",
        customOverride: false
      }
    },

    {
      id: "firas",
      name: "Firas",
      themeClass: "alter-theme-firas",
      accentColor: "#dfa04d",
      traits: {
        gender: [4, 5],
        age: [18, 25],
        confidence: [2, 3],
        anxiety: [1, 3],
        role: null,
        clarity: [2, 5],
        talkativeness: [2, 4],
        energy: null,
        groundedness: null,
        bodyGender: [3, 5]
      },
      wants: [
        "Smoke",
        "Sleep",
        "Cry",
        "Eat",
        "Get out of the house",
        "Veg out"
      ],
      colors: null,
      theme: {
        bgPrimary: "#4a3312",
        bgSecondary: "#78491b",
        accent: "#f0b265",
        textColor: "#fdf4e7",
        fontPreset: "inter",
        corners: "rounded",
        textCase: "normal",
        vibe: "gradient",
        customOverride: false
      }
    },

    {
      id: "goose",
      name: "Goose",
      themeClass: "alter-theme-goose",
      accentColor: "#7e728c",
      traits: {
        gender: [2, 4],
        age: [13, 19],
        confidence: null,
        anxiety: null,
        role: [1, 3],
        clarity: [3, 5],
        talkativeness: [2, 4],
        energy: null,
        groundedness: [3, 5],
        bodyGender: [2, 4]
      },
      wants: [
        "Eat",
        "Argue",
        "Get out of the house",
        "Veg out",
        "Bully someone",
        "Be taken care of",
        "Scream",
        "suck dick",
        "cum"
      ],
      colors: ["Purple", "Gray"],
      theme: {
        bgPrimary: "#26242b",
        bgSecondary: "#37333f",
        accent: "#8e829e",
        textColor: "#e4e2e8",
        fontPreset: "oswald",
        corners: "sharp",
        textCase: "uppercase",
        vibe: "solid",
        customOverride: false
      }
    },

    {
      id: "lil",
      name: "Lil",
      themeClass: "alter-theme-lil",
      accentColor: "#b81f2d",
      traits: {
        gender: [1, 1],
        age: [20, 100],
        confidence: [5, 5],
        anxiety: [1, 2],
        role: null,
        clarity: [3, 5],
        talkativeness: [2, 5],
        energy: null,
        groundedness: [2, 5],
        bodyGender: [2, 5]
      },
      wants: [
        "cum",
        "Bully someone"
      ],
      colors: ["Red", "Black"],
      theme: {
        bgPrimary: "#0d090a",
        bgSecondary: "#2b0a0f",
        accent: "#c42132",
        textColor: "#f5e6e8",
        fontPreset: "great-vibes",
        corners: "subtle",
        textCase: "normal",
        vibe: "gothic-frame",
        customOverride: false
      }
    },

    {
      id: "louis",
      name: "Louis",
      themeClass: "alter-theme-louis",
      accentColor: "#5c7d5e",
      traits: {
        gender: [3, 5],
        age: [18, 35],
        confidence: null,
        anxiety: [1, 4],
        role: null,
        clarity: null,
        talkativeness: [2, 5],
        energy: null,
        groundedness: null,
        bodyGender: [3, 5]
      },
      wants: [
        "Smoke",
        "Veg out",
        "Eat",
        "Get out of the house"
      ],
      colors: ["Dark green", "Brown"],
      theme: {
        bgPrimary: "#1b2b20",
        bgSecondary: "#3b2c22",
        accent: "#a68567",
        textColor: "#efe9df",
        fontPreset: "caveat",
        corners: "pill",
        textCase: "normal",
        vibe: "gradient",
        customOverride: false
      }
    },

    {
      id: "mason",
      name: "Mason",
      themeClass: "alter-theme-mason",
      accentColor: "#b8582c",
      traits: {
        gender: [4, 5],
        age: [20, 30],
        confidence: [3, 5],
        anxiety: [2, 5],
        role: [4, 5],
        clarity: [4, 5],
        talkativeness: [2, 4],
        energy: null,
        groundedness: [3, 5],
        bodyGender: null
      },
      wants: [
        "Eat",
        "Get out of the house",
        "Sleep",
        "cum",
        "Snuggle",
        "Take care of someone"
      ],
      colors: ["Dark orange", "Brown"],
      theme: {
        bgPrimary: "#3a2216",
        bgSecondary: "#5e2d18",
        accent: "#d68249",
        textColor: "#f7eadc",
        fontPreset: "rye",
        corners: "subtle",
        textCase: "normal",
        vibe: "western",
        customOverride: false
      }
    },

    {
      id: "ollie",
      name: "Ollie",
      themeClass: "alter-theme-ollie",
      accentColor: "#d99ec2",
      traits: {
        gender: [1, 3],
        age: [10, 40],
        confidence: null,
        anxiety: [3, 5],
        role: null,
        clarity: null,
        talkativeness: [3, 5],
        energy: [2, 4],
        groundedness: [3, 5],
        bodyGender: null
      },
      wants: [
        "cum",
        "Bully someone",
        "Sleep",
        "Cry",
        "Get out of the house",
        "Get something done",
        "suck dick",
        "Something creative",
        "Take care of someone",
        "Snuggle",
        "Be taken care of",
        "Scream"
      ],
      colors: ["Light pink", "Light blue"],
      theme: {
        bgPrimary: "#f2d6e4",
        bgSecondary: "#cfe5f7",
        accent: "#8b9bc4",
        textColor: "#262b38",
        fontPreset: "quicksand",
        corners: "pill",
        textCase: "normal",
        vibe: "soft-floral",
        customOverride: false
      }
    },

    {
      id: "proper",
      name: "Proper",
      themeClass: "alter-theme-proper",
      accentColor: "#8b46ff",
      traits: {
        gender: null,
        age: null,
        confidence: [1, 4],
        anxiety: null,
        role: null,
        clarity: [4, 5],
        talkativeness: [1, 4],
        energy: null,
        groundedness: [4, 5],
        bodyGender: null
      },
      wants: [
        "Take care of someone",
        "Be taken care of",
        "Get something done",
        "Something creative",
        "Veg out",
        "Get out of the house",
        "Sleep",
        "Shower"
      ],
      colors: ["Black", "Purple", "Blue", "Gray"],
      theme: {
        bgPrimary: "#07070c",
        bgSecondary: "#121024",
        accent: "#8c42ff",
        textColor: "#eef2ff",
        fontPreset: "courier",
        corners: "sharp",
        textCase: "normal",
        vibe: "crt-scanlines",
        customOverride: false
      }
    },

    {
      id: "rafayel",
      name: "Rafayel",
      themeClass: "alter-theme-rafayel",
      accentColor: "#6ec3e8",
      traits: {
        gender: [2, 5],
        age: [17, 100],
        confidence: [5, 5],
        anxiety: null,
        role: [1, 3],
        clarity: [2, 5],
        talkativeness: [4, 5],
        energy: [3, 5],
        groundedness: null,
        bodyGender: null
      },
      wants: [
        "Eat",
        "Cry",
        "cum",
        "Be taken care of",
        "Bully someone",
        "Snuggle",
        "Something creative",
        "Scream",
        "Shower"
      ],
      colors: ["Purple", "Blue", "Light blue"],
      theme: {
        bgPrimary: "#1d1a4a",
        bgSecondary: "#1b4e6e",
        accent: "#86daf7",
        textColor: "#eef9ff",
        fontPreset: "cormorant",
        corners: "rounded",
        textCase: "normal",
        vibe: "ocean-wave",
        customOverride: false
      }
    },

    {
      id: "red",
      name: "Red",
      themeClass: "alter-theme-red",
      accentColor: "#c9242b",
      traits: {
        gender: [4, 5],
        age: [25, 50],
        confidence: [2, 4],
        anxiety: [1, 4],
        role: [3, 5],
        clarity: [3, 5],
        talkativeness: [2, 5],
        energy: [1, 4],
        groundedness: [2, 5],
        bodyGender: [4, 5]
      },
      wants: [
        "Eat",
        "Sleep",
        "cum",
        "Take care of someone",
        "Snuggle",
        "Get out of the house",
        "Veg out"
      ],
      colors: ["Red", "Black"],
      theme: {
        bgPrimary: "#121113",
        bgSecondary: "#241012",
        accent: "#d1262d",
        textColor: "#f3f1f1",
        fontPreset: "oswald",
        corners: "sharp",
        textCase: "normal",
        vibe: "bold-stripe",
        customOverride: false
      }
    },

    {
      id: "screamer",
      name: "Screamer",
      themeClass: "alter-theme-screamer",
      accentColor: "#f2b8cc",
      traits: {
        gender: [1, 4],
        age: [0, 30],
        confidence: null,
        anxiety: null,
        role: [1, 3],
        clarity: [3, 5],
        talkativeness: [3, 5],
        energy: [4, 5],
        groundedness: [3, 5],
        bodyGender: null
      },
      wants: [
        "Scream",
        "Cry",
        "Sleep",
        "Bully someone",
        "Shower",
        "Argue"
      ],
      colors: ["White", "Light pink"],
      theme: {
        bgPrimary: "#ffffff",
        bgSecondary: "#fad4e1",
        accent: "#000000",
        textColor: "#000000",
        fontPreset: "anton",
        corners: "sharp",
        textCase: "uppercase",
        vibe: "bold-stripe",
        customOverride: false
      }
    },

    {
      id: "shane",
      name: "Shane",
      themeClass: "alter-theme-shane",
      accentColor: "#7892bf",
      traits: {
        gender: [3, 5],
        age: [25, 50],
        confidence: [1, 3],
        anxiety: null,
        role: null,
        clarity: null,
        talkativeness: [1, 4],
        energy: [1, 3],
        groundedness: null,
        bodyGender: null
      },
      wants: [
        "Eat",
        "Sleep",
        "Smoke",
        "Cry",
        "cum",
        "Be taken care of",
        "Shower"
      ],
      colors: ["Blue", "Purple"],
      theme: {
        bgPrimary: "#1d1c2e",
        bgSecondary: "#2c3852",
        accent: "#9bb7de",
        textColor: "#e8eef7",
        fontPreset: "inter",
        corners: "rounded",
        textCase: "normal",
        vibe: "gradient",
        customOverride: false
      }
    },

    {
      id: "sylus",
      name: "Sylus",
      themeClass: "alter-theme-sylus",
      accentColor: "#8f1822",
      traits: {
        gender: [5, 5],
        age: [24, 100],
        confidence: [5, 5],
        anxiety: [1, 1],
        role: [5, 5],
        clarity: [3, 5],
        talkativeness: null,
        energy: null,
        groundedness: [2, 5],
        bodyGender: [4, 5]
      },
      wants: [
        "Take care of someone",
        "Get out of the house",
        "Sleep",
        "Get something done"
      ],
      colors: ["Black", "Dark red"],
      theme: {
        bgPrimary: "#0a090b",
        bgSecondary: "#24090d",
        accent: "#b8bec9",
        textColor: "#eceef2",
        fontPreset: "cinzel",
        corners: "sharp",
        textCase: "normal",
        vibe: "gothic-frame",
        customOverride: false
      }
    },

    {
      id: "teddy",
      name: "Teddy",
      themeClass: "alter-theme-teddy",
      accentColor: "#a6754e",
      traits: {
        gender: [3, 5],
        age: [0, 10],
        confidence: null,
        anxiety: [2, 5],
        role: [1, 3],
        clarity: null,
        talkativeness: null,
        energy: null,
        groundedness: null,
        bodyGender: null
      },
      wants: [
        "Cry",
        "Sleep",
        "Snuggle",
        "Be taken care of",
        "suck dick",
        "Veg out",
        "Get out of the house"
      ],
      colors: ["Brown"],
      theme: {
        bgPrimary: "#5e3f28",
        bgSecondary: "#7d5538",
        accent: "#f2dec4",
        textColor: "#fff6eb",
        fontPreset: "patrick-hand",
        corners: "pill",
        textCase: "normal",
        vibe: "solid",
        customOverride: false
      }
    },

    {
      id: "vessel",
      name: "Vessel",
      themeClass: "alter-theme-vessel",
      accentColor: "#2ea86f",
      traits: {
        gender: [3, 5],
        age: [20, 100],
        confidence: [2, 4],
        anxiety: null,
        role: [3, 4],
        clarity: null,
        talkativeness: [1, 2],
        energy: null,
        groundedness: null,
        bodyGender: null
      },
      wants: [
        "Sleep",
        "Veg out",
        "Snuggle",
        "Shower"
      ],
      colors: ["Black", "Dark green"],
      theme: {
        bgPrimary: "#060b08",
        bgSecondary: "#0c1f15",
        accent: "#2db877",
        textColor: "#d3f2e1",
        fontPreset: "tech-mono",
        corners: "sharp",
        textCase: "normal",
        vibe: "grid-terminal",
        customOverride: false
      }
    }
  ];

  // Expose globally for app.js
  global.CHECKIN_DATA = {
    WANT_OPTIONS: WANT_OPTIONS,
    COLOR_OPTIONS: COLOR_OPTIONS,
    COLOR_SWATCHES: COLOR_SWATCHES,
    FONT_PRESETS: FONT_PRESETS,
    DEFAULT_ALTERS: DEFAULT_ALTERS
  };
})(window);
