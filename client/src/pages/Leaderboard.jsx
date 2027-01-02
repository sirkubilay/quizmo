import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AltMenu from "../components/AltMenu";
import Ust from "../components/Ust";
import { getWeeklyScores } from "../utils/stats";
import { getPlayerName } from "../utils/playerName";

export default function Leaderboard() {
  const navigate = useNavigate();
  const [liste, setListe] = useState(null);
  const ben = getPlayerName();

  useEffect(() => {
    getWeeklyScores(10).then(setListe);
  }, []);

  return (
    <>
      <Ust baslik="Haftalık sıralama" onGeri={() => navigate(-1)} />
      <main className="sayfa dar">
        {!liste && <p className="soluk">Yükleniyor…</p>}
        <div className="liste">
          {liste?.map((o, i) => (
            <div key={o.playerName} className={o.playerName === ben ? "kisi ben" : "kisi"}>
              <i className={`no s${i + 1}`}>{i + 1}</i>
              <div>{o.playerName}<small>{o.gamesPlayed} oyun</small></div>
              <b>{o.totalScore}</b>
            </div>
          ))}
        </div>
      </main>
      <AltMenu />
    </>
  );
}
