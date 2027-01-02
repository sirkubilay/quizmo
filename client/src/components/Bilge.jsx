import { yildiz, BAYKUS, HARFLER, YAZI_EN, I_ORTA } from "./cizim";

/* Çizimler cizim.js'teki sabit metinlerdir; kullanıcı verisi içermez */
export const Logo = (props) => (
  <svg viewBox="0 0 200 220" aria-hidden="true" dangerouslySetInnerHTML={{ __html: BAYKUS }} {...props} />
);

export function BilgeYazi(props) {
  return (
    <svg viewBox={`0 -44 ${YAZI_EN} 146`} role="img" aria-label="BİLGE" {...props}>
      <path d={HARFLER} fill="currentColor" />
      <path d={yildiz(I_ORTA, -24, 18)} fill="#f4b63f" />
    </svg>
  );
}

/* Üst bölümün zemini: yıldız örgüsü, yalnızca ince çizgi */
export function Orgu({ id, ...props }) {
  return (
    <svg aria-hidden="true" {...props}>
      <defs>
        <pattern id={id} width="120" height="120" patternUnits="userSpaceOnUse">
          <path d={yildiz(60, 60, 60) + yildiz(60, 60, 30)} fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

const IKON = {
  geri:   "M19 12H5M11 6l-6 6 6 6",
  ok:     "M5 12h14M13 6l6 6-6 6",
  oda:    "M4 11l8-7 8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM12 11v6M9 14h6",
  katil:  "M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M4 12h11M11 8l4 4-4 4",
  profil: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0",
  ev:     "M4 11.5l8-7 8 7V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z",
  kategori: "M5 4h5v6H5zM14 4h5v6h-5zM5 14h5v6H5zM14 14h5v6h-5z",
  kupa:   "M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.5c0 3 1.3 4.6 3.8 5M16 6h3.5c0 3-1.3 4.6-3.8 5M12 14v3.5M8.5 20h7M10 20c0-1.5.7-2.5 2-2.5s2 1 2 2.5",
  tekrar: "M5 12a7 7 0 1 0 2.2-5.1M5 4.5V8h3.5",
  hedef:  "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  canli:  "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8",
};
export function Ikon({ ad, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d={IKON[ad]} />
    </svg>
  );
}
