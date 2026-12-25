import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES } from "../data/categories";
import socket from "../socket";
import { Logo } from "../components/Bilge";
import Ust from "../components/Ust";
import KategoriSec from "../components/KategoriSec";
import Secenekler from "../components/Secenekler";
import { getPlayerName } from "../utils/playerName";

const SURELER = [15, 20, 30].map((s) => ({ value: s, label: `${s} sn` }));
const SAYILAR = [5, 10, 15, 20].map((n) => ({ value: n, label: n }));
const saat = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/* ══════════════════════════════
   ANA BİLEŞEN
══════════════════════════════ */
export default function OnlinePage() {
  const navigate = useNavigate();

  /* Profil sayfasından kaydedilen isim */
  const playerName = getPlayerName();

  const [selectedCatId,   setSelectedCatId]   = useState(null); // null = rastgele
  const [timePerQuestion, setTimePerQuestion]  = useState(20);
  const [questionCount,   setQuestionCount]    = useState(10);
  const [uiState,         setUiState]          = useState("idle"); // idle | searching | found
  const [elapsed,         setElapsed]          = useState(0);
  const [foundPlayers,    setFoundPlayers]     = useState(null);
  const [error,           setError]            = useState("");

  const elapsedTimer = useRef(null);
  const uiStateRef   = useRef("idle");
  uiStateRef.current = uiState;

  /* ── Socket bağlantısı ── */
  useEffect(() => {
    socket.connect();

    socket.on("match_queued", () => {
      setUiState("searching");
      setElapsed(0);
      elapsedTimer.current = setInterval(() => setElapsed(e => e + 1), 1000);
    });

    socket.on("match_found", ({ roomCode, category, timePerQuestion: tpq, questionCount: qc, players, hostId }) => {
      clearInterval(elapsedTimer.current);
      setFoundPlayers(players);
      setUiState("found");

      setTimeout(() => {
        socket.off("match_queued");
        socket.off("match_found");
        socket.off("error");
        navigate("/multiplayer-game", {
          state: {
            roomCode,
            category,
            timePerQuestion: tpq,
            questionCount:   qc,
            isMatchmaking:   true,
            isHost:          socket.id === hostId,
          },
        });
      }, 1800);
    });

    socket.on("error", ({ message }) => {
      setError(message);
      setUiState("idle");
    });

    return () => {
      socket.off("match_queued");
      socket.off("match_found");
      socket.off("error");
      clearInterval(elapsedTimer.current);
      if (uiStateRef.current === "searching") socket.emit("cancel_match");
    };
  }, [navigate]);

  /* ── Kategori seç / seçimi kaldır ── */
  const handleCatSelect = (cat) => {
    setSelectedCatId(prev => (prev === cat.id ? null : cat.id));
  };

  /* ── Eşleşme bul ── */
  const handleFind = () => {
    setError("");
    socket.emit("find_match", {
      playerName,
      category:        selectedCatId,
      timePerQuestion,
      questionCount,
      avatar: localStorage.getItem("quizmo_profile_avatar") || "😊",
    });
  };

  /* ── İptal ── */
  const handleCancel = () => {
    socket.emit("cancel_match");
    clearInterval(elapsedTimer.current);
    setUiState("idle");
    setElapsed(0);
  };

  const kategori = CATEGORIES.find((c) => c.id === selectedCatId);

  return (
    <>
      <Ust baslik="Online oyna" onGeri={() => { if (uiState === "searching") handleCancel(); navigate(-1); }} />

      {uiState === "searching" && (
        <main className="sayfa dar">
          <div className="kutu orta">
            <div className="arama"><Logo /></div>
            <h2 role="status">Rakip aranıyor…</h2>
            <div className="sonuc-puan" style={{ margin: "14px 0 24px", fontVariantNumeric: "tabular-nums" }}>{saat(elapsed)}</div>
            <button className="btn-secondary" onClick={handleCancel}>İptal et</button>
          </div>
        </main>
      )}

      {uiState === "found" && (
        <main className="sayfa dar">
          <div className="kutu krem orta animate-bounce-in">
            <h2 role="status">Rakip bulundu</h2>
            {foundPlayers?.length > 1 && (
              <p style={{ fontSize: "1.5rem", fontWeight: 900, margin: "18px 0", overflowWrap: "anywhere" }}>
                {foundPlayers[0].name} <span style={{ color: "#c8372d" }}>–</span> {foundPlayers[1].name}
              </p>
            )}
            <p>Oyun başlıyor…</p>
          </div>
        </main>
      )}

      {uiState === "idle" && (
        <main className="sayfa">
          <div className="kutu iki-kolon">
            <Secenekler baslik="Soru sayısı" secenekler={SAYILAR} deger={questionCount} onSec={setQuestionCount} />
            <Secenekler baslik="Soru başına süre" secenekler={SURELER} deger={timePerQuestion} onSec={setTimePerQuestion} />
          </div>
          <KategoriSec seciliId={selectedCatId} onSec={handleCatSelect} />
          {error && <div className="hata" role="alert">{error}</div>}
          <div className="alt-cubuk">
            <span>{kategori ? `${kategori.icon} ${kategori.name}` : "🎲 Rastgele kategori"}</span>
            <button className="btn-primary" onClick={handleFind}>Rakip bul</button>
          </div>
        </main>
      )}
    </>
  );
}
