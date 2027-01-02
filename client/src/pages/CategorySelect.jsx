import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CATEGORIES, QUESTION_COUNTS } from "../data/categories";
import AltMenu from "../components/AltMenu";
import Ust from "../components/Ust";
import KategoriSec from "../components/KategoriSec";
import Secenekler from "../components/Secenekler";

const SURELER = [15, 20, 30].map((s) => ({ value: s, label: `${s} sn` }));
const SAYILAR = QUESTION_COUNTS.map((n) => ({ value: n, label: n }));

export default function CategorySelect() {
  const navigate = useNavigate();
  const location = useLocation();
  const mode = location.state?.mode || "solo";

  const [kategori, setKategori]               = useState(() => CATEGORIES.find((c) => c.id === location.state?.kategoriId) ?? null);
  const [ayarlarda, setAyarlarda]             = useState(!!kategori);
  const [questionCount, setQuestionCount]     = useState(10);
  const [timePerQuestion, setTimePerQuestion] = useState(20);

  const sec = (cat) => {
    setKategori(cat);
    setAyarlarda(true);
    window.scrollTo(0, 0);
  };

  const basla = () => {
    const state = { category: kategori, questionCount, timePerQuestion };
    if (mode === "create") navigate("/create-room", { state });
    else navigate("/game", { state: { ...state, mode: "solo" } });
  };

  if (!ayarlarda) {
    return (
      <>
        <Ust baslik="Kategori seç" onGeri={() => navigate(-1)} />
        <main className="sayfa">
          <KategoriSec seciliId={kategori?.id} onSec={sec} />
        </main>
        {mode === "solo" && <AltMenu />}
      </>
    );
  }

  return (
    <>
      <Ust baslik="Oyun ayarları" onGeri={() => setAyarlarda(false)} />
      <main className="sayfa dar">
        <div className="secili-kat">
          <i style={{ background: kategori.color }}>{kategori.icon}</i>
          <b>{kategori.name}</b>
          <button onClick={() => setAyarlarda(false)}>Değiştir</button>
        </div>
        <div className="kutu">
          <Secenekler baslik="Soru sayısı" secenekler={SAYILAR} deger={questionCount} onSec={setQuestionCount} />
        </div>
        <div className="kutu">
          <Secenekler baslik="Soru başına süre" secenekler={SURELER} deger={timePerQuestion} onSec={setTimePerQuestion} />
        </div>
        <button className="btn-primary" onClick={basla}>
          {mode === "create" ? "Oda oluştur" : "Oyunu başlat"}
        </button>
      </main>
    </>
  );
}
