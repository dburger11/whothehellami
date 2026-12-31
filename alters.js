/**
 * alters.js
 * ---------------------------------------------------------------------------
 * Master option lists (Wants & Colors), 26 Google Font presets, 12 quick color
 * palettes, 93 subtle SVG background watermark icons, and the complete
 * hardcoded default roster of all 21 alters (including Energy scores).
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
    "Option A",
    "Option B",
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
  // 26 Font Presets (14 Original + 12 New)
  // -------------------------------------------------------------------------
  const FONT_PRESETS = [
    { id: "inter", label: "Clean Sans (Inter)", family: "'Inter', sans-serif" },
    { id: "space-grotesk", label: "Quirky Tech Sans (Space Grotesk)", family: "'Space Grotesk', sans-serif" },
    { id: "playfair", label: "Editorial Serif (Playfair)", family: "'Playfair Display', Georgia, serif" },
    { id: "lora", label: "Bookish Serif (Lora)", family: "'Lora', Georgia, serif" },
    { id: "cinzel", label: "Gothic / Classic Serif (Cinzel)", family: "'Cinzel', Georgia, serif" },
    { id: "cormorant", label: "Ornate Serif (Cormorant)", family: "'Cormorant Garamond', Georgia, serif" },
    { id: "classic", label: "Classic Print (Times / Arial)", family: "'Times New Roman', Times, serif" },
    { id: "pirata", label: "Medieval Blackletter (Pirata One)", family: "'Pirata One', serif" },
    { id: "quicksand", label: "Soft Rounded (Quicksand)", family: "'Quicksand', sans-serif" },
    { id: "fredoka", label: "Bubbly Rounded (Fredoka)", family: "'Fredoka', sans-serif" },
    { id: "oswald", label: "Bold Condensed (Oswald)", family: "'Oswald', sans-serif" },
    { id: "bebas", label: "Tall Poster (Bebas Neue)", family: "'Bebas Neue', sans-serif" },
    { id: "anton", label: "Heavy Impact (Anton)", family: "'Anton', Impact, sans-serif" },
    { id: "orbitron", label: "Sci-Fi Geometric (Orbitron)", family: "'Orbitron', sans-serif" },
    { id: "silkscreen", label: "Retro Pixel (Silkscreen)", family: "'Silkscreen', monospace" },
    { id: "great-vibes", label: "Fancy Cursive (Great Vibes)", family: "'Great Vibes', cursive" },
    { id: "dancing-script", label: "Friendly Cursive (Dancing Script)", family: "'Dancing Script', cursive" },
    { id: "caveat", label: "Messy Handwriting (Caveat)", family: "'Caveat', cursive" },
    { id: "indie-flower", label: "Casual Handwriting (Indie Flower)", family: "'Indie Flower', cursive" },
    { id: "patrick-hand", label: "Cozy Kid Print (Patrick Hand)", family: "'Patrick Hand', cursive" },
    { id: "permanent-marker", label: "Bold Sharpie (Permanent Marker)", family: "'Permanent Marker', cursive" },
    { id: "creepster", label: "Spooky Horror (Creepster)", family: "'Creepster', cursive" },
    { id: "rye", label: "Western Slab (Rye)", family: "'Rye', 'Alfa Slab One', serif" },
    { id: "special-elite", label: "Vintage Typewriter (Special Elite)", family: "'Special Elite', monospace" },
    { id: "courier", label: "Retro Mono (Courier Prime)", family: "'Courier Prime', 'Courier New', monospace" },
    { id: "tech-mono", label: "Terminal Mono (Share Tech)", family: "'Share Tech Mono', monospace" }
  ];

  // -------------------------------------------------------------------------
  // 12 Quick Color Palette Presets (High Contrast)
  // -------------------------------------------------------------------------
  const COLOR_PALETTES = [
    { id: "moss-cream", label: "Moss & Cream", bgPrimary: "#1d261c", bgSecondary: "#32402f", accent: "#c7d6a8", textColor: "#f5f2e6" },
    { id: "midnight-plum", label: "Midnight Plum", bgPrimary: "#170f21", bgSecondary: "#2d1d42", accent: "#c299f2", textColor: "#f2ecfa" },
    { id: "sunset-ember", label: "Sunset Ember", bgPrimary: "#24172b", bgSecondary: "#612c24", accent: "#f5b06e", textColor: "#fdf2e9" },
    { id: "frosted-lavender", label: "Frosted Lavender", bgPrimary: "#e2ddf0", bgSecondary: "#d2dbf2", accent: "#716ba8", textColor: "#212338" },
    { id: "cherry-noir", label: "Cherry Noir", bgPrimary: "#100c0e", bgSecondary: "#330e18", accent: "#e83856", textColor: "#f7ebee" },
    { id: "warm-parchment", label: "Warm Parchment", bgPrimary: "#f2eadc", bgSecondary: "#e2d3ba", accent: "#8c613b", textColor: "#2e2015" },
    { id: "stormy-teal", label: "Stormy Teal", bgPrimary: "#142029", bgSecondary: "#1c3842", accent: "#7cd1c4", textColor: "#e8f5f3" },
    { id: "cyber-cyan", label: "Cyber Cyan", bgPrimary: "#070912", bgSecondary: "#0e1a30", accent: "#3ce8ff", textColor: "#e8f9ff" },
    { id: "peach-honey", label: "Soft Peach & Honey", bgPrimary: "#fae0d4", bgSecondary: "#f7e8be", accent: "#bf6d43", textColor: "#382419" },
    { id: "silver-slate", label: "Silver Slate", bgPrimary: "#1d2026", bgSecondary: "#2e343d", accent: "#c5cdd9", textColor: "#eef1f5" },
    { id: "acid-moss", label: "Acid Moss", bgPrimary: "#0b0d0b", bgSecondary: "#1a2118", accent: "#b8f238", textColor: "#eef5df" },
    { id: "rosewater", label: "Rosewater", bgPrimary: "#f2dce0", bgSecondary: "#dfc5cf", accent: "#8f3b54", textColor: "#3b1724" }
  ];

  // -------------------------------------------------------------------------
  // 93 Background Watermark SVG Icons (64x64 viewBox, stroke/fill currentColor)
  // -------------------------------------------------------------------------
  const CARD_ICONS = [
    // Florals & Plants (6)
    { id: "rose", category: "Florals & Plants", label: "Rose", svg: '<path d="M32 58V34"/><path d="M32 46c-8-1-13-6-14-12 7 0 12 4 14 12z"/><path d="M32 42c7-2 12-6 14-12-7 0-12 4-14 12z"/><path d="M32 34c-9 0-14-6-14-13 0-6 4-11 10-12 2-3 6-3 8 0 6 1 10 6 10 12 0 7-5 13-14 13z"/><path d="M26 20c1-4 5-6 8-4 3 2 3 6 0 8-3 2-7 0-7-3 0-2 2-3 4-2"/>' },
    { id: "sunflower", category: "Florals & Plants", label: "Sunflower", svg: '<circle cx="32" cy="32" r="10"/><path d="M32 8c3 5 3 10 0 14-3-4-3-9 0-14zm0 48c3-5 3-10 0-14-3 4-3 9 0 14zM8 32c5-3 10-3 14 0-4 3-9 3-14 0zm48 0c-5-3-10-3-14 0 4 3 9 3 14 0zM15 15c6 1 10 5 10 10-5 0-9-4-10-10zm34 34c-6-1-10-5-10-10 5 0 9 4 10 10zM49 15c-1 6-5 10-10 10 0-5 4-9 10-10zM15 49c1-6 5-10 10-10 0 5-4 9-10 10z"/>' },
    { id: "daisy", category: "Florals & Plants", label: "Daisy", svg: '<circle cx="32" cy="32" r="7"/><ellipse cx="32" cy="16" rx="5" ry="9"/><ellipse cx="32" cy="48" rx="5" ry="9"/><ellipse cx="16" cy="32" rx="9" ry="5"/><ellipse cx="48" cy="32" rx="9" ry="5"/><ellipse cx="21" cy="21" rx="5" ry="8" transform="rotate(-45 21 21)"/><ellipse cx="43" cy="43" rx="5" ry="8" transform="rotate(-45 43 43)"/><ellipse cx="43" cy="21" rx="5" ry="8" transform="rotate(45 43 21)"/><ellipse cx="21" cy="43" rx="5" ry="8" transform="rotate(45 21 43)"/>' },
    { id: "lavender", category: "Florals & Plants", label: "Lavender Sprig", svg: '<path d="M32 58V14"/><ellipse cx="32" cy="12" rx="3" ry="5"/><ellipse cx="26" cy="19" rx="3" ry="5" transform="rotate(-25 26 19)"/><ellipse cx="38" cy="19" rx="3" ry="5" transform="rotate(25 38 19)"/><ellipse cx="25" cy="28" rx="3.2" ry="5" transform="rotate(-25 25 28)"/><ellipse cx="39" cy="28" rx="3.2" ry="5" transform="rotate(25 39 28)"/><ellipse cx="25" cy="37" rx="3.2" ry="5" transform="rotate(-25 25 37)"/><ellipse cx="39" cy="37" rx="3.2" ry="5" transform="rotate(25 39 37)"/><path d="M32 50c-6-2-9-5-11-9m11 9c6-2 9-5 11-9"/>' },
    { id: "fern", category: "Florals & Plants", label: "Fern / Leafy Vine", svg: '<path d="M16 56C22 40 34 24 50 10"/><path d="M22 46l-10-4m10 4l2 10m4-18l-11-3m11 3l3 10m4-18l-10-3m10 3l3 9m5-16l-9-2m9 2l2 8m5-13l-7-1m7 1l1 6"/>' },
    { id: "clover", category: "Florals & Plants", label: "Four-Leaf Clover", svg: '<circle cx="24" cy="24" r="10"/><circle cx="40" cy="24" r="10"/><circle cx="24" cy="40" r="10"/><circle cx="40" cy="40" r="10"/><path d="M32 36c2 10 6 16 14 21"/>' },

    // Animals (12)
    { id: "teddy-bear", category: "Animals", label: "Teddy Bear", svg: '<circle cx="19" cy="18" r="6"/><circle cx="45" cy="18" r="6"/><circle cx="32" cy="26" r="13"/><ellipse cx="32" cy="29" rx="5.5" ry="4"/><circle cx="27" cy="23" r="1.5" fill="currentColor"/><circle cx="37" cy="23" r="1.5" fill="currentColor"/><path d="M20 40c-5 4-6 11-1 14 4 2 9 1 13 1s9 1 13-1c5-3 4-10-1-14"/><ellipse cx="32" cy="47" rx="8" ry="7"/>' },
    { id: "cat", category: "Animals", label: "Cat", svg: '<path d="M16 26L14 10l12 8h12l12-8-2 16c2 4 3 8 3 12 0 11-9 18-19 18s-19-7-19-18c0-4 1-8 3-12z"/><circle cx="25" cy="34" r="2" fill="currentColor"/><circle cx="39" cy="34" r="2" fill="currentColor"/><path d="M29 40l3 3 3-3m-18 0H9m8 4H10m37-4h8m-8 4h7"/>' },
    { id: "dog", category: "Animals", label: "Dog", svg: '<path d="M18 22c-6 2-10 10-8 18 2 4 6 3 8-2m28-16c6 2 10 10 8 18-2 4-6 3-8-2"/><path d="M19 22c0-7 6-11 13-11s13 4 13 11v15c0 9-6 15-13 15s-13-6-13-15V22z"/><circle cx="26" cy="29" r="2" fill="currentColor"/><circle cx="38" cy="29" r="2" fill="currentColor"/><ellipse cx="32" cy="37" rx="4" ry="3" fill="currentColor"/><path d="M28 43c2 2 6 2 8 0"/>' },
    { id: "goose", category: "Animals", label: "Goose", svg: '<path d="M40 16c0-4-3-7-7-7s-7 3-7 7c0 6 3 11 1 18-6 1-14 4-16 11-2 6 4 11 14 11h14c8 0 14-5 14-12 0-6-5-10-12-10-3 0-4-4-2-10 1-3 1-5 1-8z"/><path d="M26 14l-10 3 10 3"/><circle cx="31" cy="14" r="1.5" fill="currentColor"/><path d="M28 56v5m10-5v5"/>' },
    { id: "chicken", category: "Animals", label: "Chicken", svg: '<path d="M22 18c-1-5 3-8 6-5 2-4 7-3 7 2 3-1 6 1 5 5"/><path d="M20 26c0-6 5-10 10-10s10 4 10 10c0 5-2 8-1 12 4 1 12-1 15-6 1 9-3 18-13 20H24c-8 0-12-6-12-13 0-6 4-10 8-13z"/><path d="M20 25l-7 3 7 3"/><circle cx="26" cy="24" r="1.5" fill="currentColor"/><path d="M28 52v7m8-7v7"/>' },
    { id: "possum", category: "Animals", label: "Possum", svg: '<path d="M12 34c8-12 24-14 36-6 4 3 6 7 6 11 0 5-4 8-10 8H24c-6 0-10-4-12-13z"/><path d="M14 30c-2-5 1-10 5-8m3 4c0-5 4-8 7-5"/><circle cx="18" cy="35" r="1.6" fill="currentColor"/><circle cx="11" cy="36" r="2" fill="currentColor"/><path d="M52 40c6 1 8 6 5 11-3 4-9 4-12 1"/><path d="M24 47v7m14-7v7"/>' },
    { id: "octopus", category: "Animals", label: "Octopus", svg: '<path d="M20 30c0-10 5-18 12-18s12 8 12 18c0 5-2 8-5 10H25c-3-2-5-5-5-10z"/><circle cx="27" cy="28" r="2" fill="currentColor"/><circle cx="37" cy="28" r="2" fill="currentColor"/><path d="M24 40c-6 3-11 8-10 14 1 3 5 3 6 0m8-14c-3 6-4 12-1 17m9-17c3 6 4 12 1 17m3-17c6 3 11 8 10 14-1 3-5 3-6 0"/>' },
    { id: "bunny", category: "Animals", label: "Bunny", svg: '<ellipse cx="24" cy="18" rx="4.5" ry="12" transform="rotate(-10 24 18)"/><ellipse cx="40" cy="18" rx="4.5" ry="12" transform="rotate(10 40 18)"/><circle cx="32" cy="40" r="15"/><circle cx="26" cy="38" r="1.8" fill="currentColor"/><circle cx="38" cy="38" r="1.8" fill="currentColor"/><path d="M30 43l2 2 2-2m-2 2v3m-3 0c2 2 4 2 6 0"/>' },
    { id: "moth", category: "Animals", label: "Moth / Butterfly", svg: '<path d="M32 16v34m-4-34c-2-5-6-7-9-7m17 7c2-5 6-7 9-7"/><path d="M32 24C22 14 10 16 10 27c0 8 8 11 16 10-7 2-11 8-8 14 3 5 11 3 14-5"/><path d="M32 24c10-10 22-8 22 3 0 8-8 11-16 10 7 2 11 8 8 14-3 5-11 3-14-5"/><circle cx="20" cy="27" r="3"/><circle cx="44" cy="27" r="3"/>' },
    { id: "crow", category: "Animals", label: "Crow / Raven", svg: '<path d="M18 22c3-7 10-10 16-7 4 2 6 6 6 11 5 4 10 10 12 18l-14-4-8 6H20l5-10c-5-3-8-8-7-14z"/><path d="M18 20l-9 3 9 4"/><circle cx="26" cy="19" r="1.6" fill="currentColor"/><path d="M27 46l-3 10m10-10l2 10"/>' },
    { id: "snake", category: "Animals", label: "Snake", svg: '<path d="M22 14c-6 0-10 4-10 9 0 6 7 8 18 9 11 1 20 4 20 11 0 6-6 11-16 11-8 0-14-3-18-7"/><path d="M22 14c5 0 9 2 10 5-3 2-7 3-11 2"/><path d="M32 19l6-2m-2 1l4 3"/><circle cx="24" cy="16" r="1.3" fill="currentColor"/>' },
    { id: "paw", category: "Animals", label: "Paw Print", svg: '<ellipse cx="16" cy="26" rx="5" ry="7" transform="rotate(-18 16 26)"/><ellipse cx="26" cy="17" rx="5" ry="7" transform="rotate(-6 26 17)"/><ellipse cx="38" cy="17" rx="5" ry="7" transform="rotate(6 38 17)"/><ellipse cx="48" cy="26" rx="5" ry="7" transform="rotate(18 48 26)"/><path d="M32 29c-9 0-16 7-15 15 1 6 7 8 15 6 8 2 14 0 15-6 1-8-6-15-15-15z"/>' },

    // Creatures & Myth (8)
    { id: "dragon", category: "Creatures & Myth", label: "Dragon", svg: '<path d="M14 48c4-14 14-24 28-26l10-10-4 14 8 4-10 5c-2 8-8 14-16 17"/><path d="M28 28L12 16l4 14-8 6 14 2"/><path d="M36 22l4-10 4 9"/><circle cx="43" cy="26" r="1.5" fill="currentColor"/>' },
    { id: "wolf", category: "Creatures & Myth", label: "Wolf", svg: '<path d="M18 26L15 10l11 9h12l11-9-3 16 5 9-9 8-10 12-10-12-9-8 5-9z"/><path d="M24 31l5 2m11-2l-5 2m-6 8h6l-3 4z"/>' },
    { id: "fox", category: "Creatures & Myth", label: "Fox", svg: '<path d="M14 12l12 10h12l12-10-2 22-16 19-16-19-2-22z"/><path d="M16 34l16 7 16-7"/><circle cx="25" cy="31" r="1.8" fill="currentColor"/><circle cx="39" cy="31" r="1.8" fill="currentColor"/><circle cx="32" cy="49" r="2.5" fill="currentColor"/>' },
    { id: "owl", category: "Creatures & Myth", label: "Owl", svg: '<path d="M18 14l7 5h14l7-5-2 12c3 4 4 9 4 14 0 9-7 16-16 16s-16-7-16-16c0-5 1-10 4-14l-2-12z"/><circle cx="25" cy="28" r="5.5"/><circle cx="39" cy="28" r="5.5"/><circle cx="25" cy="28" r="1.8" fill="currentColor"/><circle cx="39" cy="28" r="1.8" fill="currentColor"/><path d="M30 33l2 4 2-4m-10 9c5 3 11 3 16 0"/>' },
    { id: "frog", category: "Creatures & Myth", label: "Frog", svg: '<circle cx="21" cy="22" r="6"/><circle cx="43" cy="22" r="6"/><circle cx="21" cy="21" r="2" fill="currentColor"/><circle cx="43" cy="21" r="2" fill="currentColor"/><path d="M15 26c-5 4-7 11-5 17 3 8 12 11 22 11s19-3 22-11c2-6 0-13-5-17"/><path d="M20 39c6 5 18 5 24 0"/>' },
    { id: "bat", category: "Creatures & Myth", label: "Bat", svg: '<path d="M32 22l-4-6-2 7c-7-4-14-3-20 4 4 2 7 6 7 11 5-3 10-2 13 3 2-3 4-4 6-4s4 1 6 4c3-5 8-6 13-3 0-5 3-9 7-11-6-7-13-8-20-4l-2-7-4 6z"/>' },
    { id: "jellyfish", category: "Creatures & Myth", label: "Jellyfish", svg: '<path d="M14 31c0-11 8-19 18-19s18 8 18 19c-4 2-9 2-12 0-4 2-8 2-12 0-3 2-8 2-12 0z"/><path d="M20 33c-2 8 2 14-1 22m8-21c2 9-2 15 1 23m8-23c-2 9 2 15-1 23m10-24c2 8-2 14 1 22"/>' },
    { id: "spider", category: "Creatures & Myth", label: "Spider", svg: '<circle cx="32" cy="24" r="6"/><ellipse cx="32" cy="39" rx="9" ry="11"/><path d="M26 24L12 14m14 13L10 28m16 3L11 40m15-4L15 52m23-28l14-10m-14 13l16 1m-16 3l15 9m-15-4l11 16"/>' },

    // Food & Drink (4)
    { id: "apple", category: "Food & Drink", label: "Apple", svg: '<path d="M32 20c-8-4-18 2-18 14 0 12 8 21 15 21 2 0 3-1 3-1s1 1 3 1c7 0 15-9 15-21 0-12-10-18-18-14z"/><path d="M32 20c0-6 3-10 7-12"/><path d="M33 14c-4-4-9-4-11-1 3 3 7 4 11 1z"/>' },
    { id: "cherry", category: "Food & Drink", label: "Cherry", svg: '<circle cx="21" cy="45" r="10"/><circle cx="43" cy="45" r="10"/><path d="M21 35c2-11 8-20 15-26m7 26c-1-10-3-18-7-26"/><path d="M36 9c7-1 13 2 15 7-7 2-12 0-15-7z"/>' },
    { id: "strawberry", category: "Food & Drink", label: "Strawberry", svg: '<path d="M32 56C20 50 14 36 16 25c2-7 8-10 16-10s14 3 16 10c2 11-4 25-16 31z"/><path d="M22 17l5-7 5 5 5-5 5 7m-10-7V7"/><circle cx="25" cy="28" r="1.2" fill="currentColor"/><circle cx="33" cy="26" r="1.2" fill="currentColor"/><circle cx="39" cy="30" r="1.2" fill="currentColor"/><circle cx="28" cy="37" r="1.2" fill="currentColor"/><circle cx="36" cy="39" r="1.2" fill="currentColor"/><circle cx="32" cy="46" r="1.2" fill="currentColor"/>' },
    { id: "coffee-mug", category: "Food & Drink", label: "Coffee / Tea Mug", svg: '<path d="M14 24h28v19c0 6-5 11-11 11h-6c-6 0-11-5-11-11V24z"/><path d="M42 28h5c4 0 7 3 7 7s-3 7-7 7h-5"/><path d="M22 18c0-4 3-4 3-8m8 8c0-4 3-4 3-8"/>' },

    // Clothing & Headgear (5)
    { id: "baseball-cap", category: "Clothing & Headgear", label: "Baseball Cap", svg: '<path d="M12 38c0-13 9-22 20-22s20 9 20 22"/><path d="M10 38h46c2 0 4 2 3 4-2 3-11 5-23 5H14c-3 0-4-2-4-4v-5z"/><path d="M32 16v22m-3-23h6"/>' },
    { id: "roman-helmet", category: "Clothing & Headgear", label: "Roman-Style Helmet", svg: '<path d="M18 14c8-6 22-6 30 2 4 4 6 10 6 16h-8c-2-10-10-14-20-12l-8-6z"/><path d="M18 32c0-8 6-14 14-14s14 6 14 14v10l-6 12-4-10h-8l-4 10-6-12V32z"/><path d="M18 34h28"/>' },
    { id: "necktie", category: "Clothing & Headgear", label: "Necktie", svg: '<path d="M25 10h14l-3 9h-8l-3-9z"/><path d="M28 19l-5 27 9 10 9-10-5-27"/><path d="M26 30l12 4m-13 7l13 4"/>' },
    { id: "scarf", category: "Clothing & Headgear", label: "Scarf", svg: '<rect x="14" y="14" width="36" height="14" rx="6"/><path d="M22 28v24m12-24v24m-12 0h12m-12 0v5m4-5v5m4-5v5m4-5v5"/><path d="M38 28v16h10V28m-10 16v5m5-5v5m5-5v5"/>' },
    { id: "crown", category: "Clothing & Headgear", label: "Crown", svg: '<path d="M10 46L14 20l11 11 7-15 7 15 11-11 4 26H10z"/><rect x="10" y="46" width="44" height="6" rx="2"/><circle cx="14" cy="17" r="2"/><circle cx="32" cy="13" r="2"/><circle cx="50" cy="17" r="2"/>' },

    // Objects & Tech (9)
    { id: "computer-monitor", category: "Objects & Tech", label: "Computer Monitor", svg: '<rect x="8" y="12" width="48" height="34" rx="4"/><rect x="13" y="17" width="38" height="24" rx="1"/><path d="M26 46l-3 8h18l-3-8m-19 8h26"/>' },
    { id: "computer-cursor", category: "Objects & Tech", label: "Computer Cursor", svg: '<path d="M18 10v40l10-10 7 14 6-3-7-14h14L18 10z"/>' },
    { id: "knife", category: "Objects & Tech", label: "Knife / Dagger", svg: '<path d="M52 12L26 38l-6-6 20-20h12z"/><path d="M18 30l16 16m-12-4l-10 10 4 4 10-10"/>' },
    { id: "sword", category: "Objects & Tech", label: "Sword", svg: '<path d="M32 8l5 7v26H27V15l5-7z"/><path d="M32 10v31"/><rect x="18" y="41" width="28" height="4" rx="2"/><path d="M29 45h6v9h-6z"/><circle cx="32" cy="56" r="3"/>' },
    { id: "cigarette", category: "Objects & Tech", label: "Cigarette", svg: '<rect x="8" y="38" width="42" height="10" rx="2"/><path d="M22 38v10m22-10v10"/><path d="M52 33c0-5 5-5 5-10s-5-5-5-10m-6 20c0-4 4-4 4-8"/>' },
    { id: "cue-ball", category: "Objects & Tech", label: "Billiard Cue-Ball", svg: '<circle cx="32" cy="32" r="22"/><path d="M20 22c4-5 10-7 16-6"/><circle cx="42" cy="24" r="3"/><path d="M12 16l4 2m34 26l4 2M14 48l3-3"/>' },
    { id: "spyglass", category: "Objects & Tech", label: "Spyglass", svg: '<path d="M12 46l12-12 6 6-12 12-6-6z"/><path d="M24 34l11-11 6 6-11 11"/><path d="M35 23l11-11 7 7-11 11"/><path d="M46 12l7 7"/>' },
    { id: "clown-horn", category: "Objects & Tech", label: "Clown's Horn", svg: '<circle cx="17" cy="44" r="10"/><path d="M25 38l16-14 11-10v24L32 42"/><ellipse cx="52" cy="26" rx="3" ry="12"/>' },
    { id: "cassette", category: "Objects & Tech", label: "Cassette / VHS Tape", svg: '<rect x="8" y="16" width="48" height="32" rx="4"/><rect x="15" y="23" width="34" height="13" rx="2"/><circle cx="24" cy="29.5" r="4"/><circle cx="40" cy="29.5" r="4"/><path d="M18 48l3-6h22l3 6"/>' },

    // Sky & Elements (6)
    { id: "fire-puff", category: "Sky & Elements", label: "Little Puff of Fire", svg: '<path d="M33 10c2 9-6 14-6 21 0 4 3 6 6 6 5 0 8-5 7-12 7 5 10 12 10 19 0 9-8 14-18 14s-18-6-18-16c0-10 7-17 12-23 3-3 6-6 7-9z"/><path d="M32 52c-5 0-8-3-8-8 0-4 3-7 7-10 1 4 4 6 7 6 1 3 1 5 1 6 0 4-3 6-7 6z"/>' },
    { id: "crescent-moon", category: "Sky & Elements", label: "Crescent Moon", svg: '<path d="M42 12c-12 2-20 12-18 24 2 11 12 18 23 16-8 5-19 5-27-2-10-8-11-23-2-32 6-6 16-9 24-6z"/>' },
    { id: "sun", category: "Sky & Elements", label: "Sun", svg: '<circle cx="32" cy="32" r="12"/><path d="M32 8v8m0 32v8M8 32h8m32 0h8M15 15l6 6m22 22l6 6M49 15l-6 6M21 43l-6 6"/>' },
    { id: "sparkles", category: "Sky & Elements", label: "Sparkles / Stars", svg: '<path d="M28 10l4 14 14 4-14 4-4 14-4-14-14-4 14-4 4-14z"/><path d="M48 36l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7z"/><path d="M48 12l1.5 4.5 4.5 1.5-4.5 1.5L48 24l-1.5-4.5L42 18l4.5-1.5L48 12z"/>' },
    { id: "raincloud", category: "Sky & Elements", label: "Raincloud", svg: '<path d="M18 38h28c6 0 10-4 10-9s-4-9-9-9c-1-7-7-12-15-12-7 0-13 5-14 12-5 1-9 5-9 10 0 5 4 8 9 8z"/><path d="M20 45l-3 8m12-8l-3 8m12-8l-3 8m12-8l-3 8"/>' },
    { id: "lightning", category: "Sky & Elements", label: "Lightning Bolt", svg: '<path d="M36 8L14 36h15l-4 20 25-30H34l2-18z"/>' },

    // Symbols, Myth & Fandom (9)
    { id: "angel", category: "Symbols, Myth & Fandom", label: "Angel", svg: '<ellipse cx="32" cy="11" rx="9" ry="3"/><circle cx="32" cy="21" r="5.5"/><path d="M24 54l8-24 8 24H24z"/><path d="M28 32C18 26 10 27 8 36c6 2 12 1 17-2m11-2c10-6 18-5 20 4-6 2-12 1-17-2"/>' },
    { id: "vitruvian", category: "Symbols, Myth & Fandom", label: "Vitruvian Man", svg: '<circle cx="32" cy="32" r="24"/><rect x="13" y="13" width="38" height="38"/><circle cx="32" cy="19" r="3.5"/><path d="M32 23v16m-17-12h34m-31-4l14 4 14-4M32 39l-8 14m8-14l8 14m-8-14l-13 11m13-11l13 11"/>' },
    { id: "majoras-mask", category: "Symbols, Myth & Fandom", label: "Majora's Mask", svg: '<path d="M32 54C20 46 14 34 15 24c1-8 7-11 17-5 10-6 16-3 17 5 1 10-5 22-17 30z"/><path d="M18 19l-7-7m7 12l-9-3m8 11l-7 2m26-15l7-7m-7 12l9-3m-8 11l7 2m-14-14l-3-8m3 8l3-8"/><circle cx="24" cy="29" r="4.5"/><circle cx="40" cy="29" r="4.5"/><circle cx="24" cy="29" r="1.5" fill="currentColor"/><circle cx="40" cy="29" r="1.5" fill="currentColor"/>' },
    { id: "sburb", category: "Symbols, Myth & Fandom", label: "SBURB Logo", svg: '<path d="M32 10L10 29h7v23h11V39h8v13h11V29h7L32 10z"/><rect x="20" y="29" width="9" height="8"/><rect x="35" y="29" width="9" height="8"/><rect x="20" y="40" width="9" height="8"/><rect x="35" y="40" width="9" height="8"/>' },
    { id: "heart", category: "Symbols, Myth & Fandom", label: "Heart", svg: '<path d="M32 54C16 43 10 33 10 23c0-7 5-12 12-12 5 0 8 3 10 7 2-4 5-7 10-7 7 0 12 5 12 12 0 10-6 20-22 31z"/>' },
    { id: "skull", category: "Symbols, Myth & Fandom", label: "Skull", svg: '<path d="M14 30c0-11 8-19 18-19s18 8 18 19c0 7-4 12-8 14v8H22v-8c-4-2-8-7-8-14z"/><circle cx="24" cy="31" r="4.5"/><circle cx="40" cy="31" r="4.5"/><path d="M32 37l-2.5 5h5L32 37zm-5 15v-5m5 5v-5m5 5v-5"/>' },
    { id: "eye", category: "Symbols, Myth & Fandom", label: "Eye", svg: '<path d="M8 32c6-11 15-16 24-16s18 5 24 16c-6 11-15 16-24 16S14 43 8 32z"/><circle cx="32" cy="32" r="9"/><circle cx="32" cy="32" r="3.5" fill="currentColor"/>' },
    { id: "ghost", category: "Symbols, Myth & Fandom", label: "Ghost", svg: '<path d="M16 54V28c0-10 7-18 16-18s16 8 16 18v26l-6-5-5 5-5-5-5 5-5-5-6 5z"/><circle cx="26" cy="28" r="2.5" fill="currentColor"/><circle cx="38" cy="28" r="2.5" fill="currentColor"/><ellipse cx="32" cy="36" rx="2.5" ry="3.5"/>' },
    { id: "music-note", category: "Symbols, Myth & Fandom", label: "Music Note", svg: '<path d="M24 46V16l26-6v30"/><circle cx="19" cy="46" r="6"/><circle cx="45" cy="40" r="6"/><path d="M24 24l26-6"/>' },

    // Surreal & Playful (6)
    { id: "hand-eye", category: "Surreal & Playful", label: "Hand with an Eye", svg: '<path d="M20 54V22c0-3 4-3 4 0v10V15c0-3 4-3 4 0v17V13c0-3 4-3 4 0v19V16c0-3 4-3 4 0v18l4-5c2-2 5 0 4 3l-6 14c-2 5-6 8-12 8h-6z"/><path d="M21 41c4-5 12-5 16 0-4 5-12 5-16 0z"/><circle cx="29" cy="41" r="2" fill="currentColor"/>' },
    { id: "cat-ears", category: "Surreal & Playful", label: "Floating Cat Ears", svg: '<path d="M10 44L14 16l15 18-19 10z"/><path d="M15 38l2-14 8 10"/><path d="M54 44L50 16 35 34l19 10z"/><path d="M49 38l-2-14-8 10"/>' },
    { id: "lollipop", category: "Surreal & Playful", label: "Spiral Lollipop", svg: '<circle cx="32" cy="24" r="15"/><path d="M32 24c0-3 3-4 5-2 3 2 2 7-2 9-5 2-10-2-10-7 0-7 6-11 12-10"/><path d="M32 39v18"/>' },
    { id: "rubber-duck", category: "Surreal & Playful", label: "Rubber Duck", svg: '<path d="M22 26c0-6 5-11 11-11s10 4 10 10c0 4-2 7-4 9 7 1 13 3 15 9 1 5-4 10-12 10H22c-7 0-12-4-12-10 0-5 4-9 10-9l2-8z"/><path d="M22 23l-8 2 8 3"/><circle cx="29" cy="22" r="1.6" fill="currentColor"/><path d="M26 42c6 3 13 2 17-2"/>' },
    { id: "hourglass", category: "Surreal & Playful", label: "Hourglass", svg: '<path d="M16 10h32M16 54h32M20 10c0 12 12 18 12 22s-12 10-12 22M44 10c0 12-12 18-12 22s12 10 12 22"/><path d="M24 18h16M24 50h16"/>' },
    { id: "domino", category: "Surreal & Playful", label: "Domino", svg: '<rect x="18" y="8" width="28" height="48" rx="4"/><path d="M18 32h28"/><circle cx="26" cy="17" r="2.2" fill="currentColor"/><circle cx="38" cy="24" r="2.2" fill="currentColor"/><circle cx="26" cy="40" r="2.2" fill="currentColor"/><circle cx="38" cy="40" r="2.2" fill="currentColor"/><circle cx="26" cy="48" r="2.2" fill="currentColor"/><circle cx="38" cy="48" r="2.2" fill="currentColor"/>' },

    // Gothic & Moody (6)
    { id: "spiderweb", category: "Gothic & Moody", label: "Spiderweb", svg: '<path d="M32 8v48M8 32h48M15 15l34 34M49 15L15 49"/><polygon points="32,20 40,24 44,32 40,40 32,44 24,40 20,32 24,24"/><polygon points="32,12 46,18 52,32 46,46 32,52 18,46 12,32 18,18"/>' },
    { id: "skeleton-key", category: "Gothic & Moody", label: "Antique Skeleton Key", svg: '<circle cx="22" cy="22" r="10"/><circle cx="22" cy="22" r="4"/><path d="M29 29l23 23m-8-8l-5 5m9-1l-5 5"/>' },
    { id: "thorns", category: "Gothic & Moody", label: "Thorns / Barbed Wire", svg: '<path d="M8 26c12-6 20 6 32 0s16 4 16 4M8 38c12-6 20 6 32 0s16 4 16 4"/><path d="M20 20l4 20m4-18l-8 14m22-16l4 20m4-18l-8 14"/>' },
    { id: "gothic-arch", category: "Gothic & Moody", label: "Gothic Window Arch", svg: '<path d="M16 56V30c0-10 6-18 16-22 10 4 16 12 16 22v26H16z"/><path d="M32 8v48M16 36h32"/><circle cx="32" cy="25" r="5"/>' },
    { id: "chalice", category: "Gothic & Moody", label: "Chalice", svg: '<path d="M18 12h28v10c0 9-6 15-14 15s-14-6-14-15V12z"/><path d="M32 37v15m-11 0h22"/><path d="M18 20h28"/>' },
    { id: "broken-chain", category: "Gothic & Moody", label: "Broken Chain", svg: '<rect x="10" y="34" width="18" height="10" rx="5" transform="rotate(-35 19 39)"/><rect x="36" y="18" width="18" height="10" rx="5" transform="rotate(-35 45 23)"/><path d="M28 18l2 7m8 14l2 7m-18-16l-6-2m26 10l6 2"/>' },

    // Western & Woodsy (7)
    { id: "cowboy-hat", category: "Western & Woodsy", label: "Cowboy Hat", svg: '<path d="M18 36l4-16c4 3 7 3 10 0 3 3 6 3 10 0l4 16"/><path d="M8 34c4 7 14 10 24 10s20-3 24-10c-8 4-16 4-24 4s-16 0-24-4z"/><path d="M20 32h24"/>' },
    { id: "horseshoe", category: "Western & Woodsy", label: "Horseshoe", svg: '<path d="M18 14c-6 7-8 16-6 25 2 10 10 16 20 16s18-6 20-16c2-9 0-18-6-25l-6 5c4 5 5 11 4 18-1 6-6 10-12 10s-11-4-12-10c-1-7 0-13 4-18l-6-5z"/>' },
    { id: "cactus", category: "Western & Woodsy", label: "Cactus", svg: '<path d="M28 56V14a4 4 0 0 1 8 0v42"/><path d="M28 36h-8a4 4 0 0 1-4-4v-9a3 3 0 0 1 6 0v7h6"/><path d="M36 30h8a4 4 0 0 0 4-4v-7a3 3 0 0 0-6 0v5h-6"/><path d="M20 56h24"/>' },
    { id: "pine-tree", category: "Western & Woodsy", label: "Pine Tree", svg: '<path d="M32 8L18 26h8L14 40h10L12 52h40L40 40h10L38 26h8L32 8z"/><path d="M32 52v6"/>' },
    { id: "mushroom", category: "Western & Woodsy", label: "Mushroom", svg: '<path d="M12 34c0-12 9-22 20-22s20 10 20 22H12z"/><path d="M25 34v16c0 3 3 5 7 5s7-2 7-5V34"/><circle cx="24" cy="24" r="3"/><circle cx="38" cy="21" r="2.5"/><circle cx="42" cy="29" r="2"/>' },
    { id: "acorn", category: "Western & Woodsy", label: "Acorn", svg: '<path d="M16 26c0-8 7-13 16-13s16 5 16 13H16z"/><path d="M20 26v10c0 9 5 15 12 18 7-3 12-9 12-18V26"/><path d="M32 13V8c2-1 4-1 5 0"/>' },
    { id: "antler", category: "Western & Woodsy", label: "Antler", svg: '<path d="M28 54c-10-6-16-16-18-30m6 14l-8-8m11 16l-2-14m8 22c10-6 16-16 18-30m-6 14l8-8m-11 16l2-14"/>' },

    // Ocean & Travel (6)
    { id: "seashell", category: "Ocean & Travel", label: "Seashell", svg: '<path d="M24 52h16l12-18c2-11-7-22-20-22S10 23 12 34l12 18z"/><path d="M32 12v40M23 15l5 37m13-37l-5 37M15 23l11 29m23-29L38 52"/>' },
    { id: "anchor", category: "Ocean & Travel", label: "Anchor", svg: '<circle cx="32" cy="14" r="5"/><path d="M32 19v35M22 26h20M14 38c0 10 8 16 18 16s18-6 18-16m-39 3l3-4 4 3m32 1l-3-4-4 3"/>' },
    { id: "wave", category: "Ocean & Travel", label: "Crashing Wave", svg: '<path d="M8 46c8-18 18-30 30-30 8 0 13 5 12 12-1 6-7 9-12 7-4-2-5-6-2-9"/><path d="M8 46c8 4 16 4 24 0s16-4 24 0M12 54c8 3 16 3 24 0s14-3 20 0"/>' },
    { id: "compass", category: "Ocean & Travel", label: "Compass Rose", svg: '<circle cx="32" cy="32" r="22"/><path d="M32 10l5 17 17 5-17 5-5 17-5-17-17-5 17-5 5-17z"/><circle cx="32" cy="32" r="3"/>' },
    { id: "message-bottle", category: "Ocean & Travel", label: "Message in a Bottle", svg: '<path d="M40 12l12 12-4 4-3-3-18 27c-3 4-9 4-13 0s-4-10 0-13l27-18-3-3 4-4z"/><path d="M23 39l10-10 4 4-10 10z"/>' },
    { id: "paper-plane", category: "Ocean & Travel", label: "Paper Plane", svg: '<path d="M54 12L10 29l16 7 28-24-18 28v12l8-9 10 5 0-36z"/>' },

    // Objects & Hobbies (9)
    { id: "headphones", category: "Objects & Hobbies", label: "Headphones", svg: '<path d="M12 36v-4c0-11 9-20 20-20s20 9 20 20v4"/><rect x="8" y="34" width="9" height="16" rx="4"/><rect x="47" y="34" width="9" height="16" rx="4"/>' },
    { id: "d20", category: "Objects & Hobbies", label: "D20 / Dice", svg: '<polygon points="32,8 53,20 53,44 32,56 11,44 11,20"/><polygon points="32,18 45,40 19,40"/><path d="M32 8v10M11 20l21-2m21 2l-21-2M11 44l8-4m34 4l-8-4M32 56l-13-16m13 16l13-16"/>' },
    { id: "playing-card", category: "Objects & Hobbies", label: "Playing Card", svg: '<rect x="14" y="8" width="36" height="48" rx="4"/><path d="M32 22c-3 5-9 8-9 13 0 3 2 5 5 5 2 0 3-1 4-2 1 1 2 2 4 2 3 0 5-2 5-5 0-5-6-8-9-13zm0 16v6m-3 0h6"/>' },
    { id: "flip-lighter", category: "Objects & Hobbies", label: "Flip Lighter", svg: '<rect x="18" y="28" width="24" height="26" rx="3"/><path d="M18 28L12 16l20-6 6 12"/><path d="M34 22c2-4 5-6 4-10 4 2 6 6 4 10-2 3-7 3-8 0z"/>' },
    { id: "paintbrush", category: "Objects & Hobbies", label: "Paintbrush", svg: '<path d="M50 12L26 36l4 4 24-24-4-4z"/><path d="M26 36c-6 0-10 4-11 9-1 3-3 5-6 6 5 3 13 3 18-2 3-3 3-6 3-9"/>' },
    { id: "open-book", category: "Objects & Hobbies", label: "Open Book", svg: '<path d="M32 18c-6-4-14-5-22-3v32c8-2 16-1 22 3 6-4 14-5 22-3V15c-8-2-16-1-22 3z"/><path d="M32 18v32M16 24h10m-10 7h10m12-7h10m-10 7h10"/>' },
    { id: "guitar", category: "Objects & Hobbies", label: "Guitar", svg: '<path d="M46 10l8 8-4 4-4-4-12 12c4 5 4 12-1 17-5 5-13 5-18 0-5-5-5-13 0-18 5-5 12-5 17-1l12-12-4-4 6-2z"/><circle cx="24" cy="40" r="3.5"/>' },
    { id: "floppy-disk", category: "Objects & Hobbies", label: "Floppy Disk", svg: '<path d="M12 10h34l8 8v36H12V10z"/><rect x="20" y="10" width="20" height="14"/><rect x="20" y="34" width="24" height="20"/><path d="M34 14v6"/>' },
    { id: "safety-pin", category: "Objects & Hobbies", label: "Safety Pin", svg: '<circle cx="17" cy="47" r="5"/><path d="M20 43l24-24c4-4 9-3 10 1 1 3-1 7-4 10L26 50"/><path d="M40 16l8 8"/>' }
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
        icon: "none",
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
        "Option B",
        "Cry",
        "Option A",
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
        icon: "none",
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
        "Option A",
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
        icon: "none",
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
        "Option A",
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
        icon: "none",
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
        icon: "none",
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
        icon: "none",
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
        "Option A",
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
        icon: "none",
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
        icon: "none",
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
        "Option B",
        "Option A"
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
        icon: "none",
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
        "Option A",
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
        icon: "none",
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
        icon: "none",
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
        "Option A",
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
        icon: "none",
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
        "Option A",
        "Bully someone",
        "Sleep",
        "Cry",
        "Get out of the house",
        "Get something done",
        "Option B",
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
        icon: "none",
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
        icon: "none",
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
        "Option A",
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
        icon: "none",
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
        "Option A",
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
        icon: "none",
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
        icon: "none",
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
        "Option A",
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
        icon: "none",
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
        icon: "none",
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
        "Option B",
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
        icon: "none",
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
        icon: "none",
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
    COLOR_PALETTES: COLOR_PALETTES,
    CARD_ICONS: CARD_ICONS,
    DEFAULT_ALTERS: DEFAULT_ALTERS
  };
})(window);
