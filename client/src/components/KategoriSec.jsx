import { useEffect, useRef } from "react";
import { CATEGORY_GROUPS } from "../data/categories";

/* Sağa sola kaydırılan kategori kartları */
export function KategoriSeridi({ kategoriler, seciliId, onSec }) {
  const serit = useRef(null);
  useEffect(() => {
    const s = serit.current, k = s?.querySelector("[aria-pressed=true]");
    if (k) s.scrollLeft = k.offsetLeft - (s.clientWidth - k.clientWidth) / 2;
  }, [seciliId]);

  return (
    <div className="kat-serit" ref={serit}>
      {kategoriler.map((c) => (
        <button key={c.id} className="kat" aria-pressed={seciliId === c.id} onClick={() => onSec(c)}>
          <i style={{ background: c.color }}>{c.icon}</i>
          <b>{c.name}</b>
        </button>
      ))}
    </div>
  );
}

/* Her başlık altında bir şerit: tek oyuncu, online ve oda kurma sayfaları kullanır */
export default function KategoriSec({ seciliId, onSec }) {
  return CATEGORY_GROUPS.map((g) => (
    <section key={g.id} className="kat-grup">
      <h2>{g.name.replace(/^\S+\s/, "")} <small>{g.categories.length}</small></h2>
      <KategoriSeridi kategoriler={g.categories} seciliId={seciliId} onSec={onSec} />
    </section>
  ));
}
