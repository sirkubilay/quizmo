/* Tek oyunculu ve online oyunun ortak parçaları */
export const sureRengi = (kalan, toplam) =>
  kalan / toplam > 0.5 ? "#3fd0a0" : kalan / toplam > 0.25 ? "#f4b63f" : "#ff7b6b";

export function SureCubugu({ kalan, toplam }) {
  return (
    <div className="sure">
      <i style={{ width: `${(kalan / toplam) * 100}%`, background: sureRengi(kalan, toplam) }} />
    </div>
  );
}

export function SoruKutusu({ no, metin, ciftPuan }) {
  return (
    <div className={ciftPuan ? "soru cift" : "soru"}>
      <small>Soru {no}{ciftPuan && " · Çift puan"}</small>
      <p>{metin}</p>
    </div>
  );
}

/* durum: "" | dogru | yanlis | secili | soluk | gizli */
export function Sik({ harf, metin, durum = "", disabled, onClick }) {
  return (
    <button className={`sik ${durum}`} disabled={disabled || durum === "gizli"} onClick={onClick}>
      <i>{durum === "dogru" || durum === "secili" ? "✓" : durum === "yanlis" ? "✗" : harf}</i>
      <span>{metin}</span>
    </button>
  );
}

export function Joker({ ikon, ad, kullanildi, aktif, adet, disabled, onClick }) {
  const bitti = adet === 0 && !aktif;
  return (
    <button
      className={`joker${aktif ? " aktif" : kullanildi || bitti ? " bitti" : ""}`}
      disabled={disabled || kullanildi || bitti}
      title={bitti ? "Joker kalmadı" : ad}
      onClick={onClick}
    >
      <i>{ikon}</i>
      <b>{ad}</b>
      {adet > 0 && !kullanildi && <small>{adet}</small>}
    </button>
  );
}

export function Ilerleme({ toplam, simdi }) {
  return (
    <div className="ilerleme" aria-hidden="true">
      {Array.from({ length: toplam }, (_, i) => (
        <i key={i} className={i === simdi ? "simdi" : i < simdi ? "gecti" : ""} />
      ))}
    </div>
  );
}
