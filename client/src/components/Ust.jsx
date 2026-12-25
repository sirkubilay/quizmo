import { Ikon, Orgu } from "./Bilge";
import "./sayfa.css";

/* Bütün iç sayfaların ortak başlığı */
export default function Ust({ baslik, ikon, onGeri, geri = "Geri", sag }) {
  return (
    <>
      <header className="sayfa-ust">
        <Orgu id="orgu-ust" className="orgu" />
        <div>
          {onGeri && (
            <button className="geri" onClick={onGeri}>
              <Ikon ad="geri" /><span>{geri}</span>
            </button>
          )}
          <h1>{ikon && <i>{ikon}</i>}{baslik}</h1>
          {sag && <div className="sag">{sag}</div>}
        </div>
      </header>
      <div className="serit" aria-hidden="true" />
    </>
  );
}
