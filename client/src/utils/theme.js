export const THEMES = [
  {
    id: "cini",
    name: "Turkuaz",
    emoji: "💠",
    gradient: "linear-gradient(180deg, #0d2c44 0%, #0a2135 100%)",
    accent: "#0f9a97",
    accent2: "#0b7b80",
    renk: { ust1: "#123a5c", ust2: "#0f5a6e", zemin: "#0a2135", govde: "#17b1ab", kart: "#12918f", koyu: "#0d7f86", ikinci: "#c8372d", benek: "#f4b63f" },
  },
  {
    id: "purple",
    name: "Mor",
    emoji: "🔮",
    gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    accent: "#7c3aed",
    accent2: "#ec4899",
    renk: { ust1: "#2f2466", ust2: "#4a2f8a", zemin: "#1c1838", govde: "#9b6bf2", kart: "#7c3aed", koyu: "#5b21b6", ikinci: "#d0317f", benek: "#f4b63f" },
  },
  {
    id: "ocean",
    name: "Okyanus",
    emoji: "🌊",
    gradient: "linear-gradient(135deg, #0c1a2e 0%, #0a3d62 50%, #1a2a4a 100%)",
    accent: "#0ea5e9",
    accent2: "#06b6d4",
    renk: { ust1: "#0c3557", ust2: "#0b5a86", zemin: "#0c1a2e", govde: "#2bb0ee", kart: "#0b7fc0", koyu: "#075985", ikinci: "#d9482b", benek: "#f4b63f" },
  },
  {
    id: "forest",
    name: "Orman",
    emoji: "🌲",
    gradient: "linear-gradient(135deg, #0a1f0a 0%, #1a3a1a 50%, #0f2a0f 100%)",
    accent: "#10b981",
    accent2: "#34d399",
    renk: { ust1: "#14401f", ust2: "#1d6a3c", zemin: "#0b200d", govde: "#34c58a", kart: "#0e8f62", koyu: "#0a6446", ikinci: "#b5651d", benek: "#f4b63f" },
  },
  {
    id: "midnight",
    name: "Gece",
    emoji: "🌙",
    gradient: "linear-gradient(135deg, #050505 0%, #0f0f0f 50%, #1a1a2e 100%)",
    accent: "#ec4899",
    accent2: "#f472b6",
    renk: { ust1: "#17171f", ust2: "#2a1830", zemin: "#0a0a0d", govde: "#f062a8", kart: "#d42f7f", koyu: "#8f1d55", ikinci: "#5b4bc4", benek: "#f4b63f" },
  },
  {
    id: "sunset",
    name: "Gün Batımı",
    emoji: "🌅",
    gradient: "linear-gradient(135deg, #1a0a00 0%, #3d1a00 50%, #2a1020 100%)",
    accent: "#f97316",
    accent2: "#ef4444",
    renk: { ust1: "#4a1d08", ust2: "#8a3412", zemin: "#200c08", govde: "#fb923c", kart: "#d9590c", koyu: "#9a3c0a", ikinci: "#c22f45", benek: "#fff6e6" },
  },
  {
    id: "ice",
    name: "Buz",
    emoji: "❄️",
    gradient: "linear-gradient(135deg, #050d1a 0%, #0a1a2e 50%, #0d2040 100%)",
    accent: "#bae6fd",
    accent2: "#e0f2fe",
    renk: { ust1: "#12304f", ust2: "#2b6489", zemin: "#0a1729", govde: "#a5dcf5", kart: "#2f86b5", koyu: "#1f5f86", ikinci: "#5a6fc0", benek: "#f4b63f" },
  },
  {
    id: "gold",
    name: "Altın",
    emoji: "✨",
    gradient: "linear-gradient(135deg, #1a1200 0%, #2d2000 50%, #1a1500 100%)",
    accent: "#fbbf24",
    accent2: "#fcd34d",
    renk: { ust1: "#3d2c00", ust2: "#6e5100", zemin: "#1a1300", govde: "#d9a11e", kart: "#a87400", koyu: "#7a5500", ikinci: "#a83a24", benek: "#fff6e6" },
  },
  {
    id: "sakura",
    name: "Sakura",
    emoji: "🌸",
    gradient: "linear-gradient(135deg, #1a0a14 0%, #2d1428 50%, #1a0a1a 100%)",
    accent: "#f472b6",
    accent2: "#e879f9",
    renk: { ust1: "#4a1a3c", ust2: "#7d2b63", zemin: "#1e0c18", govde: "#f58cc4", kart: "#d0408f", koyu: "#962a66", ikinci: "#7c4bc4", benek: "#f4b63f" },
  },
];

export function applyTheme(themeId) {
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  document.documentElement.style.setProperty("--accent", theme.accent);
  document.documentElement.style.setProperty("--accent2", theme.accent2);
  document.documentElement.style.setProperty("--body-bg", theme.gradient);
  // Üst bölüm, logo, kartlar ve şerit bu renkleri kullanır
  Object.entries(theme.renk).forEach(([ad, renk]) => document.documentElement.style.setProperty(`--${ad}`, renk));
  document.body.style.background = theme.gradient;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme.renk.ust1);
  localStorage.setItem("quizmo_theme", theme.id);
}

export function getSavedThemeId() {
  // Eski varsayılan (mor) açılışta kendiliğinden kaydediliyordu; onu bir kez Turkuaz'a taşı
  if (!localStorage.getItem("quizmo_theme_cini")) {
    localStorage.setItem("quizmo_theme_cini", "1");
    if ((localStorage.getItem("quizmo_theme") || "purple") === "purple") return "cini";
  }
  return localStorage.getItem("quizmo_theme") || "cini";
}

/* ── Renk körlüğü ── */
export const COLORBLIND_MODES = [
  { id: "none",         name: "Normal",              emoji: "👁️", filter: "none" },
  { id: "protanopia",   name: "Protanopi",            emoji: "🔴", filter: "url(#cb-protanopia)"   },
  { id: "deuteranopia", name: "Deuteranopi",          emoji: "🟢", filter: "url(#cb-deuteranopia)" },
  { id: "tritanopia",   name: "Tritanopi",            emoji: "🔵", filter: "url(#cb-tritanopia)"   },
  { id: "grayscale",    name: "Tam Renk Körlüğü",     emoji: "⬜", filter: "grayscale(100%)"        },
];

export function applyColorblindMode(modeId) {
  const mode = COLORBLIND_MODES.find((m) => m.id === modeId) || COLORBLIND_MODES[0];
  document.body.style.filter = mode.id === "none" ? "" : mode.filter;
  localStorage.setItem("quizmo_colorblind", mode.id);
}

export function getSavedColorblindMode() {
  return localStorage.getItem("quizmo_colorblind") || "none";
}
