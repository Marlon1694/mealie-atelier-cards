/* Mealie Atelier: zero-dependency web components for Home Assistant (version in VERSION). */
const VERSION = "0.14.1";
const MODES = [
  "dashboard",
  "today",
  "discover",
  "recipes",
  "mealplan",
  "pantry",
  "shopping",
  "family",
  "cookbook",
  "manage",
];
// Error codes whose advice differs by route: the web app server is configured through its environment.
const HOST_SPECIFIC_ERRORS = [
  "mealie_auth",
  "sync_not_activated",
  "usda_key_missing",
  "mealie_not_mealie",
  "mealie_not_found",
  "sync_not_supported",
  "sync_destination_unsupported",
  "sync_destination_missing",
];
const COLORS = ["#9dcbb2", "#e5ad92", "#a8bdef", "#d3adcd", "#d6c07d"];
// Result cap of the official Home Assistant provider; hitting it means the list may be cut off.
const NATIVE_RESULT_LIMIT = 500;
// rows "auto" lets the section grow with the content; a fixed row count made tall cards overlap the next one.
const GRID_OPTIONS = Object.freeze({ columns: 12, rows: "auto", min_columns: 4 });
// Tap and hold actions on recipe tiles of the focused recipes, today and meal plan cards.
const TILE_MODES = ["recipes", "today", "mealplan"];
const TILE_ACTIONS = [
  "open-recipe",
  "none",
  "more-info",
  "navigate",
  "url",
  "call-service",
  "perform-action",
];
const TILE_HOLD_MS = 500;
const TILE_HOLD_SLOP_PX = 10;
const DEFAULTS = {
  mode: "dashboard",
  title: "Mealie Atelier",
  theme: "auto",
  accent: "#9dcbb2",
  density: "comfortable",
  columns: 3,
  show_images: true,
  shopping_parse: true,
  keep_awake: true,
  photo_ratio: "portrait",
  print_style: "editorial",
  print_image: false,
  print_checkboxes: true,
  print_notes: true,
  print_completed: false,
  print_nutrition: false,
  entry_id: "",
  provider: "auto",
  mealie_entry_id: "",
  language: "auto",
  week_start: "monday",
  week_days: 7,
  entry_types: [],
  motion: "expressive",
  kiosk_mode: false,
  cooking_scene: "",
  cooking_media_player: "",
  cooking_volume: 0.18,
  cooking_tts_engine: "",
  mealie_url: "",
  mealie_group: "home",
};
const ICONS = {
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  "eye-off":
    '<path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.9 3.7M6.6 6.6A16 16 0 0 0 2 12s3.6 7 10 7a9.7 9.7 0 0 0 4.2-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  home: '<path d="m3 9 9-7 9 7v11a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2 13h14l2-9H6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .3 1.82l.06.06-2.88 2.88-.06-.06A1.65 1.65 0 0 0 15 19.4a1.65 1.65 0 0 0-1 1.5V21h-4v-.1a1.65 1.65 0 0 0-1-1.5 1.65 1.65 0 0 0-1.82.3l-.06.06-2.88-2.88.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.5-1H3v-4h.1a1.65 1.65 0 0 0 1.5-1 1.65 1.65 0 0 0-.3-1.82l-.06-.06L7.12 4.24l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.5V3h4v.1a1.65 1.65 0 0 0 1 1.5 1.65 1.65 0 0 0 1.82-.3l.06-.06 2.88 2.88-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.5 1h.1v4h-.1a1.65 1.65 0 0 0-1.5 1Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.8-4M4 4v5h5M4 13a8 8 0 0 0 14.8 4M20 20v-5h-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 4 13C4 5 15 3 21 3c0 6-2 17-10 17Z"/><path d="M5 21c0-7 7-13 13-15"/>',
  spark:
    '<path d="m12 3 1.7 6.3L20 11l-6.3 1.7L12 19l-1.7-6.3L4 11l6.3-1.7ZM19 18l.6 1.4L21 20l-1.4.6L19 22l-.6-1.4L17 20l1.4-.6Z"/>',
  utensils: '<path d="M4 3v7a4 4 0 0 0 8 0V3M8 3v18M19 3c-2 0-3 4-3 9h4V3h-1Zm1 9v9"/>',
  dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  external:
    '<path d="M13 5h6v6M19 5l-9 9"/><path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  edit: '<path d="M12 20h9M4 16l12-12 4 4-12 12H4v-4Z"/>',
  trash:
    '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7l0-8Z"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  moon: '<path d="M20 15.5A8 8 0 0 1 8.5 4 8 8 0 1 0 20 15.5Z"/>',
  print:
    '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6zM18 12h.01"/>',
};
// Week Dial brand mark (master: mealie-atelier/dot-github brand), shown as the app identity.
const WEEK_DIAL_MARK =
  '<svg class="week-dial" viewBox="0 0 1024 1024" width="44" height="44" aria-hidden="true" focusable="false"><path class="plate" d="M591.98 155.09C659.11 170.14 721.21 203.95 770.63 253.37C806.57 289.31 834.26 331.96 852.48 378.38L943.35 338.51C950.96 335.18 959.8 338.95 962.66 346.74C1005.82 464.46 1001.22 594.39 949.83 708.75C946.42 716.32 937.34 719.45 929.99 715.59L842.16 669.39C838.03 678.06 833.56 686.56 828.76 694.88L916.58 741.08C923.93 744.94 926.49 754.21 922.18 761.3C857.06 868.44 752.61 945.85 631.16 976.97C623.11 979.04 615 973.89 613.44 965.73L594.8 868.27C585.46 870.44 576.03 872.24 566.51 873.68L585.15 971.14C586.71 979.3 581.07 987.08 572.83 988.13C448.47 1004.02 322.82 970.62 222.76 895.07C216.13 890.06 215.1 880.51 220.51 874.2L285.08 798.86C277.58 792.92 270.28 786.67 263.22 780.12L198.64 855.46C193.23 861.77 183.63 862.21 177.68 856.42C87.71 769.1 35.49 650.04 32.17 524.7C31.95 516.4 38.78 509.64 47.07 509.93L146.24 513.45L146.24 512C146.24 502.85 146.58 493.73 147.26 484.66L48.09 481.15C39.8 480.85 33.46 473.62 34.27 465.36C46.45 340.57 106.98 225.51 202.9 144.77C209.25 139.43 218.8 140.54 223.74 147.22L282.82 226.94C290.33 220.91 298.05 215.19 305.96 209.79L246.88 130.07C241.94 123.4 243.64 113.94 250.61 109.42C355.76 41.14 483.46 16.72 606.39 41.37C614.53 43 619.61 51.17 617.47 59.19L591.98 155.09Z"/><path class="today" d="M619.57 163.42L645.31 66.59C647.44 58.56 655.9 54 663.78 56.63C782.72 96.27 881.43 180.88 938.8 292.36C942.6 299.75 939.39 308.8 931.78 312.14L840.03 352.39C818.18 307.47 787.33 267.53 749.41 235.02C711.49 202.52 667.29 178.15 619.57 163.42Z"/><path class="rim" d="M512 140C539.67 140 567.01 143.08 593.58 149.06L591.98 155.09C601.36 157.19 610.65 159.66 619.81 162.49L621.42 156.45C678.88 174.14 731.75 205.66 775.04 248.96C804.62 278.53 828.7 312.57 846.63 349.49L840.91 352C845.11 360.64 848.97 369.44 852.48 378.38L858.2 375.87C875.09 418.82 884 464.95 884 512C884 568 871.37 622.71 847.69 672.3L842.16 669.39C838.03 678.06 833.56 686.56 828.76 694.88L834.28 697.79C818.14 725.79 798.29 751.8 775.04 775.04C725.43 824.66 663.24 858.81 595.97 874.4L594.8 868.27C585.46 870.44 576.03 872.24 566.51 873.68L567.68 879.81C549.36 882.58 530.76 884 512 884C427.74 884 346.42 855.41 281.02 803.6L285.08 798.86C277.58 792.92 270.28 786.67 263.22 780.12L259.15 784.86C255.7 781.66 252.3 778.39 248.96 775.04C179.48 705.57 140.32 611.44 140 513.22L146.24 513.45L146.24 512C146.24 502.85 146.58 493.73 147.26 484.66L141.02 484.44C147.6 395.86 185.72 312.2 248.96 248.96C258.55 239.36 268.62 230.34 279.1 221.92L282.82 226.94C290.33 220.91 298.05 215.19 305.96 209.79L302.24 204.77C363.62 162.87 436.63 140 512 140ZM512 154.4C417.16 154.4 326.2 192.08 259.14 259.14C192.08 326.2 154.4 417.16 154.4 512C154.4 606.84 192.08 697.8 259.14 764.86C326.2 831.92 417.16 869.6 512 869.6C606.84 869.6 697.8 831.92 764.86 764.86C831.92 697.8 869.6 606.84 869.6 512C869.6 417.16 831.92 326.2 764.86 259.14C697.8 192.08 606.84 154.4 512 154.4Z"/><path class="glyph" d="M394.4 665.6L388.06 659.26L346.4 714.8C340.44 722.75 329.15 724.36 321.2 718.4C313.25 712.44 311.64 701.15 317.6 693.2L360.8 635.6C361.32 634.91 361.88 634.27 362.47 633.67L346.4 617.6C370.4 449.6 490.4 353.6 682.4 329.6C634.4 521.6 562.4 641.6 394.4 665.6ZM417.7 634.32C474.49 563.23 534.49 491.23 622.38 420.06C627.27 416.09 628.02 408.91 624.05 404.02C620.09 399.13 612.91 398.38 608.02 402.35C518.31 475.17 458.31 547.17 399.9 620.08C395.96 624.99 396.76 632.17 401.68 636.1C406.59 640.03 413.77 639.24 417.7 634.32Z"/></svg>';
const icon = (name, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;
/** A plain http(s) origin without credentials, path, query or trailing slash, else "" (no link). */
const mealieOrigin = (value) => {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value.trim());
    const plain =
      url.pathname === "/" && !url.search && !url.hash && !url.username && !url.password;
    return /^https?:$/.test(url.protocol) && plain ? url.origin : "";
  } catch {
    return "";
  }
};
const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const colorOk = (v) => /^#[0-9a-fA-F]{6}$/.test(v || "");
// Text on accent fills: whichever of the two inks has the higher WCAG contrast against the accent.
const accentInk = (hex, mix = 0) => {
  // `mix` darkens the fill towards the light theme's brand shade (color-mix(accent 88%, #14201a)).
  const [r, g, b] = [1, 3, 5].map((i, k) => {
    const base = parseInt(hex.slice(i, i + 2), 16);
    const c = (base * (1 - mix) + [0x14, 0x20, 0x1a][k] * mix) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (lum + 0.05) >= (lum + 0.05) / 0.0632 ? "#fffdfa" : "#12221b";
};
/* ATELIER_TINT */
const imageOk = (v) =>
  typeof v === "string" &&
  (v.startsWith("/api/mealie_atelier/image/") ||
    v.startsWith("/api/mealie_atelier/recipe_asset/") ||
    v.startsWith("/api/image/") ||
    /^\/api\/recipe-asset\/[A-Za-z0-9_-]{1,150}\/[A-Za-z0-9][A-Za-z0-9._-]{0,119}$/.test(v) ||
    /^\.\.?\/(food|photos)\/[a-z0-9-]+\.webp$/.test(v))
    ? v
    : "";
/** Where an open recipe or cooking dialog is remembered, so a reload (a phone that locked) can bring it back. */
const RESUME_KEY = "mealie-atelier:open-recipe";
/** A remembered dialog older than this is not brought back: that meal is over. */
const RESUME_MAX_AGE_MS = 3 * 60 * 60 * 1000;
/** The parts of the recipe and cooking dialogs that scroll, depending on layout. */
const RESUME_SCROLLERS = [".modal", ".modal > .modal-content", ".cook-content"];
/** Width of the fade and of the scroll padding at the phone rail edges, in px (see the CSS). */
const NAV_EDGE = 12;
const asArray = (v) => (Array.isArray(v) ? v : []);
/** Nearest scrolling ancestor across shadow roots; the document scroller when none is set. */
function scrollParent(node) {
  for (let el = node.parentNode || node.host; el; el = el.parentNode || el.host) {
    if (!(el instanceof Element)) continue;
    const { overflowY } = getComputedStyle(el);
    if (/(auto|scroll)/.test(overflowY) && el.scrollHeight > el.clientHeight) return el;
  }
  return document.scrollingElement;
}
const dateYmd = (d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
const addDays = (d, n) => {
  const a = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  return a;
};
const monday = (day) => addDays(day, -(day.getDay() + 6) % 7);
/* ATELIER_WEEK_RANGE */
const tidy = (s, len = 250) =>
  String(s || "")
    .trim()
    .slice(0, len);
/* ATELIER_I18N */

const STYLE = `<style>
/* CSS COMPILED FROM src/ BY BUILD */
</style>`;
// Every fetch signs image URLs anew (a 2 h signature). Reusing the first one per recipe photo keeps
// re-renders on the browser cache instead of reloading every photo; a new photo changes `image`.
const IMAGE_SRC_TTL = 90 * 60 * 1000;
const imageSrcCache = new Map();
function stableImageSrc(recipe) {
  const src = imageOk(recipe?.imageUrl);
  if (!src || !recipe?.image) return src;
  // The signed path names the entry and the recipe; the photo hash changes with a new photo.
  const key = `${src.split("?")[0]}:${recipe.image}`;
  const now = Date.now();
  const hit = imageSrcCache.get(key);
  if (hit && now - hit.at < IMAGE_SRC_TTL) return hit.src;
  if (imageSrcCache.size > 2000) imageSrcCache.clear();
  imageSrcCache.set(key, { src, at: now });
  return src;
}
// Photos of the few meals on the Today view and the hero load eagerly, so no grey box shows while
// scrolling to them; long lists stay lazy.
function recipeImage(recipe, cls = "", eager = false) {
  const src = stableImageSrc(recipe);
  return src
    ? `<img class="${cls}" src="${esc(src)}" loading="${eager ? "eager" : "lazy"}" alt="">`
    : "";
}
function mealName(entry) {
  return entry?.recipe?.name || entry?.title || entry?.text || "";
}
/**
 * A version 4 UUID. crypto.randomUUID() exists only in secure contexts, so on a dashboard opened over
 * plain http:// (common on a home LAN or through a VPN) the timer start threw and the offline queue
 * stayed off. crypto.getRandomValues() is available in every context.
 */
function uuidV4() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
/** Mealie's frac.js: the closest fraction of x with a denominator up to `limit`, as [whole, numerator, denominator]. */
function mealieFraction(x, limit) {
  let n1 = Math.floor(x);
  let d1 = 1;
  let n2 = n1 + 1;
  let d2 = 1;
  if (x !== n1) {
    while (d1 <= limit && d2 <= limit) {
      const m = (n1 + n2) / (d1 + d2);
      if (x === m) {
        if (d1 + d2 <= limit) {
          d1 += d2;
          n1 += n2;
          d2 = limit + 1;
        } else if (d1 > d2) d2 = limit + 1;
        else d1 = limit + 1;
        break;
      } else if (x < m) {
        n2 += n1;
        d2 += d1;
      } else {
        n1 += n2;
        d1 += d2;
      }
    }
  }
  if (d1 > limit) {
    d1 = d2;
    n1 = n2;
  }
  const whole = Math.floor(n1 / d1);
  return [whole, n1 - whole * d1, d1];
}
/**
 * The text of a structured shopping item as Mealie's shopping list page shows it. Source, Mealie v3.32.0
 * (the page renders RecipeIngredientListItem.vue, which calls useParsedIngredientText):
 * frontend/app/composables/recipes/use-recipe-ingredients.ts (quantity, unit and food rules, DECIMAL_PRECISION 3,
 * FRAC_MIN_DENOM 10), frontend/app/composables/recipes/use-fraction.ts (frac), mealie/lang/locale_config.py
 * (plural_food_handling: default always, en-GB and en-US without-unit). The backend `display` of
 * mealie/schema/recipe/recipe_ingredient.py is not used by the page: the server fills it with its own default
 * locale, which is why it reads "175 Gramm Nudel".
 * Rules: unit only when quantity is not 0; unit plural above 1; food plural never at 1 or less, else
 * German always and English only without a unit; decimal quantity when the unit is not a fraction unit,
 * mixed fraction otherwise (also without a unit). Null for a free text item (no food, and no unit with a note).
 */
function shoppingItemText(item, language) {
  const parts = shoppingItemParts(item, language);
  return parts ? [parts.amount, parts.food, parts.note].filter(Boolean).join(" ").trim() : null;
}
/**
 * The pieces of shoppingItemText: `amount` (quantity and unit, may be empty), `food` (plural aware, may be
 * empty when there is a unit and a note but no food) and `note`. Null for a free text item.
 */
function shoppingItemParts(item, language) {
  const { food, unit } = item || {};
  if (!food && !(unit && item.note)) return null;
  const quantity = Number(item.quantity) || 0;
  let qty = "";
  if (quantity > 0) {
    if (unit && !unit.fraction) {
      qty = quantity >= 0.001 ? String(Number(quantity.toPrecision(3))) : "< 0.001";
    } else {
      const [whole, num, den] = quantity >= 0.1 ? mealieFraction(quantity, 10) : [0, 1, 10];
      qty = `${whole > 0 ? whole : ""}${num > 0 ? ` ${num}/${den}` : ""}`.trim();
      if (quantity < 0.1) qty = `< ${qty}`;
    }
  }
  const pluralUnit = quantity > 1;
  const pluralFood = !(quantity && quantity <= 1) && (language === "de" || !(quantity && unit));
  let unitName = "";
  if (unit && quantity) {
    if (unit.useAbbreviation)
      unitName =
        (pluralUnit ? unit.pluralAbbreviation || unit.abbreviation : unit.abbreviation) || "";
    if (!unitName) unitName = (pluralUnit ? unit.pluralName || unit.name : unit.name) || "";
  }
  const name = food ? (pluralFood ? food.pluralName || food.name : food.name) || "" : "";
  return {
    amount: [qty, unitName].filter(Boolean).join(" "),
    food: name,
    note: item.note || "",
  };
}
function ingredientName(row) {
  return (
    row?.display ||
    row?.originalText ||
    [row?.quantity || "", row?.unit?.name || "", row?.food?.name || "", row?.note || ""]
      .filter(Boolean)
      .join(" ")
      .trim()
  );
}
/** Escapes text and turns plain http(s) URLs into safe external links (matched on the raw text). */
function linkify(text) {
  const raw = String(text ?? "");
  let out = "",
    last = 0;
  for (const match of raw.matchAll(/https?:\/\/[^\s<>"']+/g)) {
    const url = match[0].replace(/[.,;:!?)\]]+$/, "");
    out += `${esc(raw.slice(last, match.index))}<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url)}</a>`;
    last = match.index + url.length;
  }
  return out + esc(raw.slice(last));
}
function instructionText(row) {
  return typeof row === "string" ? row : row?.text || "";
}
/** Plain text for print and paper previews: drops the Markdown markers, keeps link targets as "label (url)". */
function plainMarkdown(text) {
  return String(text ?? "")
    .replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s()<>"']+)\)/g, "$1 ($2)")
    .replace(/\*\*([^*\n]+?)\*\*/g, "$1")
    .replace(/(?<![\w*])\*([^*\s][^*\n]*?)\*(?![\w*])/g, "$1")
    .replace(/(?<!\w)_([^_\s][^_\n]*?)_(?!\w)/g, "$1");
}
function instructionImages(row) {
  return asArray(row?.imageUrls).map(imageOk).filter(Boolean);
}
function dayString(locale, day, opts) {
  return new Intl.DateTimeFormat(locale, opts).format(day);
}

/** Dedicated print documents. No token/credentials or arbitrary HTML from Mealie is interpolated. */
/* ATELIER_PRINT_DOCUMENT */

/** Copy the attributes of `fresh` onto `live`, touching only what differs. */
function syncAttributes(live, fresh) {
  for (const attr of [...live.attributes])
    if (!fresh.hasAttribute(attr.name)) live.removeAttribute(attr.name);
  for (const attr of [...fresh.attributes])
    if (live.getAttribute(attr.name) !== attr.value) live.setAttribute(attr.name, attr.value);
}
/**
 * Make the live subtree equal to the freshly built one while keeping every node that can stay.
 * Images keep their element (no reload or blank frame), the progress fill keeps its element
 * (its width transition runs), timers keep their animation phase and focus stays where it is.
 */
function morphElement(live, fresh) {
  syncAttributes(live, fresh);
  if (live.nodeName === "INPUT") {
    if (live.checked !== fresh.checked) live.checked = fresh.checked;
    if (live.value !== fresh.value) live.value = fresh.value;
  }
  const liveKids = [...live.childNodes];
  const freshKids = [...fresh.childNodes];
  freshKids.forEach((next, i) => {
    const current = liveKids[i];
    if (!current) live.appendChild(next);
    else if (current.nodeType !== next.nodeType || current.nodeName !== next.nodeName)
      current.replaceWith(next);
    else if (current.nodeType === 1) morphElement(current, next);
    else if (current.data !== next.data) current.data = next.data;
  });
  for (const extra of liveKids.slice(freshKids.length)) extra.remove();
}
class MealieAtelierCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("mealie-atelier-card-editor");
  }
  static getStubConfig() {
    return {
      mode: "dashboard",
      theme: "auto",
      accent: DEFAULTS.accent,
      columns: 3,
    };
  }
  static getGridOptions() {
    return { ...GRID_OPTIONS };
  }
  // Home Assistant reads the grid options from the card instance, not the class.
  getGridOptions() {
    return { ...GRID_OPTIONS };
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = { ...DEFAULTS };
    this._hass = null;
    this._didLoad = false;
    this._view = "dashboard";
    this._data = { recipes: null, mealplan: null, shopping: null, metadata: null };
    this._query = "";
    this._page = 1;
    this._activeList = "";
    this._weekStart = monday(new Date());
    this._modal = null;
    this._detail = null;
    this._cookIndex = 0;
    this._checkedSteps = new Set();
    this._checkedIngredients = new Set();
    this._busy = false;
    this._error = "";
    this._toast = "";
    this._toastKind = "status";
    this._toastAction = null;
    /** Text of the polite live region inside the cooking dialog (timer started). */
    this._timerAnnouncement = "";
    this._providerTruncated = false;
    this._wakeLock = AtelierWakeLock.create();
    /** The remembered-dialog entry this card last wrote ("" when it holds none), so it never erases another card's. */
    this._recipeRemembered = "";
    this._boundVisibility = () => {
      if (document.visibilityState === "visible") this._wakeLock.resume();
      // The screen goes off: note the open recipe with its scroll, in case the page is discarded.
      else this._recipeRemember({ hidden: true });
    };
    this._settings = false;
    this._local = {};
    this._status = null;
    this._searchTimer = null;
    this._focusSearch = false;
    this._nutrition = null;
    this._timerHandle = null;
    this._timers = [];
    this._journal = {};
    this._boundClick = this._handleClick.bind(this);
    this._boundSubmit = this._handleSubmit.bind(this);
    this._boundInput = this._handleInput.bind(this);
    // BEGIN feature B: recipe editor state and events
    this._ed = null;
    this._boundEditorFocus = (event) => this._editorFocusEvent(event);
    this._boundCookBarFocus = (event) => this._keepFocusClearOfCookBar(event.target);
    // END feature B
    this._boundImageError = (event) => {
      if (event.target?.tagName === "IMG") event.target.remove();
    };
    this._boundKeyDown = this._handleKeyDown.bind(this);
    // A press outside the cookbook panel closes it; the button and the panel handle their own.
    this._boundBookOutside = (event) => {
      if (!this._bookOpen) return;
      const path = event.composedPath?.() || [];
      const inside = [".book-panel", ".book-trigger"].some((sel) => {
        const node = this.shadowRoot.querySelector(sel);
        return node && path.includes(node);
      });
      if (!inside) this._bookSetOpen(false, "");
    };
    // Make the shortcuts work before anything in the card has focus. In Home Assistant this only
    // applies while nothing at all has focus (target is the body), so its own shortcuts and
    // every other focused element keep working.
    this._boundPageKeyDown = (event) => {
      if (!this.isConnected || event.defaultPrevented || typeof event.key !== "string") return;
      if (event.composedPath().includes(this)) return; // shadowRoot handler already handled it
      const target = event.target;
      const bare = !target || target === document.body || target === document.documentElement;
      const inHass = Boolean(this._hass?.callService);
      if (inHass) {
        if (!bare || !this.getClientRects().length) return;
      } else {
        if (document.querySelector("mealie-atelier-card") !== this) return;
        if (target?.closest?.('input,textarea,select,[contenteditable="true"]')) return;
      }
      const shortcut =
        ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") || event.key === "/";
      // With a dialog open and focus lost to the body, keep Esc, arrows and Tab working.
      const dialogKey =
        Boolean(this._modal) &&
        bare &&
        ["Escape", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Tab"].includes(event.key);
      if (shortcut || dialogKey) this._handleKeyDown(event);
    };
    this._boundPointerDown = this._handlePointerDown.bind(this);
    this._boundPointerUp = this._handlePointerUp.bind(this);
    this._tileGesture = null;
    this._tileHeld = false;
    this._boundTileDown = this._tileDown.bind(this);
    this._boundTileMove = this._tileMove.bind(this);
    this._boundTileCancel = this._tileCancel.bind(this);
    this._boundTileMenu = this._tileMenu.bind(this);
    this._drag = null;
    this._renderDeferred = false;
    this._boundDragDown = this._planDragDown.bind(this);
    this._cookGesture = null;
    this._lastRenderedView = null;
    this._lastRenderedModal = null;
    this._toastTimer = null;
    this._commandQuery = "";
    this._commandResults = [];
    this._commandTotal = 0;
    this._commandSearchTimer = null;
    this._commandSearchSeq = 0;
    try {
      this._local = JSON.parse(localStorage.getItem("mealie-atelier:design") || "{}") || {};
    } catch {
      this._local = {};
    }
    try {
      this._timers = JSON.parse(localStorage.getItem("mealie-atelier:timers") || "[]").filter(
        (x) => x?.deadline > Date.now() - 3600000,
      );
      this._timerIds = new Set(this._timers.map((x) => String(x.id)));
      this._timerWatchSince = Date.now() - 15000;
    } catch {
      this._timers = [];
    }
    try {
      this._journal = JSON.parse(localStorage.getItem("mealie-atelier:journal") || "{}") || {};
    } catch {
      this._journal = {};
    }
  }
  setConfig(config) {
    if (!config || typeof config !== "object") throw Error("Invalid card configuration");
    // Focused card types open their own view when the YAML names only the type.
    const { mode } = this.constructor.getStubConfig();
    const allowedThemes = ["auto", "light", "dark"];
    if (config.mode !== undefined && !MODES.includes(config.mode))
      throw Error(`Invalid option mode: '${config.mode}'. Allowed: ${MODES.join(", ")}`);
    if (config.theme !== undefined && !allowedThemes.includes(config.theme))
      throw Error(`Invalid option theme: '${config.theme}'. Allowed: ${allowedThemes.join(", ")}`);
    if (
      config.columns !== undefined &&
      !(Number.isInteger(Number(config.columns)) && Number(config.columns) > 0)
    )
      throw Error(`Invalid option columns: '${config.columns}'. Allowed: a positive whole number`);
    const previous = this._config;
    this._config = { ...DEFAULTS, mode, ...config };
    this._config.week_start = AtelierWeek.normalizeStart(this._config.week_start);
    this._config.week_days = AtelierWeek.normalizeDays(this._config.week_days);
    this._config.entry_types = AtelierWeek.normalizeTypes(this._config.entry_types);
    if (
      previous &&
      (previous.week_start !== this._config.week_start ||
        previous.week_days !== this._config.week_days)
    ) {
      this._weekStart = AtelierWeek.rangeStart(new Date(), this._config.week_start);
      if (this._didLoad && this.isConnected && this._providerActive !== "home_assistant")
        this._loadMealplan();
    }
    this._view = this._config.mode;
    if (this.isConnected) this._render();
  }
  // Home Assistant sets layout "panel" when the card fills a whole view; the card then drops its
  // frame and runs edge to edge.
  set layout(value) {
    const changed = this._layout !== value;
    this._layout = value;
    if (changed && this._config && this.isConnected) this._render();
  }
  get layout() {
    return this._layout;
  }
  set hass(value) {
    // BEGIN feature H: offline queue reconnect
    this._offlineOnHass(value);
    // END feature H
    const darkBefore = this._hass?.themes?.darkMode;
    const languageBefore = this._language;
    this._hass = value;
    if (this.isConnected && !this._didLoad) {
      this._didLoad = true;
      this._refresh();
    } else if (
      this.isConnected &&
      ((this._design.theme === "auto" && darkBefore !== value?.themes?.darkMode) ||
        // A live language switch re-renders everything, an open cook dialog included. The cook
        // dialog is patched in place, so its step, timers and scroll position stay.
        languageBefore !== this._language)
    )
      this._render();
  }
  /**
   * The dark theme tint for an accent: the --at-t-* declarations and a turn for the dark ink on
   * accent fills. Cached per accent, since every render asks.
   */
  _tint(accent) {
    if (this._tintCache?.accent === accent) return this._tintCache;
    const css = tintDeclarations(accent, TINT_KEYS);
    const shift = css ? tintShift(accent) : null;
    const toHex = (rgb) =>
      `#${rgb
        .split(", ")
        .map((v) => Number(v).toString(16).padStart(2, "0"))
        .join("")}`;
    const ink = (hex) =>
      shift && hex === "#12221b" ? toHex(tintColor(hexToRgb(hex), shift)) : hex;
    this._tintCache = { accent, css, ink };
    return this._tintCache;
  }
  /** Tells the web app shell when the theme, accent or tint changed, so its page can follow. */
  _announcePalette(theme, accent, css) {
    const signature = `${theme}|${accent}|${css}`;
    if (this._paletteSignature === signature) return;
    this._paletteSignature = signature;
    this._palette = { theme, accent, tint: css };
    // Only the web app has a page to paint; Home Assistant draws its own around the card.
    if (!this.hasAttribute?.("data-web-app")) return;
    this.dispatchEvent(
      new CustomEvent("mealie-atelier-palette-change", {
        detail: this._palette,
        bubbles: true,
        composed: true,
      }),
    );
  }
  /** Resolves the configured theme ("auto" follows the Home Assistant light or dark mode). */
  _resolvedTheme(theme) {
    if (theme === "light" || theme === "dark") return theme;
    const darkMode = this._hass?.themes?.darkMode;
    if (typeof darkMode === "boolean") return darkMode ? "dark" : "light";
    // Outside Home Assistant (standalone web app) follow the system colour scheme.
    const query =
      typeof window !== "undefined" ? window.matchMedia?.("(prefers-color-scheme: light)") : null;
    return query?.matches ? "light" : "dark";
  }
  connectedCallback() {
    this.shadowRoot.addEventListener("click", this._boundClick);
    this.shadowRoot.addEventListener("submit", this._boundSubmit);
    this.shadowRoot.addEventListener("input", this._boundInput);
    // BEGIN feature B: recipe editor events
    this.shadowRoot.addEventListener("change", this._boundEditorFocus);
    this.shadowRoot.addEventListener("focusout", this._boundEditorFocus);
    // END feature B
    this.shadowRoot.addEventListener("keydown", this._boundKeyDown);
    document.addEventListener("keydown", this._boundPageKeyDown);
    document.addEventListener("pointerdown", this._boundBookOutside);
    document.addEventListener("visibilitychange", this._boundVisibility);
    this.shadowRoot.addEventListener("pointerdown", this._boundPointerDown, { passive: true });
    this.shadowRoot.addEventListener("pointerup", this._boundPointerUp, { passive: true });
    this.shadowRoot.addEventListener("pointerdown", this._boundTileDown, { passive: true });
    this.shadowRoot.addEventListener("pointermove", this._boundTileMove, { passive: true });
    this.shadowRoot.addEventListener("pointerup", this._boundTileCancel, { passive: true });
    this.shadowRoot.addEventListener("pointercancel", this._boundTileCancel, { passive: true });
    this.shadowRoot.addEventListener("scroll", this._boundTileCancel, {
      capture: true,
      passive: true,
    });
    this.shadowRoot.addEventListener("contextmenu", this._boundTileMenu);
    this.shadowRoot.addEventListener("pointerdown", this._boundDragDown);
    window.addEventListener?.("scroll", this._boundTileCancel, { capture: true, passive: true });
    this.shadowRoot.addEventListener("error", this._boundImageError, true);
    this.shadowRoot.addEventListener("focusin", this._boundCookBarFocus);
    // Theme auto outside Home Assistant follows the system colour scheme live.
    this._schemeQuery =
      typeof window !== "undefined" ? window.matchMedia?.("(prefers-color-scheme: light)") : null;
    this._boundScheme = () => {
      if (this._design.theme === "auto" && this._resolvedTheme("auto") !== this._lastRenderedTheme)
        this._render();
    };
    this._schemeQuery?.addEventListener?.("change", this._boundScheme);
    this._render();
    this._timerHandle = setInterval(() => this._tickTimers(), 1000);
    // BEGIN feature H: offline queue replay on connect
    this._offlineAttach();
    // END feature H
    if (this._hass && !this._didLoad) {
      this._didLoad = true;
      this._refresh();
    }
  }
  disconnectedCallback() {
    this._unwatchModalBar();
    this._unwatchStepSizing();
    // BEGIN feature H: offline queue listener
    this._offlineDetach();
    // END feature H
    this.shadowRoot.removeEventListener("click", this._boundClick);
    this.shadowRoot.removeEventListener("submit", this._boundSubmit);
    this.shadowRoot.removeEventListener("input", this._boundInput);
    // BEGIN feature B: recipe editor events
    this.shadowRoot.removeEventListener("change", this._boundEditorFocus);
    this.shadowRoot.removeEventListener("focusout", this._boundEditorFocus);
    clearTimeout(this._ed?.comboTimer);
    // END feature B
    this.shadowRoot.removeEventListener("keydown", this._boundKeyDown);
    document.removeEventListener("keydown", this._boundPageKeyDown);
    document.removeEventListener("pointerdown", this._boundBookOutside);
    document.removeEventListener("visibilitychange", this._boundVisibility);
    // Leaving the view with a dialog open is navigation, not a reload (a reload never gets here): forget it.
    // The next render writes it again if this element is connected with its dialog still open.
    // While the page is hidden it is not navigation: Home Assistant takes the panel out of the page after
    // five minutes in the background and puts it back on wake, and the page may be discarded meanwhile.
    if (this._recipeRemembered && document.visibilityState !== "hidden") {
      this._recipeRemembered = "";
      try {
        localStorage.removeItem(RESUME_KEY);
      } catch {}
    }
    this._schemeQuery?.removeEventListener?.("change", this._boundScheme);
    this._wakeLock.set(false);
    this.shadowRoot.removeEventListener("focusin", this._boundCookBarFocus);
    this.shadowRoot.removeEventListener("pointerdown", this._boundPointerDown);
    this.shadowRoot.removeEventListener("pointerup", this._boundPointerUp);
    this.shadowRoot.removeEventListener("pointerdown", this._boundTileDown);
    this.shadowRoot.removeEventListener("pointermove", this._boundTileMove);
    this.shadowRoot.removeEventListener("pointerup", this._boundTileCancel);
    this.shadowRoot.removeEventListener("pointercancel", this._boundTileCancel);
    this.shadowRoot.removeEventListener("scroll", this._boundTileCancel, true);
    this.shadowRoot.removeEventListener("contextmenu", this._boundTileMenu);
    this.shadowRoot.removeEventListener("pointerdown", this._boundDragDown);
    this._planDragEnd(false);
    window.removeEventListener?.("scroll", this._boundTileCancel, true);
    this._tileCancel();
    this.shadowRoot.removeEventListener("error", this._boundImageError, true);
    if (this._searchTimer) clearTimeout(this._searchTimer);
    if (this._commandSearchTimer) clearTimeout(this._commandSearchTimer);
    this._commandSearchSeq++;
    if (this._timerHandle) {
      clearInterval(this._timerHandle);
      this._timerHandle = null;
    }
    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }
  }
  getCardSize() {
    return this._view === "dashboard" ? 11 : 5;
  }
  get _language() {
    const preferred = this._local?.language || this._config.language || "auto";
    return resolveLanguage(preferred, this._hass?.language, navigator.language);
  }
  get _isApplePlatform() {
    const platform =
      navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || "";
    return /mac|iphone|ipad|ipod/i.test(platform);
  }
  /** True on touch-only devices, where a keyboard shortcut hint means nothing. */
  get _touchOnly() {
    try {
      return Boolean(window.matchMedia?.("(hover: none) and (pointer: coarse)")?.matches);
    } catch {
      return false;
    }
  }
  get _shortcutLabel() {
    return this._isApplePlatform ? "⌘K" : "Ctrl+K";
  }
  get _locale() {
    return this._language === "de" ? "de-DE" : this._language === "en" ? "en-US" : this._language;
  }
  t(key, values) {
    return translateLabel(this._language, key, values);
  }
  tp(key, count, values) {
    return translatePluralLabel(this._language, key, count, values);
  }
  get _design() {
    return { ...this._config, ...this._local };
  }
  get _statusEntry() {
    const entries = asArray(this._status?.entries);
    return entries.find((x) => x.entry_id === this._config.entry_id) || entries[0];
  }
  /** Address of a recipe in the Mealie web UI; the card's own config beats what the web app supplies. */
  _mealieRecipeUrl(slug) {
    if (!slug) return "";
    const own = mealieOrigin(this._config.mealie_url);
    const entry = this._statusEntry;
    const base = own || mealieOrigin(entry?.mealie_url);
    if (!base) return "";
    const group = (own ? this._config.mealie_group : entry?.mealie_group) || "home";
    return `${base}/g/${encodeURIComponent(String(group))}/r/${encodeURIComponent(slug)}`;
  }
  get _permissions() {
    const chosen = this._statusEntry;
    // Prefer the structured permissions; an older Bridge only sends the legacy mirrors.
    const granted = chosen?.permissions && typeof chosen.permissions === "object";
    const can_admin = granted ? chosen.permissions.can_admin === true : chosen?.can_manage === true;
    return {
      can_read: granted ? chosen.permissions.can_read === true : Boolean(chosen),
      can_write: granted ? chosen.permissions.can_write === true : chosen?.can_write === true,
      can_admin,
      can_manage: can_admin,
      can_edit_ingredients:
        chosen?.can_edit_ingredients === true ||
        (can_admin && chosen?.features?.structured_ingredients === true),
      // The option state itself, whoever asks; null when the host does not report it.
      ingredient_edits_enabled:
        typeof chosen?.permissions?.ingredient_edits_enabled === "boolean"
          ? chosen.permissions.ingredient_edits_enabled
          : null,
      features: chosen?.features && typeof chosen.features === "object" ? chosen.features : {},
      limits: chosen?.limits && typeof chosen.limits === "object" ? chosen.limits : {},
    };
  }
  /** True inside the standalone web app, whose shell hands the card a hass shim with this flag. */
  get _isWebApp() {
    return this._hass?.atelierOfflineHost === true || this.hasAttribute?.("data-web-app") === true;
  }
  /** Notice for a reader: the grant lives in the HA options or in the web app's account role. */
  get _noWriteGrantText() {
    return this.t(this._isWebApp ? "uiNoWriteGrantWeb" : "uiNoWriteGrant");
  }
  /** The user may view the kitchen but holds no write grant (the kitchen itself is not read-only). */
  /** Ticking works with a write grant, or through the built-in integration's todo lists. */
  get _canTickShopping() {
    return this._providerActive === "home_assistant" || this._permissions.can_write;
  }
  get _noWriteGrant() {
    const p = this._permissions;
    return (
      Boolean(this._statusEntry?.permissions) &&
      p.can_read &&
      !p.can_write &&
      this._statusEntry.read_only !== true
    );
  }
  /** Personal journal notes need a loaded status that is not read-only; a shared journal needs write access. */
  get _canJournal() {
    const status = this._statusEntry;
    if (!status || status.read_only === true) return false;
    return status.features?.shared_journal !== true || this._permissions.can_write;
  }
  /** Maps a WebSocket or bridge error to its translated `err*` text (contract 0.1). */
  _errorText(err) {
    const code = typeof err?.code === "string" ? err.code : "";
    if (/^[a-z][a-z0-9_]*$/.test(code)) {
      // The Mealie token and the USDA key live in the server environment of the web app, not in a settings screen.
      const hostCode = this._isWebApp && HOST_SPECIFIC_ERRORS.includes(code) ? code + "_web" : code;
      const key = "err" + hostCode.replace(/(?:^|_)([a-z0-9])/g, (_, c) => c.toUpperCase());
      const text = this.t(key);
      if (text && text !== key) return text;
    }
    return err?.message || this.t("error");
  }
  /**
   * Nutrition lab errors. The Bridge and the web app raise most validation problems as a bare
   * `invalid_request` with an English message and no code of their own. Known messages are mapped to
   * their translated `err*` text (compatibility with hosts that predate dedicated codes). Any other
   * message is shown as is only in English; other languages get the translated generic text, never
   * English text inside a translated card.
   */
  _nutritionErrorText(err) {
    if (err?.code === "invalid_request" && typeof err.message === "string" && err.message.trim()) {
      const known = [
        [/recipe changed since preview/i, "recipe_changed"],
        [/valid serving count/i, "recipe_servings_invalid"],
        [
          /incomplete basic nutritional information|missing essential nutrition data/i,
          "usda_food_incomplete",
        ],
        [/USDA (?:FoodData Central )?API key is not configured/i, "usda_key_missing"],
        [/search query must contain|invalid food search query/i, "nutrition_query_invalid"],
        [
          /choose a USDA food|grams must be confirmed|confirm grams and a USDA match|match each recipe ingredient/i,
          "nutrition_match_required",
        ],
      ].find(([pattern]) => pattern.test(err.message));
      if (known) return this._errorText({ code: known[1] });
      if (this._language === "en") return err.message;
    }
    return this._errorText(err);
  }
  /** An error text that always ends like a sentence, for templates that append more text. */
  _errorSentence(err) {
    const text = String(this._errorText(err)).trim();
    return /[.!?]$/.test(text) ? text : `${text}.`;
  }
  /** True for a failed network request (fetch TypeError or a browser that is offline). */
  _isNetworkFailure(err) {
    return (
      (typeof navigator !== "undefined" && navigator.onLine === false) ||
      /failed to fetch|networkerror|load failed/i.test(String(err?.message || ""))
    );
  }
  /** True when the current view has something worth printing (no empty PDF offered). */
  _printable() {
    if (this._view === "mealplan") return asArray(this._data.mealplan).length > 0;
    if (this._view !== "shopping") return false;
    const items = asArray(this._data.shopping?.items);
    return this._activeList
      ? items.some((i) => String(i.shoppingListId) === this._activeList)
      : items.length > 0;
  }
  /** True when the bridge or built-in Mealie integration is missing altogether. */
  get _setupMissing() {
    return this._errorCode === "not_configured";
  }
  /** After a refused write the grant may have changed: re-read the status once and re-render. */
  async _recoverPermissions(err) {
    if (!["write_not_permitted", "unauthorized"].includes(err?.code) || this._recovering) return;
    this._recovering = true;
    try {
      this._status = await this._ws("status");
    } catch {
      // Keep the previous status; the error text already told the user what happened.
    } finally {
      this._recovering = false;
    }
    this._render();
  }
  async _ws(type, opts = {}) {
    if (this._providerActive === "home_assistant") {
      if (type === "recipes") return this._nativeRecipes(opts.search || "");
      if (type === "recipe") return this._nativeRecipe(opts.slug || opts.recipe_id || "");
      if (type === "mealplan") return this._nativeMealplan(opts.start, opts.end);
      if (type === "shopping") return this._nativeShopping();
      throw new Error(this.t("uiThisFeatureRequiresMealieAtelierBridge"));
    }
    if (!this._hass || typeof this._hass.callWS !== "function")
      throw new Error(this.t(this._isWebApp ? "uiWebAppNotReady" : "uiHomeAssistantNotReady"));
    // Status covers every Bridge entry, so it never carries an entry_id.
    const entry_id = type === "status" ? undefined : this._config.entry_id || undefined;
    return this._hass.callWS({
      type: `mealie_atelier/${type}`,
      ...(entry_id ? { entry_id } : {}),
      ...opts,
    });
  }
  get _nativeMealieEntryIds() {
    const entities = Object.values(this._hass?.entities || {});
    return [
      ...new Set(
        entities
          .filter((entity) => entity?.platform === "mealie" && entity.config_entry_id)
          .map((entity) => entity.config_entry_id),
      ),
    ];
  }
  get _hasNativeMealie() {
    return Boolean(
      this._hass?.services?.mealie?.get_recipes &&
        this._hass?.services?.mealie?.get_recipe &&
        this._nativeMealieEntryIds.length,
    );
  }
  async _nativeAction(action, data = {}) {
    if (!this._hasNativeMealie)
      throw new Error(this.t("uiHomeAssistantSMealieIntegrationWithRecipeSearchIsUnavailable"));
    const config_entry_id = this._config.mealie_entry_id || this._nativeMealieEntryIds[0];
    if (!this._nativeMealieEntryIds.includes(config_entry_id))
      throw new Error(this.t("uiChooseAValidMealieInstance"));
    return this._hass.callService(
      "mealie",
      action,
      { config_entry_id, ...data },
      undefined,
      false,
      true,
    );
  }
  /** Meal plan from the built-in integration; an older integration without the service shows an empty plan. */
  async _nativeMealplan(start, end) {
    if (!this._hass?.services?.mealie?.get_mealplan || !this._hasNativeMealie) return [];
    const response = this._nativePayload(
      await this._nativeAction("get_mealplan", { start_date: start, end_date: end }),
      "get_mealplan",
    );
    return mapNativeMealplan(response);
  }
  /** Shopping lists from the todo entities of the built-in integration; none means an empty view. */
  async _nativeShopping() {
    const ids = nativeTodoEntityIds(this._hass?.entities);
    const responses = {};
    await Promise.all(
      ids.map(async (entityId) => {
        try {
          responses[entityId] = this._nativePayload(
            await this._hass.callService(
              "todo",
              "get_items",
              {},
              { entity_id: entityId },
              false,
              true,
            ),
            "get_items",
          )?.[entityId];
        } catch {
          // One unreadable list must not hide the others.
        }
      }),
    );
    return mapNativeShopping(ids, this._hass?.states, responses);
  }
  /** The only native write: tick a todo item on or off. */
  async _nativeShoppingToggle(uid, checked) {
    const item = asArray(this._data.shopping?.items).find((x) => String(x.id) === String(uid));
    if (!item) return;
    this._toast = "";
    try {
      await this._hass.callService(
        "todo",
        "update_item",
        { item: String(uid), status: checked ? "completed" : "needs_action" },
        { entity_id: item.shoppingListId },
      );
      await this._loadShopping();
      this._flash(this.t("saved"));
    } catch (err) {
      this._error = this._errorSentence(err);
      this._render();
    }
  }
  _nativePayload(response, action) {
    let value = response?.service_response || response?.response || response?.result || response;
    if (value && typeof value === "object" && !Array.isArray(value))
      value = value[`mealie.${action}`] ?? value[action] ?? value;
    return value;
  }
  _nativeRecipeShape(value) {
    const recipe = value?.recipe || value;
    if (!recipe || typeof recipe !== "object")
      throw new Error(this.t("uiHomeAssistantReturnedNoRecipe"));
    const slug = String(recipe.slug || recipe.id || recipe.recipeId || "").trim();
    return {
      ...recipe,
      id: recipe.id || slug,
      slug,
      name: recipe.name || recipe.recipeName || this.t("recipeFallback"),
      description: recipe.description || "",
      recipeInstructions: asArray(recipe.recipeInstructions || recipe.instructions),
      recipeIngredient: asArray(recipe.recipeIngredient || recipe.ingredients),
      totalTime: recipe.totalTime || "",
      recipeYieldQuantity: recipe.recipeYieldQuantity || recipe.recipeServings || 0,
      recipeYield: recipe.recipeYield || "",
      imageUrl: "",
    };
  }
  async _nativeRecipes(search = "") {
    const response = this._nativePayload(
      await this._nativeAction("get_recipes", {
        search_terms: String(search || "").slice(0, 160),
        result_limit: NATIVE_RESULT_LIMIT,
      }),
      "get_recipes",
    );
    const payload = response?.recipes ?? response;
    const rows = Array.isArray(payload) ? payload : asArray(payload?.items || payload?.data);
    const items = rows.map((row) => this._nativeRecipeShape(row)).filter((row) => row.slug);
    const total = Number(payload?.total);
    const upstreamPage = Number(payload?.page);
    const upstreamPerPage = Number(payload?.per_page ?? payload?.perPage);
    const upstreamTotalPages = Number(payload?.total_pages ?? payload?.totalPages);
    const totalCount = Number.isFinite(total) ? total : items.length;
    this._providerTruncated = rows.length >= NATIVE_RESULT_LIMIT || totalCount > items.length;
    return {
      items,
      total: totalCount,
      page: this._page || 1,
      per_page: 24,
      total_pages: Math.max(1, Math.ceil(items.length / 24)),
      provider: "home_assistant",
      upstream: {
        page: Number.isFinite(upstreamPage) ? upstreamPage : 1,
        per_page: Number.isFinite(upstreamPerPage) ? upstreamPerPage : items.length,
        total_pages: Number.isFinite(upstreamTotalPages) ? upstreamTotalPages : 1,
      },
      partial:
        totalCount > items.length ||
        (Number.isFinite(upstreamTotalPages) && upstreamTotalPages > 1) ||
        items.length >= NATIVE_RESULT_LIMIT,
    };
  }
  async _nativeRecipe(slug) {
    const response = this._nativePayload(
      await this._nativeAction("get_recipe", { recipe_id: String(slug || "").slice(0, 180) }),
      "get_recipe",
    );
    return this._nativeRecipeShape(response);
  }
  async _refreshNative() {
    this._providerActive = "home_assistant";
    this._status = { entries: [], provider: "home_assistant", read_only: true };
    this._data.metadata = null;
    this._data.recipes = await this._nativeRecipes(this._query);
    // Meal plan and shopping are optional here: a failure leaves the normal empty state.
    this._data.mealplan = await this._ws("mealplan", {
      start: dateYmd(this._weekStart),
      end: dateYmd(addDays(this._weekStart, this._planDayCount() - 1)),
    }).catch(() => null);
    this._data.shopping = await this._ws("shopping").catch(() => null);
    if (!this._activeList)
      this._activeList = String(asArray(this._data.shopping?.lists)[0]?.id || "");
    this._error = "";
    // The bridge failure that led here no longer applies: do not keep the setup state.
    this._errorCode = "";
    this._failedParts = new Set();
    this._loadFailed = false;
  }
  async _refresh() {
    if (this._busy) return;
    this._busy = true;
    this._error = "";
    this._errorCode = "";
    this._loadFailed = false;
    this._failedParts = new Set();
    this._render();
    try {
      if (this._config.provider === "home_assistant") {
        await this._refreshNative();
      } else {
        this._providerActive = "atelier";
        const calls = [
          this._ws("recipes", { page: this._page, per_page: 24, search: this._query }),
          this._ws("mealplan", {
            start: dateYmd(this._weekStart),
            end: dateYmd(addDays(this._weekStart, this._planDayCount() - 1)),
          }),
          this._ws("shopping"),
          this._ws("status"),
        ];
        const result = await Promise.allSettled(calls);
        const keys = ["recipes", "mealplan", "shopping", "status"];
        const failures = [];
        const failedErrors = [];
        result.forEach((r, i) => {
          if (r.status === "fulfilled") {
            if (keys[i] === "status") this._status = r.value;
            else this._data[keys[i]] = r.value;
          } else {
            failedErrors.push(r.reason);
            this._failedParts.add(keys[i]);
            failures.push(
              r.reason?.code
                ? this._errorText(r.reason)
                : this._isNetworkFailure(r.reason)
                  ? this.t("offline")
                  : r.reason?.message || String(r.reason),
            );
          }
        });
        if (failures.length) {
          this._error = failures[0];
          this._errorCode = failedErrors.find((e) => typeof e?.code === "string")?.code || "";
        }
        if (
          this._config.provider === "auto" &&
          result[0].status === "rejected" &&
          this._hasNativeMealie
        ) {
          await this._refreshNative();
          if (
            this._config.mealie_entry_id !== this._nativeMealieEntryIds[0] &&
            this._nativeMealieEntryIds.length === 1
          ) {
            this._config = { ...this._config, mealie_entry_id: this._nativeMealieEntryIds[0] };
            // The card has no editor methods: announce the adopted entry from the card itself.
            this.dispatchEvent(
              new CustomEvent("config-changed", {
                detail: { config: { ...this._config } },
                bubbles: true,
                composed: true,
              }),
            );
          }
        }
        if (failures.length && this._providerActive !== "home_assistant") {
          // Any failed call means the page may be incomplete: never present it as an empty library.
          this._loadFailed = this._failedParts.has("recipes");
          if (result.every((r) => r.status === "rejected")) throw failedErrors[0];
        }
        if (!this._activeList)
          this._activeList = String(asArray(this._data.shopping?.lists)[0]?.id || "");
      }
    } catch (err) {
      this._errorCode = typeof err?.code === "string" ? err.code : "";
      this._loadFailed = true;
      this._failedParts = new Set(["recipes", "mealplan", "shopping"]);
      this._error = err?.code
        ? this._errorText(err)
        : this._isNetworkFailure(err)
          ? this.t("offline")
          : err?.message || this.t("offline");
    } finally {
      this._busy = false;
      this._render();
      if (!this._recipeResumeTried && !this._loadFailed) void this._recipeResume();
      // BEGIN feature H: offline queue replay after status is known
      this._offlineReplayLater();
      // END feature H
    }
  }
  async _searchRecipes() {
    try {
      if (this._providerActive === "home_assistant") {
        this._data.recipes = await this._nativeRecipes(this._query);
      } else {
        this._data.recipes = await this._ws("recipes", {
          page: this._page,
          per_page: 24,
          search: this._query,
        });
      }
      this._loadFailed = false;
      this._failedParts?.delete("recipes");
      this._error = "";
    } catch (err) {
      this._error = this._errorText(err);
    }
    this._render();
    if (this._focusSearch) {
      const input = this.shadowRoot.querySelector('[data-input="search"]');
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      this._focusSearch = false;
    }
  }
  async _loadShopping() {
    try {
      this._data.shopping = await this._ws("shopping");
      this._failedParts?.delete("shopping");
      this._error = "";
    } catch (err) {
      this._error = this._errorText(err);
    }
    this._render();
  }
  async _loadMealplan() {
    try {
      this._data.mealplan = await this._ws("mealplan", {
        start: dateYmd(this._weekStart),
        end: dateYmd(addDays(this._weekStart, this._planDayCount() - 1)),
      });
      this._failedParts?.delete("mealplan");
      this._error = "";
    } catch (err) {
      this._error = this._errorText(err);
    }
    this._render();
  }
  // The editor and the card picker show a preview: it never says the dashboard is locked.
  _previewOnly() {
    // Home Assistant sets the `preview` property on cards shown in the editor and the picker.
    return (
      this.preview === true ||
      this._config?.preview === true ||
      this.closest?.("hui-card-preview, hui-card-options, hui-dialog-edit-card") != null
    );
  }
  _showServingsError(form) {
    const input = form?.querySelector?.('input[name="servings"]');
    if (!input?.setAttribute) return;
    input.setAttribute("aria-invalid", "true");
    const label = input.closest?.("label") || input.parentNode;
    let note = label?.querySelector?.("[data-servings-error]");
    if (!note && label) {
      note = document.createElement("span");
      note.className = "field-error";
      note.dataset.servingsError = "";
      note.id = "servings-error";
      note.setAttribute("role", "alert");
      input.insertAdjacentElement("afterend", note);
    }
    if (note) note.textContent = this.t("editorServingsInvalid");
    input.setAttribute("aria-describedby", "servings-error");
    input.scrollIntoView?.({ block: "center", behavior: "smooth" });
    input.focus?.({ preventScroll: true });
  }
  _clearServingsError(input) {
    if (input?.getAttribute?.("aria-invalid") !== "true") return;
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    input.closest?.("label")?.querySelector?.("[data-servings-error]")?.remove();
  }
  /** Inline name error of the edit form: a toast re-renders the form and would drop every typed edit. */
  _showNameError(form, key) {
    const input = form?.querySelector?.('input[name="name"]');
    if (!input?.setAttribute) return;
    input.setAttribute("aria-invalid", "true");
    const label = input.closest?.("label") || input.parentNode;
    let note = label?.querySelector?.("[data-name-error]");
    if (!note && label) {
      note = document.createElement("span");
      note.className = "field-error";
      note.dataset.nameError = "";
      note.id = "name-error";
      note.setAttribute("role", "alert");
      input.insertAdjacentElement("afterend", note);
    }
    if (note) note.textContent = this.t(key);
    input.setAttribute("aria-describedby", "name-error");
    input.scrollIntoView?.({ block: "center", behavior: "smooth" });
    input.focus?.({ preventScroll: true });
  }
  _clearNameError(input) {
    if (input?.getAttribute?.("aria-invalid") !== "true") return;
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
    input.closest?.("label")?.querySelector?.("[data-name-error]")?.remove();
  }
  /** `action` ({ label, run }) adds a button to the toast, which then stays longer. */
  _flash(text, kind = "status", action = null) {
    this._toast = String(text || "").slice(0, 500);
    this._toastKind = kind;
    this._toastAction = action;
    this._render();
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(
      () => {
        this._toast = "";
        const toast = this.shadowRoot.querySelector(".toast");
        if (toast) {
          toast.classList.add("at-toast-exit");
          setTimeout(() => toast.remove(), 230);
        }
      },
      action ? 6000 : 3800,
    );
  }
  _nav() {
    return `<aside class="sidebar">
      <div class="identity"><div class="logo">${WEEK_DIAL_MARK}</div><div><strong>MEALIE<br>ATELIER</strong><span>${esc(this.t("navStudioTagline"))}</span></div></div>
      <div class="nav-label">${esc(this.t("navMenu"))}</div><nav class="nav" aria-label="${esc(this.t("navKitchenLabel"))}">
      ${MODES.filter((mode) =>
        this._providerActive === "home_assistant"
          ? mode === "recipes"
          : mode !== "manage" || this._permissions.can_manage,
      )
        .map(
          (mode) =>
            `<button class="${this._view === mode ? "active" : ""}" ${this._view === mode ? 'aria-current="page"' : ""} data-action="nav" data-value="${mode}">${icon({ dashboard: "home", today: "sun", discover: "spark", recipes: "book", mealplan: "calendar", pantry: "leaf", shopping: "cart", family: "utensils", cookbook: "print", manage: "gear" }[mode])}<span>${this.t(mode)}</span></button>`,
        )
        .join("")}
      </nav><div class="sidebar-footer"><div class="tiny-leaf">${icon("spark", 17)}</div>${AtelierUI.attribution({ lead: this.t("creditMadeWith"), by: this.t("creditBy") })}<span class="atelier-version">Mealie Atelier ${VERSION}</span></div>
    </aside>`;
  }
  /**
   * Keep the active tab fully visible in the phone rail. Tabs snap to their start, so when the
   * active one is cut off the rail scrolls until it starts on that whole tab (never centred, which
   * would cut the labels on both sides). A tab that is already fully visible does not move the rail.
   */
  _revealActiveNav() {
    const rail = this.shadowRoot?.querySelector(".sidebar .nav");
    const selected = rail?.querySelector('[data-action="nav"].active');
    if (!rail || !selected) return;
    const r = rail.getBoundingClientRect(),
      a = selected.getBoundingClientRect();
    const more = rail.scrollWidth - rail.clientWidth - rail.scrollLeft > 1;
    if (a.left >= r.left - 0.5 && a.right <= r.right - (more ? NAV_EDGE : 0) + 0.5) {
      this._syncNavHints(rail);
      return;
    }
    rail.scrollLeft += a.left - r.left - NAV_EDGE;
    this._syncNavHints(rail);
  }
  /** Put the trailing rail space of the replaced rail on the new one right after a render. */
  _keepNavEndPad(pad) {
    this.shadowRoot?.querySelector(".sidebar .nav")?.style?.setProperty("--nav-end-pad", pad);
  }
  /**
   * The edge fades only show on a side where more tabs wait behind it. The end of the rail also
   * ends on a whole tab: trailing space is added so the last scroll position starts on a tab
   * (otherwise the end position would cut the tab at the left edge).
   */
  _syncNavHints(rail = this.shadowRoot?.querySelector(".sidebar .nav")) {
    if (!rail) return;
    if (rail.querySelectorAll && rail.style?.setProperty) {
      const pad = parseFloat(rail.style.getPropertyValue("--nav-end-pad")) || 0;
      const natural = rail.scrollWidth - rail.clientWidth - pad;
      let needed = 0;
      if (natural > 1) {
        const r = rail.getBoundingClientRect();
        for (const tab of rail.querySelectorAll("button")) {
          const start = tab.getBoundingClientRect().left - r.left + rail.scrollLeft - NAV_EDGE;
          if (start >= natural - 0.5) {
            needed = Math.ceil(Math.max(0, start - natural));
            break;
          }
        }
      }
      if (needed !== pad) rail.style.setProperty("--nav-end-pad", `${needed}px`);
    }
    const max = rail.scrollWidth - rail.clientWidth;
    rail.toggleAttribute?.("data-more-start", max > 1 && rail.scrollLeft > 1);
    rail.toggleAttribute?.("data-more-end", max > 1 && rail.scrollLeft < max - 1);
    this._syncNavFade(rail, max);
    if (!rail._navHintBound && rail.addEventListener) {
      rail._navHintBound = true;
      rail.addEventListener("scroll", () => this._syncNavHints(rail), { passive: true });
      if (typeof ResizeObserver === "function")
        new ResizeObserver(() => this._syncNavHints(rail)).observe(rail);
    }
  }
  /**
   * The faded right end of the rail starts where the last whole tab ends (--nav-fade is its width,
   * 12px at least). A tab that straddles the end of the rail therefore only ever shows inside the
   * fade, never as a half label in the opaque part, and the fade still tells that more tabs follow.
   * Tabs are of different widths, so no snap position keeps the right end clean for every active
   * tab; the fade follows the tabs instead.
   */
  _syncNavFade(rail, max) {
    if (!rail.style?.setProperty || !rail.getBoundingClientRect) return;
    let fade = NAV_EDGE;
    if (max > 1 && rail.scrollLeft < max - 1) {
      const r = rail.getBoundingClientRect();
      let lastWhole = 0;
      for (const tab of rail.querySelectorAll?.("button") || []) {
        const right = tab.getBoundingClientRect().right - r.left;
        if (right <= r.width + 0.5 && right > lastWhole) lastWhole = right;
      }
      fade = Math.max(NAV_EDGE, Math.ceil(r.width - lastWhole));
    }
    const value = `${fade}px`;
    if (rail.style.getPropertyValue?.("--nav-fade") !== value)
      rail.style.setProperty("--nav-fade", value);
  }
  /**
   * The Back and Next bar of the cooking dialog is pinned over the scrolling step column. A control
   * that takes focus under it (Tab, a label click) is scrolled up until it clears the bar: Safari
   * leaves a focused control where it is as long as it is inside the scroll area, even under the bar.
   */
  _keepFocusClearOfCookBar(target) {
    const bar = this.shadowRoot?.querySelector(".modal .cook-actions");
    if (!bar || !target?.getBoundingClientRect || bar.contains(target)) return;
    const box = target.getBoundingClientRect();
    const barBox = bar.getBoundingClientRect();
    if (!box.height || box.bottom <= barBox.top + 0.5 || box.top >= barBox.bottom - 0.5) return;
    for (let node = target.parentElement; node; node = node.parentElement) {
      if (typeof getComputedStyle !== "function") return;
      if (!/(auto|scroll)/.test(getComputedStyle(node).overflowY)) continue;
      if (node.scrollHeight <= node.clientHeight + 1) continue;
      node.scrollTop += Math.ceil(box.bottom - barBox.top) + 8;
      return;
    }
  }
  _topbar() {
    const touch = this._touchOnly;
    const quickLabel = touch
      ? this.t("uiOpenQuickActionsNoShortcut")
      : this.t("uiOpenQuickActions", { shortcut: this._shortcutLabel });
    return `<div class="topbar"><div class="breadcrumb">${icon("home", 14)}<span>/</span><strong>${esc(this.t(this._view))}</strong></div><div class="toolbar"><button class="command-launch" data-action="command-open" title="${esc(quickLabel)}" aria-label="${esc(quickLabel)}">${icon("search", 15)}<span class="command-caption">${this.t("uiQuickActions")}</span>${touch ? "" : `<span class="shortcut">${this._shortcutLabel}</span>`}</button><button class="icon-btn" title="${esc(this.t("refresh"))}" data-action="refresh" aria-label="${esc(this.t("refresh"))}">${icon("refresh")}</button>${this._printable() ? `<button class="icon-btn" title="${this.t("uiPrintPDF")}" data-action="print-${this._view === "shopping" ? "list" : "week"}" aria-label="${this.t("uiPrintPDF")}">${icon("print")}</button>` : ""}<button class="icon-btn" title="${esc(this.t("settings"))}" data-action="settings" aria-label="${esc(this.t("settings"))}">${icon("gear")}</button></div></div>`;
  }
  _intro(title, sub, eyebrow) {
    return AtelierUI.pageHeader({
      title,
      description: sub,
      kicker: eyebrow,
      highlight: this._view === "dashboard" ? this.t("uiEveryDay") : "",
    });
  }
  _stat(number, label, ico, target = "") {
    return AtelierUI.metric({ value: number, label, graphic: ico, target });
  }
  _stepEditRow(value = "", index = 0, id = "") {
    const row = `<div class="editor-step" data-editor-step data-step-id="${esc(id)}"><span class="step-count at-numeral">${index + 1}</span>
      <textarea data-step-text maxlength="2000" rows="2" aria-label="${this.t("uiStep")} ${index + 1}" placeholder="${this.t("uiDescribeThisStep")}">${esc(value)}</textarea>
      <div class="step-buttons"><button type="button" data-action="step-up" aria-label="${this.t("uiMoveUp")}" title="${this.t("uiMoveUp")}">↑</button><button type="button" data-action="step-down" aria-label="${this.t("uiMoveDown")}" title="${this.t("uiMoveDown")}">↓</button><button type="button" data-action="step-remove" aria-label="${this.t("uiRemoveStep")}" title="${this.t("uiRemove")}">×</button></div></div>`;
    // BEGIN feature B: step photo thumbnails inside the step row
    return row.replace(/<\/div>$/, `${this._editorStepPhotos(id)}</div>`);
    // END feature B
  }
  /** Grows every step textarea to its content so no line is cut off. */
  _autosizeSteps(root = this.shadowRoot) {
    for (const ta of root?.querySelectorAll?.("[data-step-text]") || []) {
      ta.style.height = "auto";
      if (ta.scrollHeight) ta.style.height = `${ta.scrollHeight}px`;
    }
  }
  /** Re-measures the step fields once layout, fonts and the dialog width have settled. */
  _settleStepSizing() {
    const run = () => {
      if (this._modal === "edit") this._autosizeSteps();
    };
    requestAnimationFrame(run);
    document.fonts?.ready?.then(run);
    const dialog = this.shadowRoot.querySelector(".modal");
    if (this._stepSizeTarget === dialog) return;
    this._unwatchStepSizing();
    if (dialog && typeof ResizeObserver === "function") {
      this._stepSizeTarget = dialog;
      this._stepSizeObserver = new ResizeObserver(run);
      this._stepSizeObserver.observe(dialog);
    }
  }
  _unwatchStepSizing() {
    this._stepSizeObserver?.disconnect();
    this._stepSizeObserver = null;
    this._stepSizeTarget = null;
  }
  _renumberSteps() {
    this.shadowRoot.querySelectorAll("[data-editor-step]").forEach((element, index) => {
      const count = element.querySelector(".step-count");
      const textarea = element.querySelector("textarea");
      if (count) count.textContent = String(index + 1);
      if (textarea) textarea.setAttribute("aria-label", `${this.t("uiStep")} ${index + 1}`);
    });
    this._autosizeSteps();
  }
  _persistJournal() {
    try {
      localStorage.setItem("mealie-atelier:journal", JSON.stringify(this._journal));
    } catch {}
  }
  /** Reads the shared timer list, or null when nothing was stored yet or it is unreadable. */
  _storedTimers() {
    try {
      const raw = localStorage.getItem("mealie-atelier:timers");
      if (raw === null) return null;
      const list = JSON.parse(raw);
      return Array.isArray(list) ? list.filter((x) => x && x.id !== undefined) : null;
    } catch {
      return null;
    }
  }
  /** Cards share one storage key: drop timers another card removed and pick up its alert marks. */
  _syncTimersFromStorage() {
    const stored = this._storedTimers();
    if (!stored) return false;
    const known = (this._timerIds ||= new Set());
    const byId = new Map(stored.map((x) => [String(x.id), x]));
    const before = this._timers.length;
    this._timers = this._timers.filter((x) => !known.has(String(x.id)) || byId.has(String(x.id)));
    for (const timer of this._timers) if (byId.get(String(timer.id))?.alerted) timer.alerted = true;
    return this._timers.length !== before;
  }
  _persistTimers() {
    try {
      // Keep timers (local and server-armed) that another card wrote and this one never held.
      const known = (this._timerIds ||= new Set());
      this._syncTimersFromStorage();
      const mine = new Set(this._timers.map((x) => String(x.id)));
      const foreign = (this._storedTimers() || []).filter(
        (x) =>
          x.deadline > Date.now() - 3600000 && !mine.has(String(x.id)) && !known.has(String(x.id)),
      );
      for (const id of mine) known.add(id);
      localStorage.setItem("mealie-atelier:timers", JSON.stringify([...foreign, ...this._timers]));
    } catch {}
  }
  /** Creates and resumes the audio context; call it inside a user gesture so iOS Safari allows the beep. */
  _prepareAudio() {
    try {
      const Ctx = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Ctx) return;
      this._audio ||= new Ctx();
      this._audio.resume?.();
    } catch {}
  }
  /** True once per timer across all cards on the page (the first card to ask marks it in storage). */
  _claimTimerAlert(timer) {
    if (timer.alerted) return false;
    timer.alerted = true;
    const stored = this._storedTimers();
    const entry = stored?.find((x) => String(x.id) === String(timer.id));
    if (entry?.alerted) return false;
    if (entry) {
      entry.alerted = true;
      try {
        localStorage.setItem("mealie-atelier:timers", JSON.stringify(stored));
      } catch {}
    }
    return true;
  }
  /** Toast, short beep and vibration for a timer that just finished, visible outside cooking mode. */
  _alertTimerDone(timer) {
    this._flash(this.t("uiTimerDone", { label: timer.label }), "error");
    try {
      globalThis.navigator?.vibrate?.([200, 100, 200]);
    } catch {}
    try {
      this._prepareAudio();
      const ctx = this._audio;
      if (!ctx) return;
      const osc = ctx.createOscillator(),
        gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.value = 0.15;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch {}
  }
  _tickTimers() {
    const now = Date.now();
    let finished = this._syncTimersFromStorage();
    const alerts = [];
    for (const timer of this._timers) {
      if (!timer.done && timer.deadline <= now) {
        timer.done = true;
        finished = true;
        // Alert for timers that ran out while this card was alive (even if a throttled tab ticked late),
        // not for ones that expired while the page was closed.
        if (timer.deadline >= (this._timerWatchSince ?? 0)) alerts.push(timer);
      }
    }
    if (finished) {
      this._persistTimers();
      this._render();
    }
    for (const timer of alerts) if (this._claimTimerAlert(timer)) this._alertTimerDone(timer);
    for (const span of this.shadowRoot.querySelectorAll("[data-timer-remaining]")) {
      const timer = this._timers.find((x) => String(x.id) === span.dataset.timerRemaining);
      if (timer) {
        const sec = Math.max(0, Math.ceil((timer.deadline - now) / 1000));
        span.textContent = timer.done
          ? "00:00"
          : `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
        const ring = span.closest(".cook-timer-card")?.querySelector("[data-timer-ring]");
        if (ring && timer.startedAt && timer.durationMs) {
          const progress = Math.min(
            100,
            Math.max(0, ((now - timer.startedAt) / timer.durationMs) * 100),
          );
          ring.style.setProperty("--timer-progress", `${progress.toFixed(2)}%`);
        }
      }
    }
  }
  async _openNutrition() {
    if (!this._detail) return;
    this._modal = "loading";
    this._render();
    try {
      const preview = await this._ws("nutrition_prepare", { slug: this._detail.slug });
      this._nutrition = {
        preview,
        rows: preview.ingredients.map((row) => ({ ...prepareNutritionRow(row), selected: null })),
        choices: [],
        active: -1,
        report: null,
        replaceExisting: false,
        notice: "",
        busy: false,
      };
      this._modal = "nutrition";
      this._error = "";
    } catch (error) {
      this._modal = "recipe";
      this._error = this._errorText(error);
    }
    this._render();
  }

  _render() {
    if (!this.isConnected) return;
    // A render would replace the dragged entry: wait until the drag ends.
    if (this._drag?.active) {
      this._renderDeferred = true;
      return;
    }
    // Hold the wake lock only while cook mode is open and the user keeps the toggle on.
    this._wakeLock.set(this._modal === "cook" && this._design.keep_awake !== false);
    const d = this._design,
      theme = this._resolvedTheme(d.theme);
    const configuredAccent = colorOk(d.accent) ? d.accent : DEFAULTS.accent;
    const accent =
      theme === "light" && configuredAccent.toLowerCase() === DEFAULTS.accent
        ? "#3e6b48"
        : configuredAccent;
    const rounded = d.radius === "small" ? "12px" : d.radius === "square" ? "6px" : "23px";
    // In dark mode the surfaces take the accent's hue; the default sage keeps the brand green.
    const tint = theme === "dark" ? this._tint(accent) : { css: "", ink: (hex) => hex };
    this._announcePalette(theme, accent, tint.css);
    const viewChanged = this._lastRenderedView !== this._view;
    const themeChanged = this._lastRenderedTheme && this._lastRenderedTheme !== theme;
    const modalChanged = this._lastRenderedModal !== this._modal;
    const active = this.shadowRoot.activeElement;
    if (modalChanged && this._modal && !this._lastRenderedModal && active?.dataset?.action) {
      this._modalReturn = { action: active.dataset.action, value: active.dataset.value || "" };
    }
    let restoreSelector = "";
    let restoreIndex = 0;
    let restoreCaret = null;
    if (active && active !== this.shadowRoot.host) {
      const attr = [
        "data-action",
        "data-input",
        "name",
        "data-nutri-grams",
        "data-nutri-query",
      ].find((k) => active.hasAttribute?.(k));
      if (attr) {
        const v = active.getAttribute(attr);
        if (v && /^[a-z0-9_-]+$/i.test(v)) {
          if (v === "note_title") restoreCaret = [active.selectionStart, active.selectionEnd];
          restoreSelector = `[${attr}="${v}"]`;
          restoreIndex = Math.max(
            0,
            [...this.shadowRoot.querySelectorAll(restoreSelector)].indexOf(active),
          );
        }
      }
    }
    const scrollClasses = [
      ".nav",
      ".week-grid",
      ".studio-pantry-list",
      ".studio-book-list",
      ".command-list",
      ".modal",
      // In landscape (phone or tablet) the recipe dialog splits into photo and text, and the text
      // column scrolls instead of the dialog: without it, + or − on the servings jumped to the top.
      ".modal > .modal-content",
    ];
    // The grid can appear without a view change (skeleton to data, or the "today" button).
    const gridBefore = Boolean(this.shadowRoot.querySelector(".week-grid"));
    // A newly opened dialog (a different one) starts at the top; only a re-render of the same dialog keeps its scroll.
    const scrolls = viewChanged
      ? []
      : scrollClasses
          .filter((selector) => !(modalChanged && selector.startsWith(".modal")))
          .map((selector) => {
            const el = this.shadowRoot.querySelector(selector);
            return { selector, top: el?.scrollTop || 0, left: el?.scrollLeft || 0 };
          });
    // The swapped rail starts without the trailing space of the old one: carry it over before the
    // scroll position is restored, or a rail resting at its end is clamped onto a cut tab.
    const navEndPad =
      this.shadowRoot.querySelector(".sidebar .nav")?.style?.getPropertyValue("--nav-end-pad") ||
      "";
    const motion = ["off", "balanced", "expressive"].includes(d.motion) ? d.motion : "expressive";
    if (!this._styleReady) {
      this.shadowRoot.innerHTML = STYLE;
      this._styleReady = true;
    }
    // BEGIN feature D: recipe picker lifecycle
    if (modalChanged) this._pickerSync();
    // END feature D
    const modalMarkup = this._modalHtml();
    const displayedModal = modalChanged
      ? modalMarkup
      : modalMarkup
          .replace('class="modal-backdrop"', 'class="modal-backdrop modal-stable"')
          .replace(
            'class="modal ',
            `class="modal modal-stable${this._carriesBarOn() ? " bar-on" : ""} `,
          );
    // The web app hands its status panel and page footer into the content column, so the
    // navigation can fill the screen. Home Assistant renders no slot at all.
    const webAppSlot = (name) =>
      this.hasAttribute?.("data-web-app") ? `<slot name="${name}"></slot>` : "";
    const markup = `<ha-card><div lang="${esc(this._locale)}" class="atelier ${theme} ${d.density === "compact" ? "compact" : "comfortable"} motion-${motion} provider-${this._providerActive === "home_assistant" ? "home-assistant" : "atelier"} ${d.kiosk_mode === true ? "kiosk" : ""} ${this._layout === "panel" ? "panel" : ""}" style="--at-accent:${accent};--at-accent-ink:${tint.ink(accentInk(accent))};--at-brand-ink:${tint.ink(accentInk(accent, 0.12))};--at-radius:${rounded};--at-wash:${configuredAccent};${tint.css}"><div class="shell ${this._config.mode === "dashboard" ? "" : "single"}">
      ${this._config.mode === "dashboard" ? this._nav() : ""}<main class="main">${webAppSlot("status")}${this._topbar()}
      ${this._error ? `<div class="notice error is-spaced" role="alert">${icon("bolt", 17)}<span>${esc(this._error)}</span>${this._setupMissing ? `<span class="setup-hint">${esc(this.t("uiSetupMissingHint"))} <a href="/config/integrations">${esc(this.t("uiOpenIntegrations"))}</a></span>` : ""}<button class="btn tiny" data-action="refresh">${esc(this.t(this._setupMissing ? "uiCheckAgain" : "retry"))}</button></div>` : ""}
      ${this._status && this._providerActive !== "home_assistant" && this._noWriteGrant ? `<div class="notice is-spaced" role="status">${icon("leaf", 16)} <strong>${esc(this._noWriteGrantText)}</strong></div>` : this._status && (this._statusEntry || this._providerActive === "home_assistant") && !this._error && !this._setupMissing && !this._permissions.can_write && !this._previewOnly() ? `<div class="notice is-spaced ${this._providerActive === "home_assistant" ? "is-provider-notice" : ""}" role="status">${icon("leaf", 16)} <strong>${esc(this._providerActive === "home_assistant" ? this.t("uiMealieReadOnly") : this.t("readOnly"))}</strong>${this._providerActive === "home_assistant" ? `<span class="provider-copy">${esc(this.t("uiRecipesCookingPhotosAndEditsNeedAtelierBridge"))}</span>` : ` ${esc(this.t("readOnlyHint"))}`}</div>` : ""}
      <div class="view-stage ds-page ${viewChanged ? "is-entering" : themeChanged ? "is-theme-entering" : ""}" data-view="${esc(this._view)}" role="region" aria-label="${esc(this.t(this._view))}">${this._setupMissing ? "" : this._body()}</div>
      <footer class="atelier-credit-footer">${AtelierUI.attribution({ lead: this.t("creditMadeWith"), by: this.t("creditBy") })}<span class="atelier-version">Mealie Atelier ${VERSION}</span></footer>${webAppSlot("foot")}</main></div>${displayedModal}${this._toast ? `<div class="toast${this._toastKind === "error" ? " toast-error" : ""}" role="${this._toastKind === "error" ? "alert" : "status"}" aria-live="${this._toastKind === "error" ? "assertive" : "polite"}">${icon(this._toastKind === "error" ? "bolt" : "check", 15)} ${esc(this._toast)}${this._toastAction ? ` <button class="toast-action" data-action="toast-action">${esc(this._toastAction.label)}</button>` : ""}</div>` : ""}</div></ha-card>`;
    const card = this.shadowRoot.querySelector("ha-card");
    const template = document.createElement("template");
    template.innerHTML = markup;
    // WebKit loses its scroll anchor when the card subtree is swapped and jumps the page by
    // the card's height. Nothing above the card changes here, so any drift is undone.
    const topBefore = card ? this.getBoundingClientRect().top : null;
    // Stepping through the cooking dialog patches it in place. The backdrop stays in the top
    // layer and nothing replays, so no frame can show the page behind it.
    const patched =
      !modalChanged &&
      this._modal === "cook" &&
      card &&
      this._patchCookDialog(card, template.content.firstElementChild);
    if (!patched) {
      this._cookPhotoPending = null;
      if (card) card.replaceWith(template.content.firstElementChild);
      else this.shadowRoot.appendChild(template.content.firstElementChild);
    }
    if (topBefore !== null) {
      const drift = this.getBoundingClientRect().top - topBefore;
      if (Math.abs(drift) > 1) scrollParent(this)?.scrollBy(0, drift);
    }
    // Every action button must be inert in forms unless explicitly declared a submit.
    // This fixes accidental form submissions from ingredient controls and dialog actions.
    for (const button of this.shadowRoot.querySelectorAll("button:not([type])"))
      button.type = "button";
    for (const backdrop of this.shadowRoot.querySelectorAll(".modal-backdrop"))
      this._raiseModal(backdrop);
    // The toast joins the top layer after the dialogs, so it stays readable above a backdrop.
    for (const toast of this.shadowRoot.querySelectorAll(".toast")) this._raiseModal(toast);
    this._lastRenderedView = this._view;
    this._lastRenderedTheme = theme;
    this._lastRenderedModal = this._modal;
    this._recipeRemember();
    if (navEndPad) this._keepNavEndPad(navEndPad);
    if (!viewChanged)
      for (const snap of scrolls) {
        const el = this.shadowRoot.querySelector(snap.selector);
        if (el) {
          el.scrollTop = snap.top;
          el.scrollLeft = snap.left;
        }
      }
    // After the scroll position is back: the strip is judged on the real geometry, never on the old state.
    this._watchModalBar();
    if (this._modal === "edit") {
      this._autosizeSteps();
      this._settleStepSizing();
    } else this._unwatchStepSizing();
    // On phones the navigation is swipeable: keep the active destination in sight.
    // When re-rendering a checkbox, form or timer, do not reset the user's rail position.
    // Layout can still settle after the swap (container queries, fonts), so it runs again next frame.
    const revealNow = this._revealTodayNext;
    this._revealTodayNext = false;
    const gridAppeared =
      !viewChanged && !gridBefore && Boolean(this.shadowRoot.querySelector(".week-grid"));
    this._syncNavHints();
    if (viewChanged) {
      this._revealActiveNav();
      this._revealToday();
      if (typeof requestAnimationFrame === "function")
        requestAnimationFrame(() => {
          this._revealActiveNav();
          this._revealToday();
        });
    } else if (revealNow || gridAppeared) {
      this._revealToday();
      if (typeof requestAnimationFrame === "function")
        requestAnimationFrame(() => this._revealToday());
    }
    const dialog = this.shadowRoot.querySelector('[role="dialog"]');
    const closeButton = () =>
      this.shadowRoot.querySelector('[role="dialog"] [data-action="close-modal"]');
    const openedByKeyboard = Boolean(this._modalOpenedByKeyboard);
    if (modalChanged) this._modalOpenedByKeyboard = false;
    if (modalChanged && dialog) {
      this._focusAfterRender(() => {
        const first =
          this.shadowRoot.querySelector(
            '[role="dialog"] [data-input="command-search"], [role="dialog"] [data-autofocus]',
          ) || closeButton();
        // A text field would raise the on-screen keyboard over the dialog on touch screens, so the
        // dialog itself takes focus there. Keyboard users still Tab into the first control.
        // A dialog opened from a hardware keyboard (Cmd+K, "/") keeps the field focus: that user
        // types right away, even on an iPad whose primary pointer is coarse.
        return !openedByKeyboard && this._opensTouchKeyboard(first)
          ? this.shadowRoot.querySelector('[role="dialog"]')
          : first;
      });
    } else if (modalChanged && !dialog && this._modalReturn) {
      const { action, value } = this._modalReturn;
      this._modalReturn = null;
      this._focusAfterRender(() =>
        [...this.shadowRoot.querySelectorAll("[data-action]")].find(
          (el) => el.dataset.action === action && (!value || el.dataset.value === value),
        ),
      );
    } else if (!modalChanged && restoreSelector) {
      // Preserve keyboard position after re-rendering a setting, week or checked item. The same
      // nth match is restored. When the used control is gone or disabled (Next turned into Done,
      // Back disabled on step one), focus moves to the enabled primary step button (never the
      // timer button, which comes first in the markup) and only then to the close button, so a
      // repeated Enter neither closes cooking mode nor starts timers by accident.
      this._focusAfterRender(() => {
        const el = this.shadowRoot.querySelectorAll(restoreSelector)[restoreIndex];
        if (el && !el.disabled) {
          // A new input would put the caret at the start of the typed text.
          if (restoreCaret && restoreCaret[0] != null)
            el.setSelectionRange?.(restoreCaret[0], restoreCaret[1]);
          return el;
        }
        if (!this._modal) return null;
        return (
          this.shadowRoot.querySelector(
            '[role="dialog"] .cook-actions .btn.primary:not([disabled])',
          ) || closeButton()
        );
      });
    }
    this._bookAfterRender();
  }
  /**
   * The sticky header strip of a dialog switches on in one step, when the dialog heading has scrolled under it:
   * the strip becomes opaque with its border and names the dialog by the heading's own text. No scroll-linked alpha.
   */
  _carriesBarOn() {
    const modal = this.shadowRoot.querySelector(".modal");
    return Boolean(modal?.classList.contains("bar-on") && modal.scrollTop > 0);
  }
  /** Bottom edge of el inside the scrolled content of root, from offsets (unaffected by transforms). */
  _layoutBottom(el, root) {
    let top = 0;
    for (let n = el; n && n !== root; n = n.offsetParent) {
      if (typeof n.offsetTop !== "number") return null;
      top += n.offsetTop;
      if (!n.offsetParent) return null;
    }
    return typeof el.offsetHeight === "number" ? top + el.offsetHeight : null;
  }
  /** Drops the observer and the listeners of the previous dialog element (the cook dialog keeps its element). */
  _unwatchModalBar() {
    this._modalBarObserver?.disconnect();
    this._modalBarObserver = null;
    this._cookStageObserver?.disconnect();
    this._cookStageObserver = null;
    for (const { el, type, fn } of this._modalBarListeners || [])
      el.removeEventListener?.(type, fn);
    this._modalBarListeners = [];
  }
  _watchModalBar() {
    this._unwatchModalBar();
    const modal = this.shadowRoot.querySelector(".modal");
    const strip = modal?.querySelector(":scope > .modal-bar-title");
    const heading = modal?.querySelector("h2");
    if (!modal || !strip || !heading) return;
    strip.textContent = heading.textContent.trim();
    // The strip takes over once the first piece of content has scrolled under it. That is the heading, except in the
    // cook dialog, whose progress bar sits above the step heading and would otherwise peek out at the dialog's top edge.
    const anchor = modal.querySelector("[data-bar-anchor]") || heading;
    if (typeof IntersectionObserver === "undefined") return;
    // The strip sits 20px below the dialog top (a short cook dialog moves it up, see control-refinement.css); the
    // heading is hidden once it is above the strip's lower edge.
    const stripTop =
      typeof getComputedStyle === "function" ? parseFloat(getComputedStyle(strip)?.top) : NaN;
    const edge = (Number.isFinite(stripTop) ? stripTop : 20) + (strip.offsetHeight || 48);
    // One judge for every trigger: the layout position of the heading (offsets, unaffected by the dialog's
    // entrance transform, whole pixels, so one pixel of rounding slack). The observer is only a trigger when the
    // layout cannot be read; then its entry decides.
    const settle = (entry) => {
      const bottom = this._layoutBottom(anchor, modal);
      // An anchor other than the heading (the cook progress bar) must never switch the strip on at scroll 0, where
      // short laptop windows lay it inside the strip band: nothing has scrolled under the strip yet.
      const under =
        bottom !== null
          ? bottom - (modal.scrollTop || 0) < edge - 1 &&
            (anchor === heading || modal.scrollTop > 0)
          : Boolean(
              entry &&
                !entry.isIntersecting &&
                entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? 0) + edge,
            );
      if (bottom !== null || entry) modal.classList.toggle("bar-on", under);
    };
    this._modalBarObserver = new IntersectionObserver(
      (entries) => settle(entries[entries.length - 1]),
      { root: modal, rootMargin: `-${edge}px 0px 0px 0px`, threshold: 0 },
    );
    this._modalBarObserver.observe(anchor);
    // Decide now (the observer reports asynchronously), and again when the entrance animation is over, so a
    // dialog or step that starts at scroll 0 never keeps a stale strip.
    settle();
    // The observer alone is not a reliable trigger: a heading that already sits inside the strip band at scroll 0
    // (phones) never crosses the observed edge again. So scrolling and the end of the entrance animation decide too.
    const again = () => settle();
    this._modalBarListeners = [];
    for (const [type, options] of [
      ["scroll", { passive: true }],
      ["animationend", undefined],
    ]) {
      modal.addEventListener?.(type, again, options);
      this._modalBarListeners.push({ el: modal, type, fn: again });
    }
    // The cook dialog scrolls its step column, not the dialog: once the progress bar slides under the column's top
    // edge, a cut sliver of it would show there as a stray tab, so it hides until it is fully back in view.
    const column = modal.querySelector(".cook-content");
    const track = column?.querySelector(".cook-track");
    if (column && track) {
      const peek = () =>
        track.classList.toggle(
          "is-cut",
          track.getBoundingClientRect().top < column.getBoundingClientRect().top - 0.5,
        );
      column.addEventListener?.("scroll", peek, { passive: true });
      this._modalBarListeners.push({ el: column, type: "scroll", fn: peek });
      peek();
    }
    // The step text scrolls inside its stage: a fade at the bottom edge says there is more below, and the fade is
    // gone once the end is in view. The stage also keeps a thin visible scrollbar (see control-refinement.css).
    const stage = column?.querySelector(".cook-stage");
    if (stage) {
      const more = () =>
        stage.classList.toggle(
          "has-more",
          stage.scrollHeight - stage.scrollTop - stage.clientHeight > 1,
        );
      stage.addEventListener?.("scroll", more, { passive: true });
      this._modalBarListeners.push({ el: stage, type: "scroll", fn: more });
      more();
      requestAnimationFrame?.(more);
      document.fonts?.ready?.then(more);
      if (typeof ResizeObserver === "function") {
        this._cookStageObserver = new ResizeObserver(more);
        this._cookStageObserver.observe(stage);
      }
    }
  }
  /** True when focusing the element would open the on-screen keyboard of a touch device. */
  _opensTouchKeyboard(el) {
    if (!el) return false;
    const textual =
      el.tagName === "TEXTAREA" ||
      (el.tagName === "INPUT" &&
        !/^(checkbox|radio|button|submit|reset|range|color|file|image)$/i.test(el.type || "text"));
    if (!textual) return false;
    return Boolean(globalThis.matchMedia?.("(pointer: coarse)")?.matches);
  }
  /**
   * Focus an element after the subtree was swapped. Home Assistant's own ha-card renders its
   * slot asynchronously, so the new content is not focusable (no layout box) during the render
   * call itself and a single focus() silently does nothing. Retry on the next frames until the
   * element really holds focus; a newer render cancels older attempts.
   */
  _focusAfterRender(find) {
    const token = (this._focusToken = (this._focusToken || 0) + 1);
    const attempt = (n) => {
      if (token !== this._focusToken || !this.isConnected) return;
      const el = find();
      if (!el) return;
      el.focus?.({ preventScroll: true });
      if (this.shadowRoot.activeElement === el || n >= 10) return;
      requestAnimationFrame(() => attempt(n + 1));
    };
    attempt(0);
  }
  /** The configured tap or hold action of a recipe tile; anything unusable falls back to the default. */
  _tileAction(kind) {
    const fallback = { action: kind === "tap" ? "open-recipe" : "none" };
    if (!TILE_MODES.includes(this.constructor.getStubConfig().mode)) return fallback;
    const configured = this._config?.[`${kind}_action`];
    return configured && typeof configured === "object" && TILE_ACTIONS.includes(configured.action)
      ? configured
      : fallback;
  }
  /** Runs the action for a recipe: the card's own open-recipe, or Home Assistant's hass-action event. */
  async _runTileAction(kind, slug) {
    const configured = this._tileAction(kind);
    if (configured.action === "none") return;
    if (configured.action === "open-recipe") return this._openRecipe(slug);
    const resolved = { ...configured };
    for (const key of ["navigation_path", "url_path"])
      if (typeof resolved[key] === "string")
        resolved[key] = resolved[key].replaceAll("{slug}", encodeURIComponent(slug));
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        bubbles: true,
        composed: true,
        detail: { config: { ...this._config, [`${kind}_action`]: resolved }, action: kind },
      }),
    );
  }
  _tileDown(event) {
    this._tileHeld = false;
    this._tileCancel();
    if (event.button > 0 || event.isPrimary === false) return;
    const tile = event.target?.closest?.("[data-tile]");
    const slug = tile?.dataset?.value || "";
    if (!slug || this._tileAction("hold").action === "none") return;
    this._tileGesture = {
      x: event.clientX,
      y: event.clientY,
      timer: setTimeout(() => {
        this._tileGesture = null;
        this._tileHeld = true;
        this._runTileAction("hold", slug);
      }, TILE_HOLD_MS),
    };
  }
  _tileMove(event) {
    const gesture = this._tileGesture;
    if (
      gesture &&
      Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > TILE_HOLD_SLOP_PX
    )
      this._tileCancel();
  }
  _tileCancel() {
    if (this._tileGesture) clearTimeout(this._tileGesture.timer);
    this._tileGesture = null;
  }
  // A long press on touch opens the browser menu; with a hold action it would fight the action.
  _tileMenu(event) {
    if (event.target?.closest?.("[data-tile]") && this._tileAction("hold").action !== "none")
      event.preventDefault?.();
  }
  _handlePointerDown(event) {
    if (
      this._modal !== "cook" ||
      event.pointerType !== "touch" ||
      !event.target.closest?.(".cook-stage")
    )
      return;
    this._cookGesture = { x: event.clientX, y: event.clientY };
  }
  _handlePointerUp(event) {
    if (this._modal !== "cook" || event.pointerType !== "touch" || !this._cookGesture) return;
    const dx = event.clientX - this._cookGesture.x,
      dy = event.clientY - this._cookGesture.y;
    this._cookGesture = null;
    if (Math.abs(dx) < 65 || Math.abs(dy) > 65) return;
    this._cookStepBy(dx < 0 ? 1 : -1);
  }
  /** Moves the cooking step through the same path as the Next and Back buttons. */
  _cookStepBy(delta) {
    const count = asArray(this._detail?.recipeInstructions).length;
    const next = Math.max(0, Math.min(Math.max(0, count - 1), this._cookIndex + delta));
    if (next === this._cookIndex) return;
    const button = { dataset: { action: delta > 0 ? "cook-next" : "cook-back" } };
    return this._handleClick({ target: { closest: () => button }, preventDefault() {} });
  }
  /** A new step opens at its top: scroll back to 0 and re-judge the modal bar. */
  _resetCookScroll() {
    for (const selector of [".modal", ".cook-content", ".cook-stage"]) {
      const el = this.shadowRoot?.querySelector?.(selector);
      if (el) el.scrollTop = 0;
    }
    this._watchModalBar?.();
  }
  /** Draft of the recipe editor differs from what was loaded. */
  _editDraftDirty() {
    const form = this.shadowRoot?.querySelector?.('form[data-form="edit"]');
    const rec = this._detail;
    if (!form || !rec) return false;
    const field = (name) => form.querySelector?.(`[name="${name}"]`)?.value;
    // Compare with what the fields render: a textarea turns CRLF into LF.
    const eol = (t) => String(t ?? "").replace(/\r\n?/g, "\n");
    const name = field("name"),
      description = field("description"),
      servings = field("servings");
    if (name !== undefined && String(name) !== String(rec.name ?? "")) return true;
    if (description !== undefined && eol(description) !== eol(rec.description)) return true;
    if (servings !== undefined) {
      const saved = Number(rec.recipeServings) > 0 ? String(Number(rec.recipeServings)) : "";
      if (String(servings).trim() !== String(saved)) return true;
    }
    const clean = (list) => list.map((t) => eol(t).trim()).filter(Boolean);
    const now = clean(Array.from(form.querySelectorAll("[data-step-text]"), (el) => el.value));
    const before = clean(asArray(rec.recipeInstructions).map(instructionText));
    if (now.length !== before.length || now.some((t, i) => t !== before[i])) return true;
    if (this._ed?.base) {
      const diff = this._editorDiff();
      if (diff.changed || diff.added || diff.removed) return true;
    }
    return false;
  }
  /** One close path for Escape, the close button and the backdrop. */
  _requestCloseModal() {
    if (this._modal === "edit" && this._editDraftDirty()) {
      if (this._discardAsk) return this._discardAsk;
      this._discardAsk = Promise.resolve(
        this._atelierDialog({
          title: this.t("editorDiscardConfirmTitle"),
          body: this.t("editorDiscardConfirmBody"),
          confirmLabel: this.t("editorDiscardConfirmDiscard"),
          cancelLabel: this.t("editorDiscardConfirmKeep"),
          focusCancel: true,
        }),
      )
        .then((discard) => {
          if (discard === true && this._modal === "edit") this._closeModalNow();
        })
        .finally(() => {
          this._discardAsk = null;
        });
      return this._discardAsk;
    }
    this._closeModalNow();
  }
  _closeModalNow() {
    this._stopReading?.();
    if (this._modal === "command") {
      clearTimeout(this._commandSearchTimer);
      this._commandSearchSeq++;
    }
    this._modal = this._modal === "cook" && this._detail ? "recipe" : null;
    this._render();
  }
  _handleKeyDown(event) {
    // BEGIN feature B: recipe editor keyboard
    if (this._editorKeyDown(event)) return;
    // END feature B
    if (this._planKeyMove(event)) return;
    const target = event.target;
    const editing = target?.matches?.('input,textarea,select,[contenteditable="true"]');
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (this._modal === "command") {
        this._modal = null;
        this._commandSearchSeq++;
        clearTimeout(this._commandSearchTimer);
      } else {
        this._resetCommandSearch();
        this._modal = "command";
        this._modalOpenedByKeyboard = true;
      }
      this._render();
      return;
    }
    if (event.key === "/" && !editing && !this._modal) {
      event.preventDefault();
      this._resetCommandSearch();
      this._modal = "command";
      this._modalOpenedByKeyboard = true;
      this._render();
      return;
    }
    const stepKey = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[event.key];
    // Arrow keys step the servings; with a modifier they keep their browser meaning (Alt+Left goes back).
    const plainKey = !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
    if (stepKey && plainKey && target?.matches?.('[data-action="servings-step"]')) {
      event.preventDefault();
      if (target.getAttribute?.("aria-disabled") !== "true") this._servingsStep(stepKey);
      return;
    }
    if (this._bookKeydown(event)) return;
    // BEGIN feature D: recipe picker keyboard
    if (this._pickerKeydown(event)) return;
    // END feature D
    // Enter in the timer fields starts the timer, like pressing the start button.
    if (
      event.key === "Enter" &&
      !event.isComposing &&
      target?.matches?.("[data-timer-minutes],[data-timer-label]")
    ) {
      event.preventDefault();
      this.shadowRoot.querySelector('[data-action="timer-start"]')?.click();
      return;
    }
    // A nested Atelier dialog closes itself on Esc; the card dialog underneath must stay open.
    if (
      event.key === "Escape" &&
      this.shadowRoot?.querySelector?.("dialog.at-premium-dialog[open]")
    )
      return;
    if (event.key === "Escape" && this._modal) {
      event.preventDefault();
      this._requestCloseModal();
      return;
    }
    if (this._modal === "command" && ["ArrowDown", "ArrowUp", "Enter"].includes(event.key)) {
      const buttons = [...this.shadowRoot.querySelectorAll(".command-item:not([hidden])")];
      if (!buttons.length) return;
      if (event.key === "Enter" && target?.matches?.('[data-input="command-search"]')) {
        event.preventDefault();
        const first =
          buttons.find((button) => button.dataset.action === "open-recipe") || buttons[0];
        first?.click();
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const index = buttons.indexOf(target);
        const next =
          event.key === "ArrowDown"
            ? (index + 1) % buttons.length
            : index < 0
              ? buttons.length - 1
              : (index - 1 + buttons.length) % buttons.length;
        buttons[next].focus({ preventScroll: true });
        buttons[next].scrollIntoView({ block: "nearest" });
        return;
      }
    }
    if (
      this._modal === "cook" &&
      !editing &&
      (event.key === "ArrowRight" || event.key === "ArrowLeft")
    ) {
      event.preventDefault();
      this._cookStepBy(event.key === "ArrowRight" ? 1 : -1);
      return;
    }
    if (event.key === "Tab" && this._modal) {
      const dialog = this.shadowRoot.querySelector('[role="dialog"]');
      const nodes = [
        ...(dialog?.querySelectorAll(
          "button:not([disabled]):not([hidden]),input:not([disabled]):not([hidden]),select:not([disabled]),textarea:not([disabled]),a[href]",
        ) || []),
      ].filter((el) => el.getClientRects().length);
      if (!nodes.length) return;
      if (!target || !dialog.contains(target)) {
        // Focus escaped the dialog (or was never inside): pull it back in.
        event.preventDefault();
        (event.shiftKey ? nodes.at(-1) : nodes[0]).focus();
      } else if (event.shiftKey && target === nodes[0]) {
        event.preventDefault();
        nodes.at(-1).focus();
      } else if (!event.shiftKey && target === nodes.at(-1)) {
        event.preventDefault();
        nodes[0].focus();
      }
    }
  }
  /**
   * Patch the open cooking dialog from a freshly built card instead of swapping the card.
   * The page around the dialog is rebuilt as before. Returns false when the dialog is not there.
   */
  _patchCookDialog(card, fresh) {
    const oldRoot = card.querySelector(":scope > .atelier");
    const newRoot = fresh.querySelector(":scope > .atelier");
    const oldBackdrop = oldRoot?.querySelector(":scope > .modal-backdrop");
    const newBackdrop = newRoot?.querySelector(":scope > .modal-backdrop");
    const oldModal = oldBackdrop?.querySelector(":scope > .modal");
    const newModal = newBackdrop?.querySelector(":scope > .modal");
    if (!oldModal || !newModal) return false;
    const oldStage = oldModal.querySelector(".cook-stage");
    const newStage = newModal.querySelector(".cook-stage");
    // Text pieces of the step, by tag and class. Only these ever fade, never the photo.
    const textKey = (el) => `${el.tagName}.${el.className}`;
    const isText = (el) => !el.matches(".cook-step-figure, .muted");
    const before = new Map();
    for (const el of oldStage?.children || [])
      if (isText(el)) before.set(textKey(el), el.innerHTML);
    // A different step photo is decoded off screen first. The figure with its fixed size slot
    // is in place at once (old photo, or an empty slot in the calm surface colour), so the
    // timer and the buttons below never move while the picture loads.
    // A cross-fade still running ends right now, so the figure holds one photo again.
    this._cookFade?.();
    this._cookFade = null;
    this._cookPhotoPending = null;
    const newFigure = newStage?.querySelector(".cook-step-figure");
    const oldFigure = oldStage?.querySelector(".cook-step-figure");
    const newImg = newFigure?.querySelector("img");
    let pending = null;
    if (
      newImg &&
      newImg.getAttribute("src") !== oldFigure?.querySelector("img")?.getAttribute("src")
    ) {
      // The fresh markup lives in an inert template document where images never load, so
      // the picture is rebuilt as a live element that decodes while the old one stays.
      const photo = document.createElement("img");
      for (const attr of newImg.attributes)
        if (attr.name !== "src") photo.setAttribute(attr.name, attr.value);
      photo.src = newImg.getAttribute("src");
      // Not placed into the inert figure yet: that would adopt it and drop the loading.
      pending = { src: photo.getAttribute("src"), img: photo };
      if (oldFigure) {
        const keep = oldFigure.cloneNode(true);
        keep.querySelector("img")?.setAttribute("alt", newImg.getAttribute("alt") || "");
        newFigure.replaceWith(keep);
      } else {
        // An empty slot of the same size: same classes, nothing to announce.
        const slot = document.createElement("img");
        for (const attr of newImg.attributes)
          if (attr.name !== "src" && attr.name !== "alt") slot.setAttribute(attr.name, attr.value);
        slot.setAttribute("alt", "");
        slot.setAttribute("aria-hidden", "true");
        // A transparent pixel keeps the engine from drawing a broken image or alt text.
        slot.setAttribute(
          "src",
          "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
        );
        newImg.replaceWith(slot);
      }
    }
    syncAttributes(oldRoot, newRoot);
    const siblings = [...newRoot.children];
    const split = siblings.indexOf(newBackdrop);
    for (const child of [...oldRoot.children]) if (child !== oldBackdrop) child.remove();
    siblings.forEach((child, i) => {
      if (i < split) oldRoot.insertBefore(child, oldBackdrop);
      else if (i > split) oldRoot.appendChild(child);
    });
    // The backdrop keeps its popover attribute, only its look classes follow the new markup.
    oldBackdrop.className = newBackdrop.className;
    morphElement(oldModal, newModal);
    const stage = oldModal.querySelector(".cook-stage");
    const calm =
      newRoot.classList.contains("motion-off") ||
      globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (pending && stage) {
      const token = pending;
      this._cookPhotoPending = token;
      const place = () => {
        if (this._cookPhotoPending !== token) return;
        this._cookPhotoPending = null;
        const figure = this.shadowRoot?.querySelector(".modal .cook-stage .cook-step-figure");
        if (!figure) return;
        const shown = figure.querySelector("img");
        if (!shown || calm || typeof token.img.animate !== "function") {
          if (shown) shown.replaceWith(token.img);
          else figure.append(token.img);
          return;
        }
        // Cross-fade: the new photo sits on top of the old one, then the old one goes.
        figure.style.position = "relative";
        Object.assign(token.img.style, { position: "absolute", inset: "0" });
        figure.append(token.img);
        const fade = token.img.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 220,
          easing: "ease-out",
        });
        let over = false;
        const done = () => {
          if (over) return;
          over = true;
          if (this._cookFade === done) this._cookFade = null;
          fade.cancel();
          shown.remove();
          token.img.style.removeProperty("position");
          token.img.style.removeProperty("inset");
          if (!token.img.getAttribute("style")) token.img.removeAttribute("style");
          figure.style.removeProperty("position");
          if (!figure.getAttribute("style")) figure.removeAttribute("style");
        };
        this._cookFade = done;
        fade.onfinish = done;
        fade.oncancel = done;
        // A hidden tab pauses animations: the old photo must still go.
        setTimeout(done, 400);
      };
      // A decode that never settles must not keep the old photo forever.
      setTimeout(place, 1500);
      if (typeof token.img.decode === "function") token.img.decode().then(place, place);
      else place();
    }
    // A short fade of the step text that changed. The photo, the dialog and the unchanged
    // lines are never touched, so nothing washes out or turns transparent.
    if (!calm && stage)
      for (const el of stage.children)
        if (
          isText(el) &&
          before.get(textKey(el)) !== el.innerHTML &&
          typeof el.animate === "function"
        )
          el.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    return true;
  }
  /**
   * Open dialogs in the top layer (Popover API), above Home Assistant's sidebar and header.
   * Without the API the backdrop stays fixed inside the dashboard as before.
   */
  _raiseModal(backdrop) {
    if (typeof backdrop.showPopover !== "function") return;
    try {
      backdrop.setAttribute("popover", "manual");
      if (!backdrop.matches(":popover-open")) backdrop.showPopover();
    } catch {
      // A detached or already raised element keeps the fixed layout.
    }
  }
  /** The server offers Mealie's own rating and favorite; without it the journal stays the only record. */
  get _hasFeedback() {
    return (
      this._permissions.features.recipe_feedback === true &&
      this._providerActive !== "home_assistant"
    );
  }
  /** Reads the rating and favorite Mealie holds for the opened recipe. A failure only hides the prefill. */
  async _loadFeedback(detail) {
    this._feedback = null;
    if (!this._hasFeedback || !detail?.id) return;
    try {
      const own = await this._ws("recipe_feedback", { recipe_id: detail.id });
      this._feedback = {
        slug: detail.slug,
        rating: Math.max(0, Math.min(5, Math.round(Number(own?.rating) || 0))),
        favorite: own?.favorite === true,
      };
    } catch {
      // Optional capability: the journal works without it.
    }
  }
  /**
   * Sends the rating and favorite to Mealie when they differ from what Mealie holds. Returns false
   * when a write failed, so the caller can say so while the journal entry stays saved.
   * shortcut: clearing a rating (0 stars) is not sent, Mealie's rating route needs 1 to 5.
   */
  async _pushFeedback(slug, rating, favorite) {
    const held = this._feedback;
    if (!this._hasFeedback || !this._permissions.can_write || held?.slug !== slug) return true;
    try {
      if (rating >= 1 && rating !== held.rating) {
        await this._ws("recipe_rate", { slug, rating });
        held.rating = rating;
      }
      if (favorite !== held.favorite) {
        await this._ws("recipe_favorite", { slug, favorite });
        held.favorite = favorite;
      }
      return true;
    } catch {
      return false;
    }
  }
  /**
   * Remembers an open recipe or cooking dialog (recipe, view, step, amount, ticks, scroll) on this
   * device and forgets it once the dialog closes. A phone or tablet that locks often reloads the
   * dashboard when it wakes up: Home Assistant's app and Safari both discard a page in the background.
   * `hidden` is the moment the screen goes off: it also notes the scroll and refreshes the age.
   */
  _recipeRemember({ hidden = false } = {}) {
    let entry = null;
    if ((this._modal === "recipe" || this._modal === "cook") && this._detail?.slug) {
      const slug = this._detail.slug;
      entry = {
        dialog: this._modal,
        slug,
        view: this._view,
        step: this._cookIndex,
        servings: this._servings?.slug === slug ? this._servings.value : null,
        steps: [...this._checkedSteps],
        ingredients: [...this._checkedIngredients],
        mode: this._config?.mode || "",
      };
      if (hidden) {
        const scroll = {};
        for (const sel of RESUME_SCROLLERS) {
          const top = this.shadowRoot.querySelector?.(sel)?.scrollTop;
          if (top > 0) scroll[sel] = Math.round(top);
        }
        entry.scroll = scroll;
      }
    } else if (
      hidden ||
      !this._recipeRemembered ||
      !this._recipeResumeTried ||
      this._modal === "loading"
    )
      return; // nothing of its own to forget: another card's entry stays
    const text = entry ? JSON.stringify(entry) : "";
    if (!hidden && text === this._recipeRemembered) return;
    this._recipeRemembered = text;
    try {
      if (entry) localStorage.setItem(RESUME_KEY, JSON.stringify({ ...entry, at: Date.now() }));
      else localStorage.removeItem(RESUME_KEY);
    } catch {}
  }
  /** After the first load: reopen a recipe or cooking dialog that a reload interrupted. */
  async _recipeResume() {
    if (this._recipeResumeTried) return;
    this._recipeResumeTried = true;
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(RESUME_KEY) || "null");
    } catch {}
    if (!saved || typeof saved.slug !== "string" || !saved.slug) return;
    // A little clock skew is fine; an entry dated in the future would never expire.
    const age = Date.now() - Number(saved.at);
    if (!(age >= -60000 && age < RESUME_MAX_AGE_MS)) {
      try {
        localStorage.removeItem(RESUME_KEY);
      } catch {}
      return;
    }
    // Another card on the dashboard (a different mode) leaves it to the card that had it open.
    if ((saved.mode || "") !== (this._config?.mode || "")) return;
    // The first card to claim it reopens it; the dialog writes it back on its first render.
    try {
      localStorage.removeItem(RESUME_KEY);
    } catch {}
    if (this._modal) return;
    if (MODES.includes(saved.view)) this._view = saved.view;
    await this._openRecipe(saved.slug);
    if (this._modal !== "recipe" || this._detail?.slug !== saved.slug) {
      // The recipe no longer opens (deleted, Bridge error): nobody asked for that error banner.
      if (!this._modal) {
        this._error = "";
        this._render();
      }
      return;
    }
    const indices = (list) =>
      (Array.isArray(list) ? list : []).filter((n) => Number.isInteger(n) && n >= 0);
    for (const n of indices(saved.steps)) this._checkedSteps.add(n);
    for (const n of indices(saved.ingredients)) this._checkedIngredients.add(n);
    if (Number(saved.servings) > 0) this._servingsSet(Number(saved.servings), { notify: false });
    const count = asArray(this._detail.recipeInstructions).length;
    if (saved.dialog === "cook" && count) {
      this._modal = "cook";
      this._cookIndex = Math.min(Math.max(0, Math.trunc(Number(saved.step)) || 0), count - 1);
      this._timerError = "";
      this._flash(this.t("cookResumed", { step: this._cookIndex + 1 }));
    } else this._render();
    // Back to where the reader was, once the dialog has its height.
    const scroll = saved.scroll && typeof saved.scroll === "object" ? saved.scroll : {};
    const restore = () => {
      for (const sel of RESUME_SCROLLERS) {
        const el = this.shadowRoot.querySelector?.(sel);
        if (el && Number(scroll[sel]) > 0) el.scrollTop = Number(scroll[sel]);
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(restore));
  }
  async _openRecipe(slug) {
    if (!slug) return;
    const previousModal = this._modal;
    this._servingsOnOpen(slug, previousModal);
    this._modal = "loading";
    this._toast = "";
    this._render();
    try {
      this._detail = await this._ws("recipe", { slug });
      await this._loadFeedback(this._detail);
      this._modal = "recipe";
      this._checkedSteps.clear();
      this._checkedIngredients.clear();
      this._cookIndex = 0;
      this._error = "";
    } catch (err) {
      this._modal = null;
      this._error = this._errorText(err);
    }
    this._render();
  }
  /**
   * Run a write. `optimistic` applies the change to local state right away and returns a
   * function that restores the previous state; it runs when the write fails.
   */
  async _mutate(action, payload, refresh = "all", optimistic = null, options = {}) {
    this._toast = "";
    if (
      !this._permissions.can_write ||
      (action.startsWith("recipe") && !this._permissions.can_manage)
    ) {
      this._error = this._noWriteGrant ? this._noWriteGrantText : this.t("readOnlyHint");
      this._render();
      return false;
    }
    // BEGIN feature H: offline queue takes back a waiting tick
    if (this._offlineCollapse(action, payload)) return true;
    // END feature H
    const rollback = optimistic ? optimistic() : null;
    if (rollback) this._render();
    try {
      await this._ws("mutate", { action, payload });
      if (refresh === "shopping") await this._loadShopping();
      if (refresh === "mealplan") await this._loadMealplan();
      if (refresh === "all") {
        this._data.recipes = null;
        await this._refresh();
      }
      if (!options.keepModal) this._modal = null;
      this._flash(action.startsWith("recipe") ? this.t("saved") : this.t("saved"));
      return true;
    } catch (err) {
      if (rollback) rollback();
      // BEGIN feature H: offline queue keeps connectivity failures
      if (this._offlineHandleFailure(action, payload, err)) return true;
      // END feature H
      this._error = "";
      // An import has nothing to undo and does not "save"; a bad URL gets its own hint.
      const failure =
        action === "recipe_import"
          ? this.t(err?.code === "invalid_request" ? "uiImportFailedUrl" : "uiImportFailed", {
              error: this._errorSentence(err),
            })
          : this.t(rollback ? "uiMutationFailed" : "uiSaveFailed", {
              error: this._errorSentence(err),
            });
      this._flash(failure, "error");
      await this._recoverPermissions(err);
      // Resync with the server: overlapping writes may have changed the collection meanwhile.
      try {
        if (refresh === "shopping") await this._loadShopping();
        if (refresh === "mealplan") await this._loadMealplan();
      } catch {}
      return false;
    }
  }
  // Optimistic local edits for _mutate; each returns its rollback.
  // Every rollback undoes only its own change against the CURRENT data, so an overlapping
  // write that succeeded in the meantime is never overwritten with an older snapshot.
  _optimisticToggle(item_id, checked) {
    const find = () =>
      asArray(this._data.shopping?.items).find((x) => String(x.id) === String(item_id));
    const item = find();
    if (!item) return null;
    const before = item.checked;
    item.checked = checked;
    return () => {
      const current = find();
      if (current) current.checked = before;
    };
  }
  _optimisticDelete(item_id) {
    const before = asArray(this._data.shopping?.items);
    const index = before.findIndex((x) => String(x.id) === String(item_id));
    const removed = index >= 0 ? before[index] : null;
    if (!removed) return null;
    this._data.shopping = {
      ...this._data.shopping,
      items: before.filter((x) => String(x.id) !== String(item_id)),
    };
    return () => {
      const current = asArray(this._data.shopping?.items);
      if (current.some((x) => String(x.id) === String(item_id))) return;
      const next = [...current];
      next.splice(Math.min(index, next.length), 0, removed);
      this._data.shopping = { ...this._data.shopping, items: next };
    };
  }
  _optimisticUpdate(item_id, changes) {
    const item = asArray(this._data.shopping?.items).find((x) => String(x.id) === String(item_id));
    if (!item) return null;
    const before = Object.fromEntries(Object.keys(changes).map((key) => [key, item[key]]));
    Object.assign(item, changes);
    return () => {
      const current = asArray(this._data.shopping?.items).find(
        (x) => String(x.id) === String(item_id),
      );
      if (!current) return;
      // Only fields still holding this edit are restored, so a newer edit is never undone.
      for (const key of Object.keys(before))
        if (current[key] === changes[key]) current[key] = before[key];
    };
  }
  _optimisticClearChecked(list_id) {
    const before = asArray(this._data.shopping?.items);
    const removed = before
      .map((item, index) => ({ item, index }))
      .filter(
        ({ item }) => item.checked === true && String(item.shoppingListId) === String(list_id),
      );
    if (!removed.length) return null;
    const gone = new Set(removed.map(({ item }) => String(item.id)));
    this._data.shopping = {
      ...this._data.shopping,
      items: before.filter((x) => !gone.has(String(x.id))),
    };
    return () => {
      const next = [...asArray(this._data.shopping?.items)];
      const present = new Set(next.map((x) => String(x.id)));
      for (const { item, index } of removed)
        if (!present.has(String(item.id))) next.splice(Math.min(index, next.length), 0, item);
      this._data.shopping = { ...this._data.shopping, items: next };
    };
  }
  _optimisticAdd(key, row) {
    const before = this._data[key];
    const rows = asArray(key === "shopping" ? before?.items : before);
    const next = [...rows, row];
    this._data[key] = key === "shopping" ? { ...before, items: next } : next;
    return () => {
      const data = this._data[key];
      const current = asArray(key === "shopping" ? data?.items : data);
      const kept = current.filter((x) => String(x.id) !== String(row.id));
      this._data[key] = key === "shopping" ? { ...data, items: kept } : kept;
    };
  }
  _optimisticRemoveMeal(entry_id) {
    const before = asArray(this._data.mealplan);
    const index = before.findIndex((x) => String(x.id) === String(entry_id));
    const removed = index >= 0 ? before[index] : null;
    this._data.mealplan = before.filter((x) => String(x.id) !== String(entry_id));
    return () => {
      if (!removed) return;
      const current = asArray(this._data.mealplan);
      if (current.some((x) => String(x.id) === String(entry_id))) return;
      const next = [...current];
      next.splice(Math.min(index, next.length), 0, removed);
      this._data.mealplan = next;
    };
  }
  _setDesign(field, value) {
    if (
      ![
        "theme",
        "accent",
        "density",
        "motion",
        "columns",
        "radius",
        "show_images",
        "shopping_parse",
        "keep_awake",
        "photo_ratio",
        "print_style",
        "print_image",
        "print_checkboxes",
        "print_notes",
        "print_completed",
        "print_nutrition",
        "language",
      ].includes(field)
    )
      return;
    if (field === "accent" && !colorOk(value)) return;
    if (field === "columns") value = Math.max(2, Math.min(4, Number(value) || 3));
    if (field === "theme" && !["auto", "light", "dark"].includes(value)) return;
    if (field === "language" && value !== "auto" && !Object.hasOwn(LABELS, value)) return;
    if (field === "density" && !["compact", "comfortable"].includes(value)) return;
    if (field === "motion" && !["expressive", "balanced", "off"].includes(value)) return;
    if (field === "radius" && !["large", "small", "square"].includes(value)) return;
    if (
      (field === "show_images" || field === "shopping_parse" || field === "keep_awake") &&
      typeof value !== "boolean"
    )
      return;
    if (field === "photo_ratio" && !["portrait", "square", "landscape"].includes(value)) return;
    if (field === "print_style" && !["editorial", "compact", "minimal"].includes(value)) return;
    if (
      [
        "print_image",
        "print_checkboxes",
        "print_notes",
        "print_completed",
        "print_nutrition",
      ].includes(field) &&
      typeof value !== "boolean"
    )
      return;
    this._local[field] = value;
    try {
      localStorage.setItem("mealie-atelier:design", JSON.stringify(this._local));
    } catch {}
    this._render();
    if (field === "theme") {
      this.dispatchEvent(
        new CustomEvent("mealie-atelier-theme-change", {
          bubbles: true,
          composed: true,
          detail: { theme: value },
        }),
      );
    }
    if (field === "motion") {
      this.dispatchEvent(
        new CustomEvent("mealie-atelier-motion-change", {
          bubbles: true,
          composed: true,
          detail: { motion: value },
        }),
      );
    }
    if (field === "language") {
      this.dispatchEvent(
        new CustomEvent("mealie-atelier-language-change", {
          bubbles: true,
          composed: true,
          detail: { language: this._language },
        }),
      );
    }
  }
  /** True for mouse and trackpad input, where focusing a field does not raise an on-screen keyboard. */
  _finePointer() {
    return (
      typeof globalThis.matchMedia === "function" &&
      globalThis.matchMedia("(pointer: fine)")?.matches === true
    );
  }

  async _handleClick(event) {
    const el = event.target?.closest?.("[data-action]");
    if (!el) return;
    const action = el.dataset.action,
      v = el.dataset.value || "";
    if (action === "backdrop" && event.target !== el) return;
    if (el.dataset.tile !== undefined) {
      // A keyboard click (detail 0) never counts as the end of a hold.
      const held = this._tileHeld && event.detail !== 0;
      this._tileHeld = false;
      if (held) {
        event.preventDefault?.();
        return;
      }
      if (this._tileAction("tap").action !== "open-recipe") {
        await this._runTileAction("tap", v);
        return;
      }
    }
    if (action === "toast-action") {
      const run = this._toastAction?.run;
      this._toastAction = null;
      this._toast = "";
      this._render();
      await run?.();
      return;
    }
    this._toast = "";
    // BEGIN feature B: recipe editor actions
    if (action.startsWith("ed-")) {
      await this._editorClick(el);
      return;
    }
    // END feature B
    // BEGIN feature D: recipe picker actions
    if (action.startsWith("picker-")) return this._pickerClick(action, v);
    // END feature D
    // BEGIN feature H: offline queue actions
    if (action.startsWith("offline-")) return this._offlineClick(action, v);
    // END feature H
    if (action === "book-toggle") return this._bookSetOpen(!this._bookOpen);
    if (action === "book-pick") return this._bookPick(v);
    if (action === "nav" && MODES.includes(v)) {
      if (this._modal === "command") {
        clearTimeout(this._commandSearchTimer);
        this._commandSearchSeq++;
      }
      this._view = v;
      this._modal = null;
      this._render();
      return;
    }
    if (action === "command-open") {
      if (this._modal === "command") {
        this._modal = null;
        clearTimeout(this._commandSearchTimer);
        this._commandSearchSeq++;
      } else {
        this._resetCommandSearch();
        this._modal = "command";
      }
      this._render();
      return;
    }
    if (action === "command-all-results") {
      this._query = this._commandQuery;
      this._page = 1;
      this._focusSearch = true;
      this._view = "recipes";
      this._modal = null;
      clearTimeout(this._commandSearchTimer);
      this._commandSearchSeq++;
      await this._searchRecipes();
      return;
    }
    if (action === "refresh") {
      const started = !this._busy;
      await this._refresh();
      if (started && !this._error) this._flash(this.t("refreshed"));
      return;
    }
    if (action === "settings") {
      this._modal = "settings";
      this._render();
      return;
    }
    if (action === "print-settings") {
      this._openPrint(
        this._view === "shopping"
          ? "shopping"
          : this._view === "mealplan"
            ? "mealplan"
            : this._detail
              ? "recipe"
              : "mealplan",
      );
      return;
    }
    if (action === "print-recipe") {
      this._openPrint("recipe");
      return;
    }
    if (action === "print-list") {
      this._openPrint("shopping");
      return;
    }
    if (action === "print-week") {
      this._openPrint("mealplan");
      return;
    }
    if (action === "print-style") {
      this._setDesign("print_style", v);
      return;
    }
    if (action === "print-now") {
      this._print();
      return;
    }
    if (action === "nutrition-open") {
      await this._openNutrition();
      return;
    }
    if (action === "nutri-back") {
      this._modal = "recipe";
      this._render();
      return;
    }
    if (action === "journal-open") {
      this._modal = "journal";
      this._render();
      return;
    }
    if (action === "timer-compose-toggle") {
      // Phones and short screens keep the timer form behind this button so the step text gets the room.
      this._timerComposeOpen = !this._timerComposeOpen;
      const panel = el.closest(".cook-utility");
      panel?.toggleAttribute?.("data-composing", this._timerComposeOpen);
      el.setAttribute("aria-expanded", this._timerComposeOpen ? "true" : "false");
      // Only keyboard and mouse users get the field focused. On touch devices it would raise the
      // on-screen keyboard over the steps, so focus stays on the toggle.
      if (this._timerComposeOpen && this._finePointer())
        panel?.querySelector?.("[data-timer-minutes]")?.focus?.({ preventScroll: true });
      return;
    }
    if (action === "timer-start") {
      const input = this.shadowRoot.querySelector("[data-timer-minutes]");
      const rawMinutes = input?.value;
      const minutes = Number(rawMinutes);
      if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
        const rawLabel = this.shadowRoot.querySelector("[data-timer-label]")?.value;
        // The range message is always shown inside the form (role="alert"). Outside the cooking
        // dialog a toast repeats it; in cooking mode the toast would only cover the Back buttons.
        this._timerError = this.t("uiTimerMinutesRange");
        if (this._modal === "cook") this._render();
        else this._flash(this._timerError, "error");
        // The re-render replaces the input: mark and focus the new one and keep what was typed.
        const fresh = this.shadowRoot.querySelector("[data-timer-minutes]");
        if (fresh) {
          if (rawMinutes !== undefined) fresh.value = rawMinutes;
          fresh.setAttribute?.("aria-invalid", "true");
          fresh.focus?.({ preventScroll: true });
        }
        const freshLabel = this.shadowRoot.querySelector("[data-timer-label]");
        if (freshLabel && rawLabel !== undefined) freshLabel.value = rawLabel;
        return;
      }
      this._timerError = "";
      // Create the audio context inside this click so iOS Safari lets the alert beep later.
      this._prepareAudio();
      const now = Date.now(),
        label =
          this.shadowRoot.querySelector("[data-timer-label]")?.value.trim() ||
          this.t("uiKitchenTimer");
      const id = uuidV4();
      const timer = {
        id,
        label,
        deadline: now + minutes * 60000,
        done: false,
        startedAt: now,
        durationMs: minutes * 60000,
        stepIndex: this._cookIndex + 1,
      };
      try {
        // Native HA cards use the HA-owned scheduler; standalone uses its companion handler.
        let armError = null;
        if (this._hass?.callWS) {
          try {
            await this._ws("alarm_create", {
              timer: { id, label, deadline: timer.deadline, locale: this._language },
            });
            timer.serverArmed = true;
          } catch (error) {
            armError = error;
          }
        }
        // The timer always runs locally; background delivery is best effort.
        this._timers.push(timer);
        this._persistTimers();
        this._timerComposeOpen = false;
        this._render();
        this._announceTimer(timer);
        if (armError) {
          // A refusal without a known code (default web app, read-only) is raw English: show the local notice.
          // No alarm channel configured is the default web app setup, not a failure: stay neutral.
          const translated =
            armError?.code !== "no_notification_destination" &&
            this._errorText(armError) !== armError?.message;
          this._flash(
            translated
              ? this.t("uiBackgroundTimerError", { error: this._errorSentence(armError) })
              : this.t("uiLocalTimerEnabled"),
          );
        } else if (this._modal !== "cook") {
          // In cooking mode the dialog covers the toast: the live region announces the timer.
          this._flash(
            this.t(timer.serverArmed ? "uiBackgroundTimerEnabled" : "uiLocalTimerEnabled"),
          );
        }
      } catch (error) {
        this._flash(
          this.t("uiBackgroundTimerError", { error: this._errorSentence(error) }),
          "error",
        );
      }
      return;
    }
    if (action === "timer-preset") {
      const input = this.shadowRoot.querySelector("[data-timer-minutes]"),
        minutes = Number(v);
      if (input && [5, 10, 15].includes(minutes)) {
        input.value = String(minutes);
        this._clearTimerError();
        // A tapped preset already fills the field, so touch devices keep the keyboard closed.
        if (this._finePointer()) input.focus({ preventScroll: true });
      }
      return;
    }
    if (action === "timer-remove") {
      const timer = this._timers.find((x) => String(x.id) === v);
      if (timer?.serverArmed) {
        try {
          await this._ws("alarm_cancel", { timer_id: timer.id });
        } catch (error) {
          // Gone or already dispatched (or due within clock skew): nothing is left to cancel.
          const settled =
            ["timer_dispatched", "timer_not_found"].includes(error?.code) ||
            timer.deadline <= Date.now() + 60000;
          if (!settled) {
            this._flash(this.t("uiTimerStopError", { error: this._errorSentence(error) }), "error");
            return;
          }
        }
      }
      this._timers = this._timers.filter((timer) => String(timer.id) !== v);
      this._persistTimers();
      this._render();
      return;
    }
    if (action === "nutri-search") {
      const n = this._nutrition,
        i = Number(el.dataset.index);
      if (!n?.rows[i] || n.busy) return;
      const query = String(
        this.shadowRoot.querySelector(`[data-nutri-query="${i}"]`)?.value || "",
      ).trim();
      n.rows[i].query = query;
      n.busy = true;
      n.notice = "";
      n.active = i;
      this._render();
      try {
        n.choices = sortFoods(await this._ws("nutrition_search", { query }), query);
      } catch (error) {
        n.choices = [];
        n.notice = this._nutritionErrorText(error);
        await this._recoverPermissions(error);
      } finally {
        n.busy = false;
        this._render();
      }
      return;
    }
    if (action === "nutri-select") {
      const n = this._nutrition,
        i = Number(el.dataset.index);
      if (!n) return;
      const selected = n.choices.find((x) => String(x.id) === v);
      if (!selected) return;
      n.rows[i].selected = selected;
      n.report = null;
      n.choices = [];
      n.active = -1;
      n.notice = "";
      this._render();
      return;
    }
    if (action === "nutri-ai") {
      const n = this._nutrition;
      if (!n || n.busy || !n.preview.ai_enabled) return;
      n.busy = true;
      n.notice = "";
      this._render();
      try {
        const suggestions = await this._ws("nutrition_ai", {
          slug: n.preview.slug,
          expected_hash: n.preview.hash,
        });
        if (!Array.isArray(suggestions) || suggestions.length !== n.rows.length)
          throw Error(this.t("uiAiSuggestionCountMismatch"));
        suggestions.forEach((x, i) => {
          n.rows[i].query = String(x.query || "").slice(0, 100);
          n.rows[i].ai_note = x.note;
        });
        n.notice = this.t("uiAISuggestedSearchTermsReviewEveryDatabaseMatchYourself");
      } catch (error) {
        n.notice =
          error?.code === "ai_error" ? this.t("errAiError") : error?.message || this.t("error");
      } finally {
        n.busy = false;
        this._render();
      }
      return;
    }
    if (action === "nutri-calc" || action === "nutri-save") {
      const n = this._nutrition;
      if (!n || n.busy) return;
      n.rows.forEach((row, i) => {
        const input = this.shadowRoot.querySelector(`[data-nutri-grams="${i}"]`);
        if (input) row.grams = Number(input.value);
      });
      n.busy = true;
      n.notice = "";
      this._render();
      try {
        const opts = {
          slug: n.preview.slug,
          expected_hash: n.preview.hash,
          entries: this._nutritionEntries(),
        };
        if (action === "nutri-save") {
          if (!this._permissions.can_manage) throw Error(this.t("adminOnlyHint"));
          const result = await this._ws("nutrition_save", {
            ...opts,
            overwrite_existing: n.replaceExisting,
          });
          n.report = result.report;
          this._detail = await this._ws("recipe", { slug: n.preview.slug });
          this._modal = "recipe";
          this._flash(this.t("uiNutritionSavedToMealie"));
        } else {
          n.report = await this._ws("nutrition_calculate", opts);
          n.notice = this.t("uiCalculatedReviewBeforeSaving");
        }
      } catch (error) {
        n.notice = this._nutritionErrorText(error);
      } finally {
        n.busy = false;
        this._render();
      }
      return;
    }

    if (["step-add", "step-up", "step-down", "step-remove"].includes(action)) {
      const wrap = this.shadowRoot.querySelector("[data-steps-editor]");
      if (!wrap) return;
      const row = el.closest("[data-editor-step]");
      if (action === "step-add" && wrap.children.length < 60)
        wrap.insertAdjacentHTML("beforeend", this._stepEditRow("", wrap.children.length));
      if (action === "step-remove" && row && wrap.children.length > 1) row.remove();
      if (action === "step-up" && row && row.previousElementSibling)
        wrap.insertBefore(row, row.previousElementSibling);
      if (action === "step-down" && row && row.nextElementSibling)
        wrap.insertBefore(row.nextElementSibling, row);
      this._renumberSteps();
      return;
    }
    if (action === "servings-step") {
      if (el.getAttribute?.("aria-disabled") !== "true") this._servingsStep(Number(v));
      return;
    }
    if (action === "servings-set") {
      this._servingsSet(Number(v));
      return;
    }
    if (action === "cook-to-recipe") {
      this._modal = this._detail ? "recipe" : null;
      this._render();
      return;
    }
    if (action === "close-modal" || action === "backdrop") {
      await this._requestCloseModal();
      return;
    }
    if (action === "design") {
      this._setDesign(el.dataset.field, v);
      return;
    }
    if (action === "open-recipe") {
      await this._openRecipe(v);
      return;
    }
    if (action === "day-meal") {
      if (v) await this._openRecipe(v);
      else {
        this._planDay = el.dataset?.date || dateYmd(new Date());
        this._modal = "plan";
        this._render();
      }
      return;
    }
    if (
      ["create-form", "import-form", "edit-form"].includes(action) &&
      !this._permissions.can_manage
    )
      return;
    if (
      [
        "plan-form",
        "create-list-form",
        "recipe-to-list-form",
        "shopping-toggle",
        "shopping-edit-form",
        "shopping-delete",
        "shopping-clear-form",
        "shopping-clear-confirm",
        "remove-meal",
      ].includes(action) &&
      !this._permissions.can_write &&
      !(action === "shopping-toggle" && this._canTickShopping)
    )
      return;
    if (action === "create-form") {
      this._modal = "create";
      this._render();
      return;
    }
    if (action === "import-form") {
      this._modal = "import";
      this._render();
      return;
    }
    if (action === "create-list-form") {
      this._modal = "create-list";
      this._render();
      return;
    }
    if (action === "recipe-to-list-form") {
      this._modal = "recipe-to-list";
      this._render();
      return;
    }
    if (action === "reset-design") {
      this._local = {};
      try {
        localStorage.removeItem("mealie-atelier:design");
      } catch {}
      this._render();
      // The standalone page keeps its own theme, language and motion; tell it what the reset restored.
      const announce = (type, detail) =>
        this.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail }));
      announce("mealie-atelier-theme-change", { theme: this._design.theme });
      announce("mealie-atelier-motion-change", { motion: this._design.motion });
      announce("mealie-atelier-language-change", { language: this._language });
      return;
    }
    if (action === "edit-form") {
      if (this._detail) {
        this._modal = "edit";
        // BEGIN feature B: load structured ingredients and history
        this._editorOpen();
        // END feature B
        this._render();
      }
      return;
    }
    if (action === "plan-form") {
      this._planDay = v || dateYmd(new Date());
      this._modal = "plan";
      this._render();
      return;
    }
    if (action === "cook-start") {
      this._modal = "cook";
      this._cookIndex = 0;
      this._timerError = "";
      this._render();
      return;
    }
    if (action === "cook-next") {
      this._cookIndex++;
      this._render();
      this._resetCookScroll();
      return;
    }
    if (action === "cook-back") {
      this._cookIndex = Math.max(0, this._cookIndex - 1);
      this._render();
      this._resetCookScroll();
      return;
    }
    if (action === "cook-finish") {
      this._modal = "recipe";
      this._flash(this.t("uiBonAppetitEnjoyYourMeal"));
      return;
    }
    if (action === "step-check") {
      // A link inside the step text opens its target and never toggles the step.
      if (event.target?.closest?.("a[href]")) return;
      const n = Number(v);
      if (this._checkedSteps.has(n)) this._checkedSteps.delete(n);
      else this._checkedSteps.add(n);
      this._render();
      return;
    }
    if (action === "page") {
      const page = Math.max(1, Number(v) || 1);
      if (page === this._page) return;
      this._page = page;
      if (this._bookFilterList()) this._render();
      else await this._searchRecipes();
      return;
    }
    if (action === "week-prev" || action === "week-next" || action === "week-today") {
      this._weekStart =
        action === "week-today"
          ? AtelierWeek.rangeStart(new Date(), this._config.week_start)
          : AtelierWeek.shiftRange(
              this._weekStart,
              this._config.week_days,
              action === "week-next" ? 1 : -1,
            );
      this._revealTodayNext = action === "week-today";
      await this._loadMealplan();
      return;
    }
    if (action === "shopping-toggle") {
      el.disabled = true;
      const item_id = el.dataset.id;
      const checked = el.dataset.checked !== "true";
      if (this._providerActive === "home_assistant") {
        await this._nativeShoppingToggle(item_id, checked);
        return;
      }
      await this._mutate("shopping_toggle", { item_id, checked }, "shopping", () =>
        this._optimisticToggle(item_id, checked),
      );
      return;
    }
    if (action === "shopping-edit-form") {
      const item = this._offlineItems(asArray(this._data.shopping?.items)).find(
        (x) => String(x.id) === String(el.dataset.id),
      );
      if (!item) return;
      this._shoppingEditId = String(item.id);
      this._modal = "shopping-edit";
      this._render();
      return;
    }
    if (action === "shopping-delete") {
      el.disabled = true;
      const item_id = el.dataset.id;
      await this._mutate("shopping_delete", { item_id }, "shopping", () =>
        this._optimisticDelete(item_id),
      );
      return;
    }
    if (action === "shopping-clear-form") {
      if (!this._activeList) return;
      this._modal = "shopping-clear";
      this._render();
      return;
    }
    if (action === "shopping-clear-confirm") {
      el.disabled = true;
      const list_id = this._activeList;
      // The ticked rows the user saw in the dialog: anything ticked meanwhile is left alone.
      const expected_ids = this._offlineItems(asArray(this._data.shopping?.items))
        .filter(
          (x) =>
            x.checked === true &&
            String(x.shoppingListId) === String(list_id) &&
            !this._shoppingRowBusy(x),
        )
        .map((x) => String(x.id));
      if (list_id && expected_ids.length)
        await this._mutate("shopping_clear_checked", { list_id, expected_ids }, "shopping", () =>
          this._optimisticClearChecked(list_id),
        );
      return;
    }
    if (action === "remove-meal") {
      el.disabled = true;
      // Keep the plan dialog open while other entries of that day remain.
      const others = asArray(this._data.mealplan).filter(
        (x) => x.date === this._planDay && String(x.id) !== String(v),
      );
      const removed = asArray(this._data.mealplan).find((x) => String(x.id) === String(v));
      const fromGrid = this._modal !== "plan";
      const ok = await this._mutate(
        "mealplan_delete",
        { entry_id: v },
        "mealplan",
        () => this._optimisticRemoveMeal(v),
        { keepModal: this._modal === "plan" && others.length > 0 },
      );
      if (ok && fromGrid && removed)
        this._flash(
          this.t("planRemoved", {
            name: mealName(removed) || this._mealTypeLabel(removed.entryType),
          }),
          "status",
          { label: this.t("planUndo"), run: () => this._undoRemoveMeal(removed) },
        );
      return;
    }
  }
  _clearTimerError() {
    if (!this._timerError) return;
    this._timerError = "";
    this.shadowRoot.querySelector("#cook-timer-err")?.remove?.();
    const input = this.shadowRoot.querySelector("[data-timer-minutes]");
    input?.removeAttribute?.("aria-invalid");
    input?.removeAttribute?.("aria-describedby");
  }
  _handleInput(event) {
    if (event.target?.matches?.("[data-step-text]"))
      this._autosizeSteps({ querySelectorAll: () => [event.target] });
    if (event.target?.matches?.("[data-timer-minutes]")) this._clearTimerError();
    if (event.target?.matches?.('input[name="servings"]')) this._clearServingsError(event.target);
    // Typing a meal without a recipe enables "Add to plan" just like picking one.
    // The text lives in card state, so a re-render of the dialog keeps it.
    if (event.target?.matches?.('input[name="note_title"]')) {
      this._planNote = event.target.value;
      this._planNoteSync();
    }
    if (event.target?.matches?.('form[data-form="edit"] input[name="name"]'))
      this._clearNameError(event.target);
    // BEGIN feature B: recipe editor inputs
    if (this._editorInput(event)) return;
    // END feature B
    const el = event.target;
    const type = el?.dataset?.input;
    // BEGIN feature D: recipe picker inputs
    if (type?.startsWith("picker-")) return this._pickerInput(el, type);
    // END feature D
    if (el?.hasAttribute("data-nutri-replace") && this._nutrition) {
      this._nutrition.replaceExisting = el.checked;
      this._nutrition.report = null;
      this._render();
      return;
    }
    if (el?.hasAttribute("data-nutri-grams") && this._nutrition) {
      const i = Number(el.dataset.nutriGrams);
      this._nutrition.rows[i].grams = el.value === "" ? null : Number(el.value);
      this._nutrition.rows[i].estimate = null;
      const hint = this.shadowRoot.querySelector(`[data-nutri-hint="${i}"]`);
      if (hint) hint.hidden = true;
      this._nutrition.report = null;
      return;
    }
    if (el?.hasAttribute("data-nutri-query") && this._nutrition) {
      const i = Number(el.dataset.nutriQuery);
      this._nutrition.rows[i].query = el.value;
      this._nutrition.rows[i].selected = null;
      this._nutrition.report = null;
      return;
    }
    if (type === "command-search") {
      this._commandQuery = String(el.value || "")
        .slice(0, 100)
        .trim();
      const active = Boolean(this._commandQuery);
      this._commandFilterViews(this._commandQuery);
      this.shadowRoot.querySelector("[data-command-hint]")?.toggleAttribute("hidden", active);
      clearTimeout(this._commandSearchTimer);
      this._commandSearchSeq++;
      this._commandResults = [];
      this._commandTotal = 0;
      if (!active) {
        this._commandPaint("");
        return;
      }
      if (this._commandQuery.length < 2) {
        this._commandPaint(
          `<p class="command-state">${this.t("uiTypeAtLeastOneMoreCharacter")}</p>`,
        );
        return;
      }
      const conversion = AtelierStudio.convertMeasurementQuery(this._commandQuery);
      if (conversion) {
        this._commandPaint(this._commandConversionMarkup(conversion));
        return;
      }
      this._commandPaint(
        `<div class="command-loading"><span class="command-spinner" aria-hidden="true"></span><span>${this.t("uiSearchingYourRecipes")}</span></div>`,
        true,
      );
      const query = this._commandQuery;
      this._commandSearchTimer = setTimeout(() => this._searchCommandRecipes(query), 220);
      return;
    }
    if (type === "ingredient") {
      const n = Number(el.dataset.index);
      if (el.checked) this._checkedIngredients.add(n);
      else this._checkedIngredients.delete(n);
      return;
    }
    if (type === "book-search") {
      this._bookQuery = el.value;
      this._bookActive = 0;
      this._bookPaint();
      return;
    }
    if (type === "shopping-list") {
      this._activeList = el.value;
      this._render();
      return;
    }
    if (type === "columns") {
      this._setDesign("columns", el.value);
      return;
    }
    if (type === "language") {
      this._setDesign("language", el.value);
      return;
    }
    if (type === "keep-awake") {
      this._setDesign("keep_awake", Boolean(el.checked));
      return;
    }
    if (type === "show-images") {
      this._setDesign("show_images", Boolean(el.checked));
      return;
    }
    if (type === "shopping-parse") {
      this._setDesign("shopping_parse", Boolean(el.checked));
      return;
    }
    const printFields = {
      "print-image": "print_image",
      "print-checkboxes": "print_checkboxes",
      "print-notes": "print_notes",
      "print-completed": "print_completed",
      "print-nutrition": "print_nutrition",
    };
    if (printFields[type]) {
      this._setDesign(printFields[type], Boolean(el.checked));
      return;
    }
    if (type === "search") {
      this._query = el.value.slice(0, 100);
      this._page = 1;
      this._focusSearch = true;
      clearTimeout(this._searchTimer);
      this._searchTimer = setTimeout(() => this._searchRecipes(), 340);
    }
  }
  _resetCommandSearch() {
    clearTimeout(this._commandSearchTimer);
    this._commandSearchSeq++;
    this._commandQuery = "";
    this._commandResults = [];
    this._commandTotal = 0;
  }
  /**
   * Announce a started timer through the live region that already exists inside the dialog.
   * Nothing is scrolled or focused: the new timer card sits right under the start button.
   */
  _announceTimer(timer) {
    const minutes = Math.round((Number(timer.durationMs) || 0) / 60000);
    const text = this.t("uiTimerStartedAnnouncement", {
      label: timer.label,
      minutes,
      unit: this.tp("uiMinute", minutes),
    });
    // Emptied first so an identical text is announced again, then filled in the same live node.
    this._timerAnnouncement = "";
    const live = this.shadowRoot?.querySelector("[data-timer-announce]");
    if (live) live.textContent = "";
    this._timerAnnouncement = text;
    setTimeout(() => {
      const node = this.shadowRoot?.querySelector("[data-timer-announce]");
      if (node && this._timerAnnouncement === text) node.textContent = text;
    }, 50);
  }
  _commandPaint(markup = "", busy = false) {
    const live = this.shadowRoot.querySelector("[data-command-live]");
    if (!live) return;
    live.setAttribute("aria-busy", String(Boolean(busy)));
    live.innerHTML = markup;
    // The "no matching views" notice must not sit above recipe hits that do match.
    this.shadowRoot
      .querySelector(".command-empty")
      ?.toggleAttribute("hidden", this._commandTotal > 0);
  }
  async _searchCommandRecipes(query) {
    const seq = this._commandSearchSeq;
    try {
      const page = await this._ws("recipes", { page: 1, per_page: 8, search: query });
      if (
        seq !== this._commandSearchSeq ||
        this._modal !== "command" ||
        query !== this._commandQuery
      )
        return;
      const items = asArray(page?.items),
        total = Number(page?.total) || items.length;
      if (!items.length) {
        this._commandTotal = 0;
        this._commandPaint(
          `<div class="command-no-results"><span class="command-no-results-icon">${icon("search", 20)}</span><strong>${this.t("uiNoRecipeFoundYet")}</strong><span>${this.t("uiTryAnotherRecipeNameOrIngredient")}</span></div>`,
        );
        return;
      }
      const details = await Promise.allSettled(
        items.slice(0, 6).map((recipe) => this._ws("recipe", { slug: recipe.slug })),
      );
      if (
        seq !== this._commandSearchSeq ||
        this._modal !== "command" ||
        query !== this._commandQuery
      )
        return;
      this._commandTotal = total;
      this._commandResults = items.slice(0, 6).map((recipe, index) => {
        const detail = details[index]?.status === "fulfilled" ? details[index].value : recipe;
        return { recipe, match: AtelierStudio.searchMatch(detail, query) };
      });
      this._commandPaint(this._commandResultsMarkup());
    } catch (error) {
      if (seq !== this._commandSearchSeq || this._modal !== "command") return;
      this._commandPaint(
        `<div class="command-no-results"><strong>${this.t("uiSearchIsUnavailableRightNow")}</strong><span>${esc(error?.message || this.t("error"))}</span></div>`,
      );
    }
  }
  /** Filters the view and action shortcuts by label; hides the whole block when none match. */
  _commandFilterViews(query) {
    const needle = String(query || "")
      .trim()
      .toLowerCase();
    const items = [
      ...(this.shadowRoot?.querySelectorAll?.(".command-shortcuts .command-item") || []),
    ];
    let matches = 0;
    for (const item of items) {
      const hit =
        !needle ||
        String(item.textContent || "")
          .toLowerCase()
          .includes(needle);
      item.toggleAttribute("hidden", !hit);
      if (hit) matches++;
    }
    const root = this.shadowRoot;
    // Hide only the heading and the list: the empty notice lives in the same block.
    root
      ?.querySelector?.(".command-shortcuts .command-section")
      ?.toggleAttribute("hidden", !matches);
    root?.querySelector?.(".command-shortcuts .command-list")?.toggleAttribute("hidden", !matches);
    root?.querySelector?.(".command-empty")?.classList.toggle("visible", !matches);
    return matches;
  }
  _commandConversionMarkup(conversion) {
    const number = (value) =>
      new Intl.NumberFormat(this._language, { maximumFractionDigits: 3 }).format(value);
    const from = `${number(conversion.amount)} ${esc(conversion.sourceUnit)}`;
    const to = `${number(conversion.converted)} ${esc(conversion.targetUnit)}`;
    return `<section class="command-conversion" aria-label="${esc(this.t("uiConversion"))}"><span class="command-conversion-label">${esc(this.t("uiConversion"))}</span>${conversion.unsupported ? `<strong>${from} → ${esc(conversion.targetUnit)}</strong><p>${esc(this.t("uiConversionNeedsDensity"))}</p>` : `<strong>${from} <span aria-hidden="true">=</span> ${to}</strong><p>${esc(this.t("uiConversionExactFactors"))}</p>`}</section>`;
  }
  _commandResultsMarkup() {
    const label = {
      ingredient: this.t("uiIngredient"),
      recipe: this.t("uiRecipeName"),
      mixed: this.t("uiNameIngredient"),
      match: this.t("uiRecipeMatch"),
    };
    const results = this._commandResults
      .map(
        (
          { recipe, match },
          index,
        ) => `<button class="command-item command-recipe ${index === 0 ? "is-featured" : ""}" type="button" data-action="open-recipe" data-value="${esc(recipe.slug)}" aria-label="${esc(this.t("uiOpenRecipe", { name: recipe.name }))}">
      <span class="command-recipe-image">${this._photo(recipe)}</span><span class="command-recipe-copy"><strong>${esc(recipe.name)}</strong><span class="command-recipe-meta">${recipe.totalTime ? `${icon("clock", 12)} ${esc(AtelierStudio.formatTime(recipe.totalTime, this._language))}` : `${icon("book", 12)} ${esc(recipe.recipeCategory?.[0]?.name || this.t("featured"))}`}</span></span>
      <span class="command-match command-match-${match}">${esc(label[match] || label.match)}</span><span class="command-arrow">${icon("arrow", 15)}</span></button>`,
      )
      .join("");
    const more = `<button class="command-item command-all-results" type="button" data-action="command-all-results">${icon("search", 16)}<span>${this._commandTotal === 1 ? this.t("uiSeeOneResult") : this.t("uiSeeAllResults", { count: this._commandTotal })}</span><span class="command-arrow">${icon("arrow", 15)}</span></button>`;
    return `<div class="command-results-heading"><span>${this.t("uiMATCHINGRECIPES")}</span><span>${this._commandTotal} ${this.t(this._commandTotal === 1 ? "uiResultOne" : "uiresults")}</span></div><div class="command-results-list" role="group" aria-label="${this.t("uiRecipeResults")}">${results}</div>${more}`;
  }
  async _handleSubmit(event) {
    const form = event.target.closest?.("[data-form]");
    if (!form) return;
    event.preventDefault();
    if (this._busy) return;
    const values = Object.fromEntries(new FormData(form).entries());
    // `required` accepts a value of only spaces, which would otherwise be dropped without any feedback.
    const blank = Array.from(
      form.querySelectorAll?.("input[required], textarea[required]") || [],
    ).find((field) => typeof field.value === "string" && !field.value.trim());
    if (blank && form.dataset.form === "edit" && blank.name === "name") {
      this._showNameError(form, "fieldRequired");
      return;
    }
    if (blank) {
      this._flash(this.t("fieldRequired"));
      blank.focus?.();
      return;
    }
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    let ok = false;
    switch (form.dataset.form) {
      case "journal": {
        if (this._detail) {
          this._journal[this._detail.slug] = {
            rating: Math.max(0, Math.min(5, Number(values.rating) || 0)),
            note: tidy(values.note, 800),
            updated: new Date().toISOString(),
          };
          this._persistJournal();
          this._modal = "recipe";
          this._flash(this.t("uiNoteSavedOnThisDevice"));
          ok = true;
        }
        break;
      }

      case "create-list": {
        const name = tidy(values.name, 100);
        if (name) {
          const result = await this._mutate("shopping_list_create", { name }, "shopping");
          ok = result;
          if (ok) {
            const list = asArray(this._data.shopping?.lists).find((x) => x.name === name);
            if (list) this._activeList = String(list.id);
            this._render();
          }
        }
        break;
      }
      case "shopping-edit": {
        const item = this._offlineItems(asArray(this._data.shopping?.items)).find(
          (x) => String(x.id) === String(this._shoppingEditId),
        );
        if (!item) {
          this._modal = null;
          this._render();
          break;
        }
        const changes = this._shoppingEditChanges(item, values);
        if (!changes) {
          this._modal = null;
          this._render();
          break;
        }
        ok = await this._mutate(
          "shopping_update",
          { item_id: String(item.id), ...changes },
          "shopping",
          () => this._optimisticUpdate(item.id, this._shoppingEditLocal(item, changes)),
        );
        break;
      }
      case "recipe-to-list":
        if (this._detail?.id && values.list_id)
          ok = await this._mutate(
            "shopping_from_recipe",
            {
              list_id: values.list_id,
              recipe_id: this._detail.id,
              ...this._servingsListPayload(),
            },
            "shopping",
          );
        break;
      case "shopping-add":
        if (this._activeList && tidy(values.note))
          ok = await this._mutate(
            "shopping_add",
            {
              list_id: this._activeList,
              note: tidy(values.note),
              // Ask Mealie to split "250 g Nudeln" only when online; offline the text goes out as typed.
              ...(this._design.shopping_parse !== false &&
              this._hass?.connected !== false &&
              (typeof navigator === "undefined" || navigator.onLine !== false)
                ? { parse: true }
                : {}),
            },
            "shopping",
            () =>
              this._optimisticAdd("shopping", {
                id: `pending-${Date.now()}-${(this._pendingSeq = (this._pendingSeq || 0) + 1)}`,
                shoppingListId: this._activeList,
                note: tidy(values.note),
                checked: false,
              }),
          );
        break;
      case "plan":
        // A chosen recipe wins; without one, the typed meal becomes a Mealie note entry
        // (title only). The Bridge creates those for every version that undoes removals.
        if (!values.recipe_id && tidy(values.note_title)) {
          const title = tidy(values.note_title, 120);
          ok = await this._mutate(
            "mealplan_add",
            { date: values.date, meal_type: values.meal_type, title },
            "mealplan",
            () =>
              this._optimisticAdd("mealplan", {
                id: `pending-${Date.now()}-${(this._pendingSeq = (this._pendingSeq || 0) + 1)}`,
                date: values.date,
                entryType: values.meal_type,
                title,
              }),
          );
        } else if (values.recipe_id)
          ok = await this._mutate(
            "mealplan_add",
            { date: values.date, meal_type: values.meal_type, recipe_id: values.recipe_id },
            "mealplan",
            () =>
              this._optimisticAdd("mealplan", {
                id: `pending-${Date.now()}-${(this._pendingSeq = (this._pendingSeq || 0) + 1)}`,
                date: values.date,
                entryType: values.meal_type,
                recipe:
                  this._pickerChosen(values.recipe_id) ||
                  asArray(this._data.recipes?.items).find(
                    (x) => String(x.id) === String(values.recipe_id),
                  ),
              }),
          );
        break;
      case "create":
        if (tidy(values.name))
          ok = await this._mutate("recipe_create", { name: tidy(values.name, 120) }, "all");
        break;
      case "import":
        if (tidy(values.url)) {
          ok = await this._mutate("recipe_import", { url: tidy(values.url, 2000) }, "all");
          // A failed import keeps the dialog open: the typed address stays for correction.
          if (!ok && this._modal === "import") {
            const field = this.shadowRoot.querySelector('form[data-form="import"] [name="url"]');
            if (field) field.value = values.url;
          }
        }
        break;
      case "edit":
        if (this._detail && tidy(values.name)) {
          // The name is sent only when the user changed it: an existing longer name must never be cut.
          const name = String(values.name || "").trim();
          const nameChanged = name !== String(this._detail.name || "").trim();
          if (nameChanged && name.length > 120) {
            this._showNameError(form, "editorNameTooLong");
            break;
          }
          // Servings are sent only when the user changed them: a saved value outside the limits
          // (Mealie stores a float) must never block an edit of something else.
          const rawServings = String(values.servings ?? "").trim();
          const servings = rawServings === "" ? NaN : Number(rawServings);
          const savedServings = Number(this._detail.recipeServings);
          // An emptied field with a saved value above 0 is a change that cannot be sent, so it is
          // refused like any other invalid value instead of being dropped silently.
          const servingsChanged = Number.isFinite(servings)
            ? servings !== savedServings
            : rawServings !== "" || savedServings > 0;
          if (servingsChanged && !(Number.isFinite(servings) && servings > 0 && servings <= 100)) {
            // Inline only: a toast re-renders the form and would throw the typed value away.
            this._showServingsError(form);
            break;
          }
          const eol = (t) => String(t ?? "").replace(/\r\n?/g, "\n");
          const descriptionChanged =
            eol(values.description).trim() !== eol(this._detail.description).trim();
          const steps = Array.from(form.querySelectorAll("[data-step-text]"), (el) => ({
            id: el.closest("[data-editor-step]")?.dataset.stepId || "",
            text: el.value.trim(),
          })).filter((step) => step.text);
          const stored = asArray(this._detail.recipeInstructions)
            .map((step) => ({ id: step?.id || "", text: eol(instructionText(step)).trim() }))
            .filter((step) => step.text);
          const stepsChanged =
            steps.length !== stored.length ||
            steps.some((step, i) => step.id !== stored[i].id || eol(step.text) !== stored[i].text);
          const basicsChanged = nameChanged || servingsChanged || descriptionChanged;
          // Only what changed is sent, so a steps-only save never rewrites the basics.
          const payload = {
            slug: this._detail.slug,
            ...(nameChanged ? { name } : {}),
            ...(descriptionChanged ? { description: values.description || "" } : {}),
            ...(servingsChanged ? { servings } : {}),
            ...(stepsChanged ? { instructions: steps } : {}),
          };
          if (btn) {
            btn.innerHTML = `${icon("check", 14)} ${esc(this.t("uiSaving"))}`;
            btn.setAttribute("aria-busy", "true");
          }
          ok = await this._editorSubmit({ payload, basicsChanged, stepsChanged });
          if (!ok && btn) {
            btn.innerHTML = `${icon("check", 14)} ${esc(this.t("save"))}`;
          }
        }
        break;
    }
    btn?.removeAttribute("aria-busy");
    if (!ok && btn) btn.disabled = false;
  }
}

/* ATELIER_COMPONENT_METHODS */

/* BEGIN shopping sync routing: modal, click, input and lifecycle hooks for shoppingSyncMethods */
const _syncBaseModalHtml = MealieAtelierCard.prototype._modalHtml;
const _syncBaseClick = MealieAtelierCard.prototype._handleClick;
const _syncBaseInput = MealieAtelierCard.prototype._handleInput;
const _syncBaseRender = MealieAtelierCard.prototype._render;
const _syncBaseDisconnected = MealieAtelierCard.prototype.disconnectedCallback;
MealieAtelierCard.prototype._modalHtml = function () {
  return this._syncModalHtml() || _syncBaseModalHtml.call(this);
};
MealieAtelierCard.prototype._handleClick = async function (event) {
  const el = event.target?.closest?.("[data-action]");
  if (el?.dataset?.action?.startsWith("sync-")) {
    this._toast = "";
    if (await this._syncHandleClick(el)) return;
  }
  return _syncBaseClick.call(this, event);
};
MealieAtelierCard.prototype._handleInput = function (event) {
  if (this._syncHandleInput(event.target || {})) return;
  return _syncBaseInput.call(this, event);
};
const _syncBaseSubmit = MealieAtelierCard.prototype._handleSubmit;
MealieAtelierCard.prototype._handleSubmit = async function (event) {
  const form = event.target?.closest?.("[data-form]");
  if (form?.dataset?.form === "bring-login") {
    event.preventDefault();
    if (this._syncCaps().bringSetup) await this._syncBringConnect();
    return;
  }
  return _syncBaseSubmit.call(this, event);
};
MealieAtelierCard.prototype._render = function () {
  _syncBaseRender.call(this);
  this._syncAfterRender();
};
MealieAtelierCard.prototype.disconnectedCallback = function () {
  this._syncPollStop();
  return _syncBaseDisconnected.call(this);
};
/* END shopping sync routing */

class AtelierTodayCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "today" };
  }
}
class AtelierRecipeCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "recipes" };
  }
}
class AtelierMealplanCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "mealplan" };
  }
}
class AtelierShoppingCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "shopping" };
  }
}
class AtelierDiscoverCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "discover" };
  }
}
class AtelierPantryCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "pantry" };
  }
}
class AtelierFamilyCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "family" };
  }
}
class AtelierCookbookCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "cookbook" };
  }
}
class AtelierManageCard extends MealieAtelierCard {
  static getStubConfig() {
    return { mode: "manage" };
  }
}

// Native Home Assistant visual card editor (no YAML editing required).
/* ATELIER_HA_EDITOR */

const CARD_TYPES = [
  [
    "mealie-atelier-card",
    MealieAtelierCard,
    "Mealie Atelier · Complete kitchen",
    "Recipes, meal plan, shopping and management in one card",
  ],
  [
    "mealie-atelier-today",
    AtelierTodayCard,
    "Mealie Atelier · Today",
    "Today's meals and open groceries on one screen",
  ],
  [
    "mealie-atelier-recipes",
    AtelierRecipeCard,
    "Mealie Atelier · Recipes",
    "Recipe gallery with search, details and cooking mode",
  ],
  [
    "mealie-atelier-mealplan",
    AtelierMealplanCard,
    "Mealie Atelier · Meal plan",
    "Weekly planner with a searchable recipe picker",
  ],
  [
    "mealie-atelier-shopping",
    AtelierShoppingCard,
    "Mealie Atelier · Shopping",
    "Shopping lists to tick off, add to and edit, also offline",
  ],
  [
    "mealie-atelier-discover",
    AtelierDiscoverCard,
    "Mealie Atelier · Discover",
    "Discover recipes and a proposed seven-day menu",
  ],
  [
    "mealie-atelier-pantry",
    AtelierPantryCard,
    "Mealie Atelier · Pantry",
    "Pantry and staples for grocery planning",
  ],
  [
    "mealie-atelier-family",
    AtelierFamilyCard,
    "Mealie Atelier · Cook together",
    "Shared cooking sessions with helper tasks",
  ],
  [
    "mealie-atelier-cookbook",
    AtelierCookbookCard,
    "Mealie Atelier · Cookbook",
    "A print-ready A4 cookbook",
  ],
  [
    "mealie-atelier-manage",
    AtelierManageCard,
    "Mealie Atelier · Manage",
    "Create, import and edit recipes with a structured editor",
  ],
];
// German names for Home Assistant's card picker; the picker has no i18n hook of its own.
const CARD_TYPES_DE = {
  "mealie-atelier-card": [
    "Mealie Atelier · Komplette Küche",
    "Rezepte, Wochenplan, Einkauf und Verwaltung in einer Karte",
  ],
  "mealie-atelier-today": [
    "Mealie Atelier · Heute",
    "Heutige Mahlzeiten und offene Einkäufe auf einem Bildschirm",
  ],
  "mealie-atelier-recipes": [
    "Mealie Atelier · Rezepte",
    "Rezeptgalerie mit Suche, Details und Kochmodus",
  ],
  "mealie-atelier-mealplan": [
    "Mealie Atelier · Wochenplan",
    "Wochenplan mit durchsuchbarer Rezeptauswahl",
  ],
  "mealie-atelier-shopping": [
    "Mealie Atelier · Einkaufsliste",
    "Einkaufslisten zum Abhaken, Ergänzen und Bearbeiten, auch offline",
  ],
  "mealie-atelier-discover": [
    "Mealie Atelier · Kochinspo",
    "Rezeptideen und ein vorgeschlagenes Wochenmenü",
  ],
  "mealie-atelier-pantry": [
    "Mealie Atelier · Vorräte",
    "Vorräte und Basiszutaten für die Einkaufsplanung",
  ],
  "mealie-atelier-family": [
    "Mealie Atelier · Gemeinsam kochen",
    "Gemeinsame Kochsessions mit Helferaufgaben",
  ],
  "mealie-atelier-cookbook": ["Mealie Atelier · Kochbuch", "Ein druckfertiges Kochbuch in A4"],
  "mealie-atelier-manage": [
    "Mealie Atelier · Verwalten",
    "Rezepte anlegen, importieren und mit einem strukturierten Editor bearbeiten",
  ],
};
// Read per access so an in-session language switch is reflected the next time the picker opens.
const pickerGerman = () =>
  /^de\b/i.test(globalThis.document?.documentElement?.lang || globalThis.navigator?.language || "");
customElements.define("mealie-atelier-card-editor", MealieAtelierEditor);
for (const [tag, ctor, englishName, englishDescription] of CARD_TYPES) {
  if (!customElements.get(tag)) customElements.define(tag, ctor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === tag))
    window.customCards.push({
      type: tag,
      get name() {
        return (pickerGerman() && CARD_TYPES_DE[tag]?.[0]) || englishName;
      },
      get description() {
        return (pickerGerman() && CARD_TYPES_DE[tag]?.[1]) || englishDescription;
      },
      preview: false,
      documentationURL: "https://alles-automatisch.de/lernen/mealie-atelier",
    });
}
console.info(
  `%cMEALIE ATELIER ${VERSION}`,
  "background:#192b24;color:#9dcbb2;padding:5px 9px;border-radius:6px;",
);
