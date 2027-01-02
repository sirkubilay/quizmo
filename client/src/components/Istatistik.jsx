import { useNavigate, useSearchParams } from "react-router-dom";
import { CATEGORIES } from "../data/categories";
import { getGameHistory } from "../utils/achievements";
import { Ikon } from "./Bilge";
import Secenekler from "./Secenekler";
import "./istatistik.css";

const GUN = 86400000;
const DONEMLER = [
  { value: "gun",   label: "Günlük",   gun: 1,  bos: "Son 24 saatte oyun yok." },
  { value: "hafta", label: "Haftalık", gun: 7,  bos: "Son 7 günde oyun yok." },
  { value: "ay",    label: "Aylık",    gun: 30, bos: "Son 30 günde oyun yok." },
  { value: "hepsi", label: "Tümü",     gun: Infinity, bos: "Henüz oyun oynamadın." },
];
const TURLER = [
  { value: "hepsi",  label: "Tümü" },
  { value: "tek",    label: "Tek oyuncu" },
  { value: "online", label: "Online" },
];

const yuzde = (d, y) => (d + y > 0 ? Math.round((d / (d + y)) * 100) : 0);

/* Seçili dönem ve oyun türü adreste durur; ayrıntı sayfasından dönünce kaybolmaz */
export function useIstatistik() {
  const [param, setParam] = useSearchParams();
  const donem = DONEMLER.find((d) => d.value === param.get("donem")) ?? DONEMLER[3];
  const tur = TURLER.find((t) => t.value === param.get("tur")) ?? TURLER[0];
  const ayarla = (ad, deger) => setParam((p) => { p.set(ad, deger); return p; }, { replace: true });

  const simdi = new Date().getTime();
  const oyunlar = getGameHistory()
    .filter((g) => simdi - g.date <= donem.gun * GUN)
    .filter((g) => tur.value === "hepsi" || !!g.isMultiplayer === (tur.value === "online"))
    .reverse();

  const harita = {};
  for (const g of oyunlar) {
    const k = (harita[g.categoryId] ??= { dogru: 0, yanlis: 0, oyun: 0 });
    k.dogru += g.correct || 0;
    k.yanlis += g.wrong || 0;
    k.oyun += 1;
  }
  const kategoriler = CATEGORIES
    .filter((c) => harita[c.id] && harita[c.id].dogru + harita[c.id].yanlis > 0)
    .map((c) => ({ ...c, ...harita[c.id], yuzde: yuzde(harita[c.id].dogru, harita[c.id].yanlis) }))
    .sort((a, b) => b.yuzde - a.yuzde || b.dogru - a.dogru);

  return { donem, tur, ayarla, oyunlar, kategoriler, sorgu: `?sekme=stats&donem=${donem.value}&tur=${tur.value}` };
}

export function Suzgec({ donem, tur, ayarla }) {
  return (
    <>
      <Secenekler kay baslik={null} secenekler={DONEMLER} deger={donem.value} onSec={(v) => ayarla("donem", v)} />
      <Secenekler kay baslik={null} secenekler={TURLER} deger={tur.value} onSec={(v) => ayarla("tur", v)} />
    </>
  );
}

export function KategoriListesi({ kategoriler, ayrintili }) {
  return (
    <div className="ist-liste">
      {kategoriler.map((c) => (
        <div key={c.id} className="ist-kat">
          <span>{c.icon} {c.name}</span>
          <b>%{c.yuzde}</b>
          <div className="ist-cubuk"><i style={{ width: `${c.yuzde}%`, background: c.color }} /></div>
          {ayrintili && <small>{c.oyun} oyun, {c.dogru} doğru, {c.yanlis} yanlış</small>}
        </div>
      ))}
    </div>
  );
}

export function OyunListesi({ oyunlar }) {
  return (
    <div className="ist-liste">
      {oyunlar.map((g) => {
        const kat = CATEGORIES.find((c) => c.id === g.categoryId);
        const y = yuzde(g.correct, g.wrong);
        return (
          <div key={g.date} className="ist-oyun">
            <i>{kat?.icon || "🎮"}</i>
            <div>
              <b>{kat?.name || "Kaldırılan kategori"}</b>
              <small>
                {new Date(g.date).toLocaleDateString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                {g.isMultiplayer ? ", online" : ", tek oyuncu"}
              </small>
            </div>
            <div className="ist-sonuc">
              <b style={{ color: y >= 80 ? "#34d399" : y >= 50 ? "#f4b63f" : "#fb8a8a" }}>{g.correct}/{g.correct + g.wrong}</b>
              <small>%{y}</small>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Bolum({ baslik, yol, children }) {
  const navigate = useNavigate();
  return (
    <section className="kutu ist-bolum">
      <button onClick={() => navigate(yol)} aria-label={`${baslik}, tümünü göster`}>
        <h2>{baslik}</h2>
        <Ikon ad="ok" />
      </button>
      {children}
    </section>
  );
}

export function Istatistik() {
  const ist = useIstatistik();
  const { donem, oyunlar, kategoriler, sorgu } = ist;
  const dogru = oyunlar.reduce((t, g) => t + (g.correct || 0), 0);
  const yanlis = oyunlar.reduce((t, g) => t + (g.wrong || 0), 0);

  return (
    <>
      <Suzgec {...ist} />
      <div className="ist-ozet">
        {[["Oyun", oyunlar.length], ["Doğru", dogru], ["Yanlış", yanlis], ["Başarı", `%${yuzde(dogru, yanlis)}`]].map(([ad, deger]) => (
          <div key={ad}><b>{deger}</b><small>{ad}</small></div>
        ))}
      </div>
      {oyunlar.length === 0 && <p className="kutu soluk">{donem.bos}</p>}
      {kategoriler.length > 0 && (
        <Bolum baslik="Kategori performansı" yol={`/profile/kategoriler${sorgu}`}>
          <KategoriListesi kategoriler={kategoriler.slice(0, 5)} />
        </Bolum>
      )}
      {oyunlar.length > 0 && (
        <Bolum baslik="Son oyunlar" yol={`/profile/oyunlar${sorgu}`}>
          <OyunListesi oyunlar={oyunlar.slice(0, 5)} />
        </Bolum>
      )}
    </>
  );
}
