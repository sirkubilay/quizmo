import { CATEGORY_GROUPS } from "../data/categories";

/* Kategori karoları: tek oyuncu, online ve oda kurma sayfaları kullanır */
export default function KategoriSec({ seciliId, onSec }) {
  return CATEGORY_GROUPS.map((g) => (
    <section key={g.id} className="kat-grup">
      <h2>{g.name.replace(/^\S+\s/, "")}</h2>
      <div className="kat-izgara">
        {g.categories.map((c) => (
          <button key={c.id} className="kat" aria-pressed={seciliId === c.id} onClick={() => onSec(c)}>
            <i style={{ background: c.color }}>{c.icon}</i>
            <b>{c.name}</b>
          </button>
        ))}
      </div>
    </section>
  ));
}
