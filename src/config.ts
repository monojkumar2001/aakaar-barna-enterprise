
export const BRAND = {
  name: "Aakaar Barna",
  /** small-caps wordmark in the nav / preloader */
  mark: "Aakaar Barna",
  discipline: "Interior Architecture",
  email: "studio@aakaarbarna.archi",
  city: "Milan · Paris",
  footerNote: "© 2026 Aakaar Barna (fictional) · a scroll-scrub interior template",
};

export const NAV = [
  ["Approach", "approach"],
  ["Work", "work"],
  ["Materials", "materials"],
  ["Studio", "studio"],
] as [string, string][];

/**
 * THE HERO FILM — the empty shell fills as you scroll.
 * `stages` label the four movements of the build; the stage word swaps
 * on the HUD as the room composes itself. `beats` mask through over the
 * film at fixed points of the scroll (each `at:[in,out]` is 0–1 progress).
 */
export const HERO = {
  eyebrow: "Aakaar Barna · Interior Architecture",
  /** the opening headline — the italic word is accented */
  title: ["An empty room", "is only a", "promise."],
  italic: "promise",
  sub: "Scroll, and watch a bare shell become a home — light, then structure, then the quiet life of things chosen well.",
  cue: "Compose the room",
  /** HUD label that ticks across the four movements of the build */
  stages: ["STRUCTURE", "SURFACES", "FURNITURE", "LIFE"],
  beats: [
    { at: [0.08, 0.28], lines: ["First, the light —", "and the proportion", "to hold it."] },
    { at: [0.34, 0.54], lines: ["Then the bones:", "oak, stone, the", "grain of shadow."] },
    { at: [0.6, 0.78], lines: ["At last, the life —", "the sofa, the books,", "the evening."] },
  ],
  reveal: "A home, composed.",
  revealSub: "Penthouse — 320 m² · composed in a single take",
};

/** THE MANIFESTO — fills word by word as it scrolls through centre. */
export const MANIFESTO = {
  eyebrow: "The idea",
  body: "A room is not a container. It is a mood you can walk into — proportion, light, and the quiet confidence of a few things chosen well. We design the emptiness first, then everything the emptiness deserves.",
};

/** THE APPROACH — four movements, revealed as numbered acts. */
export const APPROACH = {
  eyebrow: "The method",
  title: ["We compose", "in four", "movements."],
  steps: [
    { n: "01", name: "Listen", copy: "Before a single line, we learn how you live — the light you wake to, the friends you host, the way you want a room to make you feel." },
    { n: "02", name: "Draw", copy: "Plans, proportion, flow. We resolve the architecture — walls, ceilings, thresholds — so the space is right before it is beautiful." },
    { n: "03", name: "Material", copy: "Oak, stone, plaster, brass. We choose a palette you can touch, and detail every joint so the surfaces age into the room." },
    { n: "04", name: "Light", copy: "Layered, warm, dimmable to the hour. Light is the last material we lay — the one that turns a finished room into a lived-in one." },
  ],
};

/**
 * THE WORK — a lead project plus a grid. Each `img` is a /img/… path;
 * empty renders a labelled placeholder. Ships seeded with stills from
 * the hero film — swap in your own photography.
 */
export const WORK = {
  eyebrow: "Selected work",
  title: ["Rooms we've", "brought to life."],
  lead: {
    img: "/assets/img/project-1.jpg",
    name: "Skyline Penthouse",
    place: "Milan, IT",
    year: "2026",
    area: "320 m²",
    tag: "Full interior architecture",
  },
  grid: [
    { img: "/assets/img/project-2.jpg", name: "The Reading Salon", place: "Paris, FR", year: "2025", area: "180 m²" },
    { img: "/assets/img/project-3.jpg", name: "Garden Apartment", place: "Como, IT", year: "2025", area: "210 m²" },
    { img: "/assets/img/project-4.jpg", name: "Dusk Residence", place: "Geneva, CH", year: "2024", area: "260 m²" },
  ],
};

/**
 * THE MATERIALS — the palette. `img` optional (empty = tonal swatch).
 * Pinned horizontal strip; walk the palette as you scroll.
 */
export const MATERIALS = {
  eyebrow: "The palette",
  title: ["A house you", "can touch."],
  items: [
    { name: "European Oak", note: "Rift-sawn · oiled", img: "/assets/img/work-1.png", tone: "#a67c4f" },
    { name: "Calacatta Marble", note: "Book-matched", img: "/assets/img/work-2.png", tone: "#e7e2d8" },
    { name: "Travertine", note: "Roman · honed", img: "/assets/img/work-3.png", tone: "#cdbfa6" },
    { name: "Brushed Brass", note: "Unlacquered", img: "/assets/img/work-4.png", tone: "#b08d57" },
    { name: "Belgian Linen", note: "Natural weave", img: "/assets/img/work-5.png", tone: "#c9c0ae" },
    { name: "Smoked Glass", note: "Bronze tint", img: "/assets/img/work-6.png", tone: "#5b5147" },
  ],
};

/** THE NUMBERS — count up as they enter. */
export const STATS = {
  eyebrow: "The studio",
  items: [
    { value: 24, suffix: "", label: "Residences composed" },
    { value: 12, suffix: "", label: "Years in practice" },
    { value: 41, suffix: "k m²", label: "Space brought to life" },
    { value: 9, suffix: "", label: "Design awards" },
  ],
};

/**
 * THE CLOSE — a final furnished frame behind the invitation.
 * `img` is a still that parallaxes + slowly drifts as you scroll past.
 */
export const CLOSE = {
  eyebrow: "Begin",
  title: ["Let's compose", "yours."],
  copy: "Tell us how you want to live. We'll design the rooms that make it feel inevitable.",
  cta: "Start a project",
  contact: "studio@aakaarbarna.archi",
  img: "/assets/img/project-1.jpg", // the finished, warm-lit room
};
