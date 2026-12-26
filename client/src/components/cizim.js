/* Selçuklu yıldızı: üst üste iki karenin dış hattı */
export function yildiz(cx, cy, r) {
  const n = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8, k = i % 2 ? r * 0.7654 : r;
    n.push(`${(cx + Math.sin(a) * k).toFixed(2)} ${(cy - Math.cos(a) * k).toFixed(2)}`);
  }
  return `M${n.join("L")}Z`;
}

/* BİLGE yazısı: Unbounded harflerinden; İ'nin noktası yıldız */
export const HARFLER = "M77.1 51.1 79.3 45.9Q90.9 46.1 98.5 49.4Q106 52.7 109.7 58.5Q113.5 64.3 113.5 71.9Q113.5 80 109.7 86.3Q106 92.7 98.6 96.3Q91.2 100 80.1 100H6.3L14 48.7L6.3 0H77.5Q91.3 0 99.1 6.5Q106.8 12.9 106.8 24.4Q106.8 30.7 103.9 36.4Q100.9 42.1 94.5 46.1Q88 50 77.1 51.1ZM33.6 93.6 22.9 80.7H72.7Q78.7 80.7 82 77.7Q85.3 74.8 85.3 69.6Q85.3 64.4 81.7 61.3Q78.1 58.1 71.1 58.1H30V39.2H67.3Q72.1 39.2 75.4 36.3Q78.7 33.5 78.7 28.5Q78.7 24.5 75.9 21.9Q73.1 19.3 67.9 19.3H23.1L33.6 6.4L40.4 48.7ZM130.1 0H157.7V100H130.1ZM206.9 0V87.7L194.5 75.5H269.3V100H179.3V0ZM386.6 56.7Q386.2 65.7 382.9 73.9Q379.7 82.1 373.5 88.5Q367.3 94.9 358 98.5Q348.7 102.1 336.5 102.1Q324.7 102.1 314.5 98.7Q304.2 95.3 296.4 88.7Q288.6 82 284.3 72.3Q279.9 62.5 279.9 50Q279.9 37.5 284.3 27.7Q288.7 18 296.7 11.3Q304.6 4.7 315.1 1.3Q325.5 -2.1 337.9 -2.1Q354.5 -2.1 366.5 2.9Q378.5 8 385.8 16.8Q393.1 25.6 395.3 37.2H367.4Q366.1 32.1 362 28.5Q357.9 24.8 351.9 22.9Q345.8 20.9 338.1 20.9Q328.7 20.9 321.9 24.2Q315.1 27.5 311.4 33.9Q307.7 40.4 307.7 50Q307.7 59.7 311.7 66.4Q315.7 73.1 323.1 76.4Q330.5 79.7 340.5 79.7Q350.2 79.7 357.7 77Q365.1 74.3 369.6 68.9Q374.1 63.6 374.7 56.1ZM343.1 67.7V48.3H396.2V100H376.6L372.7 60.4L377.9 67.7ZM501.2 40V60H428V40ZM446.8 50 440.3 90.1 429.1 77.6H505.6V100H412.7L420.3 50L412.7 0H504.9V22.4H429.1L440.3 9.9Z";
export const YAZI_EN = 512.3;
export const I_ORTA = 143.9;

/* Lale: sapın bağlandığı nokta (0,0), yukarı doğru açar (en 72, boy 84) */
export const lale = (dis, orta) =>
  `<path d="M0 0C-34 -4 -42 -38 -34 -76C-16 -66 -4 -44 0 0Z" fill="${dis}"/><path d="M0 0C34 -4 42 -38 34 -76C16 -66 4 -44 0 0Z" fill="${dis}"/><path d="M0 0C-22 -22 -18 -58 0 -86C18 -58 22 -22 0 0Z" fill="${orta}"/>`;

/* Logo: gözleri Selçuklu yıldızı, göğsü lale olan baykuş (200×220) */
const goz = (x) =>
  `<circle cx="${x}" cy="84" r="38" fill="#fff6e6" style="stroke:var(--govde)" stroke-width="7"/><path d="${yildiz(x, 84, 27)}" style="fill:var(--ust1)"/><circle cx="${x}" cy="84" r="9.5" fill="#f4b63f"/>`;
const kanat = '<path d="M14 92C46 104 60 146 46 202C22 184 8 140 14 92Z" style="fill:var(--koyu)"/><path d="M24 122C36 136 41 154 40 172" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/>';
export const BAYKUS =
  '<path d="M22 6C44 26 72 32 100 32C128 32 156 26 178 6C190 42 194 82 188 126C180 184 148 216 100 216C52 216 20 184 12 126C6 82 10 42 22 6Z" style="fill:var(--govde)"/>' +
  '<path d="M100 112C140 112 156 136 152 164C147 194 128 208 100 208C72 208 53 194 48 164C44 136 60 112 100 112Z" fill="#fff6e6"/>' +
  `<g transform="translate(100 198) scale(.66)"><path d="M0 0C-16 -30 -46 -34 -62 -28C-52 -8 -26 6 0 0ZM0 0C16 -30 46 -34 62 -28C52 -8 26 6 0 0Z" style="fill:var(--govde)"/>${lale("#d8402f", "#f4b63f")}</g>` +
  kanat + `<g transform="matrix(-1 0 0 1 200 0)">${kanat}</g>` + goz(62) + goz(138) +
  '<path d="M100 92C111 100 111 114 100 128C89 114 89 100 100 92Z" fill="#f4b63f"/>' +
  `<path d="${yildiz(100, 47, 11)}" style="fill:var(--benek)"/>`;
