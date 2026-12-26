import { yildiz, lale, BAYKUS, HARFLER, YAZI_EN, I_ORTA } from "./cizim";

/* Çizimler cizim.js'teki sabit metinlerdir; kullanıcı verisi içermez */
export const Logo = (props) => (
  <svg viewBox="0 0 200 220" aria-hidden="true" dangerouslySetInnerHTML={{ __html: BAYKUS }} {...props} />
);

/* Kart resimleri: tek lale / karşılıklı iki yıldız */
const yaprak = "M0 0C-8 -46 -44 -72 -84 -74C-82 -34 -48 -2 0 0ZM0 0C8 -46 44 -72 84 -74C82 -34 48 -2 0 0Z";
const RESIM = {
  solo: `<path d="M100 220V120" style="stroke:var(--koyu)" stroke-width="9"/><g transform="translate(100 222)"><path d="${yaprak}" style="fill:var(--koyu)"/></g><g transform="translate(100 140) scale(1.45)">${lale("#fff6e6", "#f4b63f")}</g>`,
  online: `<path d="${yildiz(72, 82, 66)}" fill="#fff6e6"/><path d="${yildiz(72, 82, 36)}" style="fill:var(--ikinci)"/><path d="${yildiz(136, 146, 66)}" fill="#f4b63f" style="stroke:var(--ikinci)" stroke-width="9"/><path d="${yildiz(136, 146, 36)}" style="fill:var(--ikinci)"/>`,
};
export const Resim = ({ ad, ...props }) => (
  <svg viewBox="0 0 200 220" aria-hidden="true" dangerouslySetInnerHTML={{ __html: RESIM[ad] }} {...props} />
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
  canli:  "M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8",
};
export function Ikon({ ad, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d={IKON[ad]} />
    </svg>
  );
}
