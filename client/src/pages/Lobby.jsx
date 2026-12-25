import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CATEGORIES } from "../data/categories";
import { getQuestions } from "../data/questions/index.js";
import socket from "../socket";
import Ust from "../components/Ust";
import PlayerAvatar from "../components/PlayerAvatar";

export default function Lobby() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isHost } = location.state || {};
  // Oda kodunu hem state'ten hem room.code'dan al — tutarsızlık olmasın
  const roomCode = location.state?.roomCode || location.state?.room?.code || "";

  const [players, setPlayers] = useState(location.state?.room?.players || []);
  const [category] = useState(location.state?.room?.category || "");
  const [copied, setCopied] = useState(false);
  const [notification, setNotification] = useState("");

  const catData = CATEGORIES.find((c) => c.id === category);

  useEffect(() => {
    if (!roomCode) { navigate("/"); return; }

    socket.on("players_updated", ({ players: newPlayers }) => {
      setPlayers(newPlayers);
    });

    socket.on("player_left", ({ playerName }) => {
      showNotification(`${playerName} odadan ayrıldı 👋`);
    });

    socket.on("host_changed", ({ newHost }) => {
      showNotification(`${newHost} artık oda sahibi 👑`);
    });

    socket.on("game_started", ({ timePerQuestion, questionCount }) => {
      navigate("/multiplayer-game", {
        state: { roomCode, category, isHost, isMatchmaking: false, timePerQuestion, questionCount },
      });
    });

    return () => {
      socket.off("players_updated");
      socket.off("player_left");
      socket.off("host_changed");
      socket.off("game_started");
    };
  }, [roomCode, navigate, category]);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3000);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReady = () => socket.emit("toggle_ready");
  const handleStart = () => {
    // Soruları host tarafında seç ve sunucuya gönder
    const questions = getQuestions(category, null, 10);
    socket.emit("start_game", { questions });
  };
  const handleLeave = () => {
    socket.disconnect();
    navigate("/");
  };

  const myPlayer     = players.find((p) => p.id === socket.id);
  const nonHosts     = players.filter((p) => !p.isHost);
  const allReady     = nonHosts.length > 0 && nonHosts.every((p) => p.isReady);
  const canStart     = isHost && players.length >= 2 && allReady;

  return (
    <>
      <Ust baslik="Oyun lobisi" geri="Odadan ayrıl" onGeri={handleLeave} />
      {notification && <div className="bildirim" role="status">{notification}</div>}
      <main className="sayfa dar">
        <div className="kutu krem orta">
          <h2>Oda kodu</h2>
          <div className="kod">{roomCode}</div>
          <button className="btn-primary" onClick={copyCode}>{copied ? "Kopyalandı" : "Kodu kopyala"}</button>
        </div>

        {catData && (
          <div className="kisi">
            <span style={{ fontSize: "1.7rem" }}>{catData.icon}</span>
            <div>{catData.name}</div>
            <span className="soluk">10 soru</span>
          </div>
        )}

        <h2>Oyuncular ({players.length})</h2>
        <div className="liste">
          {players.map((p) => (
            <div key={p.id} className={p.id === socket.id ? "kisi ben" : "kisi"}>
              <PlayerAvatar emoji={p.avatar || "😊"} size={42} />
              <div>{p.name}{p.id === socket.id && " (sen)"}{p.isHost && <small>Oda sahibi</small>}</div>
              {!p.isHost && <span>{p.isReady ? "✅ Hazır" : "Bekliyor"}</span>}
            </div>
          ))}
        </div>

        {isHost ? (
          <button className="btn-primary" onClick={handleStart} disabled={!canStart}>
            {players.length < 2
              ? "Oyuncu bekleniyor…"
              : allReady
                ? "Oyunu başlat"
                : `Hazır olanlar: ${nonHosts.filter((p) => p.isReady).length}/${nonHosts.length}`}
          </button>
        ) : myPlayer && !myPlayer.isHost && (
          <button className={myPlayer.isReady ? "btn-secondary" : "btn-primary"} onClick={handleReady}>
            {myPlayer.isReady ? "Hazır değilim" : "Hazırım"}
          </button>
        )}
      </main>
    </>
  );
}
