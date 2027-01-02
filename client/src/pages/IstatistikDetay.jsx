import { useNavigate } from "react-router-dom";
import AltMenu from "../components/AltMenu";
import Ust from "../components/Ust";
import { KategoriListesi, OyunListesi, Suzgec, useIstatistik } from "../components/Istatistik";

/* Profildeki özetin ok ile açılan ayrıntı sayfaları */
export default function IstatistikDetay({ tur }) {
  const navigate = useNavigate();
  const ist = useIstatistik();
  const kategori = tur === "kategoriler";
  const bos = kategori ? ist.kategoriler.length === 0 : ist.oyunlar.length === 0;

  return (
    <>
      <Ust baslik={kategori ? "Kategori performansı" : "Son 10 oyun"} onGeri={() => navigate(-1)} />
      <main className="sayfa dar">
        <Suzgec {...ist} />
        <section className="kutu">
          {bos ? <p className="soluk">{ist.donem.bos}</p>
            : kategori ? <KategoriListesi kategoriler={ist.kategoriler} ayrintili />
            : <OyunListesi oyunlar={ist.oyunlar.slice(0, 10)} />}
        </section>
      </main>
      <AltMenu />
    </>
  );
}
