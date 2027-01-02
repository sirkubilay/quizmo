import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CATEGORIES } from "../data/categories";
import { getQuestions } from "../data/questions/index.js";
import { goruldu } from "../utils/gorulenler";
import { odadaGorulenler } from "../utils/odaGorulenler";
import socket from "../socket";
import Ust from "../components/Ust";
import { Ilerleme, Joker, SoruKutusu, Sik, SureCubugu, sureRengi } from "../components/Oyun";
import PlayerName from "../components/PlayerName";
import { saveDailyScore, saveLocalStats, saveWeeklyScore } from "../utils/stats";
import { getJokers, useJoker } from "../utils/jokers";
import { saveGameResult, checkAchievements, dispatchAchievements } from "../utils/achievements";
import { addXP, calcGameXP } from "../utils/xp";
import { updateDailyQuestProgress } from "../utils/dailyQuest";

// Varsayılan süre — location.state'ten ya da question_start'tan override edilir
const DEFAULT_TIME = 20;

function fisherYates(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ══════════════════════════════
   COUNTDOWN PHASE
══════════════════════════════ */
function CountdownPhase() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count <= 0) return;
    const t = setTimeout(() => setCount(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", minHeight: "70vh", gap: "20px",
    }}>
      <div style={{
        fontSize: "0.88rem", fontWeight: 700,
        color: "#b4c6d4",
        
      }}>
        Hazır ol
      </div>

      <div
        key={count}
        style={{
          fontSize: count === 0 ? "3.5rem" : "9rem",
          fontWeight: 900,
          lineHeight: 1,
          background: "linear-gradient(#f4b63f, #f4b63f)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          animation: "mp-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        }}
      >
        {count === 0 ? "Başla!" : count}
      </div>

      <style>{`
        @keyframes mp-pop {
          from { transform: scale(0.2); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/* ══════════════════════════════
   QUESTION RESULTS (soru arası)
══════════════════════════════ */
function QuestionResults({ correctAnswer, results, players, myId, isLast }) {
  const myResult = results.find(r => r.id === myId);
  const sorted   = [...players].sort((a, b) => b.score - a.score);

  const resultsByPlayer = Object.fromEntries(results.map(r => [r.id, r]));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", animation: "mp-fadein 0.4s ease" }}>

      {/* Kişisel sonuç banner */}
      <div style={{
        padding: "24px",
        borderRadius: "20px",
        background: myResult?.correct
          ? "linear-gradient(135deg, rgba(16,185,129,0.22), rgba(16,185,129,0.08))"
          : "linear-gradient(135deg, rgba(239,68,68,0.22), rgba(239,68,68,0.08))",
        border: `1.5px solid ${myResult?.correct ? "rgba(16,185,129,0.45)" : "rgba(239,68,68,0.45)"}`,
        textAlign: "center",
      }}>
        <div style={{ fontSize: "3rem", marginBottom: "10px" }}>
          {myResult?.correct ? "✅" : myResult?.answer ? "❌" : "⏰"}
        </div>
        <div style={{ fontWeight: 900, fontSize: "1.2rem", color: myResult?.correct ? "#6ee7b7" : "#fca5a5", marginBottom: "6px" }}>
          {myResult?.correct
            ? `+${myResult.points} puan kazandın!`
            : myResult?.answer
              ? "Yanlış cevap"
              : "Süre doldu!"}
        </div>
        <div style={{ fontSize: "0.84rem", color: "#b4c6d4" }}>
          Doğru cevap:{" "}
          <strong style={{ color: "#6ee7b7" }}>{correctAnswer}</strong>
        </div>
      </div>

      {/* Anlık sıralama */}
      <div className="glass-card" style={{ padding: "22px" }}>
        <div style={{
          fontSize: "0.72rem", fontWeight: 700,
          color: "#b4c6d4",
          
          marginBottom: "14px",
        }}>
          Anlık Sıralama
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {sorted.map((p, i) => {
            const res    = resultsByPlayer[p.id];
            const gained = res?.correct ? res.points : 0;
            return (
              <div
                key={p.id}
                style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "11px 14px", borderRadius: "13px",
                  background: p.id === myId
                    ? "color-mix(in srgb, var(--accent) 18%, transparent)"
                    : "rgba(255,255,255,0.04)",
                  border: `1px solid ${p.id === myId ? "color-mix(in srgb, var(--accent) 35%, transparent)" : "rgba(255,255,255,0.07)"}`,
                }}
              >
                {/* Sıra */}
                <div style={{
                  width: "26px", textAlign: "center", fontWeight: 900,
                  fontSize: "0.95rem",
                  color: i === 0 ? "#fcd34d" : i === 1 ? "#9ca3af" : i === 2 ? "#cd7c2f" : "#b4c6d4",
                }}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}.`}
                </div>

                <div style={{ flex: 1, fontWeight: 700, fontSize: "0.92rem" }}>{p.name}</div>

                {/* Bu turda kazandığı puan */}
                {gained > 0 && (
                  <div style={{
                    fontSize: "0.72rem", fontWeight: 800,
                    color: "#6ee7b7",
                    background: "rgba(16,185,129,0.12)",
                    border: "1px solid rgba(16,185,129,0.25)",
                    borderRadius: "8px", padding: "2px 8px",
                  }}>
                    +{gained}
                  </div>
                )}
                {res && !res.correct && res.answer && (
                  <div style={{ fontSize: "0.72rem", color: "#fca5a5" }}>✗</div>
                )}
                {res && !res.answer && (
                  <div style={{ fontSize: "0.72rem", color: "#b4c6d4" }}>⏰</div>
                )}

                {/* Toplam skor */}
                <div style={{ fontWeight: 900, fontSize: "1rem", color: "#f4b63f", minWidth: "40px", textAlign: "right" }}>
                  {p.score}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ textAlign: "center", color: "#b4c6d4", fontSize: "0.8rem", fontWeight: 600 }}>
        {isLast ? "Oyun bitiyor…" : "Sonraki soru geliyor…"}
      </div>

      <style>{`
        @keyframes mp-fadein {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

/* ══════════════════════════════
   GAME OVER / FİNAL SIRALAMASI
══════════════════════════════ */
function GameOverScreen({ players, myId, onHome, onRematch, onLobby, lobbyOpen, rematchVoted, rematchInfo, earnedXP, correctCount, wrongCount }) {
  const sorted  = [...players].sort((a, b) => b.score - a.score);
  const myRank  = sorted.findIndex(p => p.id === myId) + 1;
  const myP     = sorted.find(p => p.id === myId);

  const trophy  = myRank === 1 ? "🏆" : myRank === 2 ? "🥈" : myRank === 3 ? "🥉" : "🎮";
  const msg     = myRank === 1 ? "Tebrikler, kazandın!" : myRank <= 3 ? "Harika iş!" : "İyi oynadın!";

  const [copied, setCopied] = useState(false);
  const handleShare = async () => {
    const text = `${trophy} Multiplayer Quiz\n${myRank}. sıra · ${myP?.score || 0} puan\n\nBİLGE'de oyna!`;
    if (navigator.share) {
      try { await navigator.share({ title: "BİLGE Sonucu", text }); } catch {}
    } else {
      navigator.clipboard.writeText(text).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", animation: "mp-fadein 0.5s ease" }}>

      {/* Kişisel özet */}
      <div className="glass-card" style={{ padding: "36px", textAlign: "center" }}>
        <div style={{ fontSize: "5rem", marginBottom: "12px", filter: "drop-shadow(0 0 20px rgba(255,255,255,0.25))" }}>
          {trophy}
        </div>
        <h2 style={{
          fontWeight: 900, fontSize: "1.9rem", margin: "0 0 8px",
          background: "linear-gradient(#f4b63f, #f4b63f)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          {msg}
        </h2>
        {myP && (
          <p style={{ color: "#b4c6d4", margin: 0, fontSize: "0.9rem" }}>
            <PlayerName name={myP.name} style={{ fontWeight: 700 }} />
            {" · "}
            <strong style={{ color: "#f4b63f" }}>{myP.score} puan</strong>
            {" · "}
            {myRank}. sıra
          </p>
        )}
      </div>

      {/* Final sıralama */}
      <div className="glass-card" style={{ padding: "24px" }}>
        <div style={{
          fontSize: "0.72rem", fontWeight: 700,
          color: "#b4c6d4",
          
          marginBottom: "16px",
        }}>
          Final Sıralaması
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {sorted.map((p, i) => (
            <div
              key={p.id}
              style={{
                display: "flex", alignItems: "center", gap: "14px",
                padding: "14px 16px", borderRadius: "14px",
                background: p.id === myId
                  ? "linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, transparent), color-mix(in srgb, var(--accent) 12%, transparent))"
                  : i === 0
                  ? "linear-gradient(135deg, rgba(245,158,11,0.1), rgba(245,158,11,0.04))"
                  : "rgba(255,255,255,0.04)",
                border: `1px solid ${
                  p.id === myId
                    ? "color-mix(in srgb, var(--accent) 35%, transparent)"
                    : i === 0
                    ? "rgba(245,158,11,0.25)"
                    : "rgba(255,255,255,0.07)"
                }`,
              }}
            >
              <div style={{ fontSize: "1.5rem", width: "34px", textAlign: "center" }}>
                {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}`}
              </div>

              <div style={{ flex: 1, fontWeight: 700, fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "8px" }}>
                {p.id === myId
                  ? <PlayerName name={p.name} style={{ fontWeight: 700, fontSize: "0.95rem" }} />
                  : p.name
                }
                {p.id === myId && (
                  <span style={{
                    fontSize: "0.68rem", background: "color-mix(in srgb, var(--accent) 30%, transparent)",
                    color: "#f4b63f", padding: "2px 8px", borderRadius: "10px",
                  }}>
                    Sen
                  </span>
                )}
              </div>

              <div style={{
                fontWeight: 900, fontSize: "1.15rem",
                color: i === 0 ? "#fcd34d" : i === 1 ? "#d1d5db" : i === 2 ? "#cd7c2f" : "#f4b63f",
              }}>
                {p.score}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* XP Kazanımı */}
      {earnedXP > 0 && (
        <div style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.35)", borderRadius: "16px", padding: "16px 18px", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "1.8rem" }}>⚡</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 900, fontSize: "1.1rem", color: "#fcd34d" }}>+{earnedXP} XP Kazandın!</div>
            <div style={{ fontSize: "0.72rem", color: "#b4c6d4", marginTop: "3px" }}>
              {correctCount} doğru × 15 = +{(correctCount || 0) * 15} · Online bonus: +20
            </div>
          </div>
        </div>
      )}

      {/* Paylaş */}
      <button
        onClick={handleShare}
        style={{
          padding: "13px", borderRadius: "14px",
          border: "1.5px solid rgba(255,255,255,0.15)",
          background: copied ? "rgba(16,185,129,0.18)" : "rgba(255,255,255,0.07)",
          color: "white", fontFamily: "Nunito, sans-serif", fontWeight: 700,
          fontSize: "0.95rem", cursor: "pointer", transition: "all 0.2s",
        }}
      >
        {copied ? "Kopyalandı!" : "Sonucu Paylaş"}
      </button>

      {/* Yeniden Oyna */}
      {onRematch && !lobbyOpen && (
        <button
          className="btn-primary"
          onClick={onRematch}
          disabled={rematchVoted}
          style={{ padding: "16px", fontSize: "1rem", opacity: rematchVoted ? 0.7 : 1 }}
        >
          {rematchVoted
            ? rematchInfo
              ? `${rematchInfo.count}/${rematchInfo.total} hazır…`
              : "Bekleniyor…"
            : "Yeniden Oyna"}
        </button>
      )}

      {onLobby && (
        <button className={lobbyOpen ? "btn-primary" : "btn-secondary"} onClick={onLobby} style={{ padding: "14px", fontSize: "0.95rem" }}>
          Lobiye Dön
        </button>
      )}

      <button
        className="btn-secondary"
        onClick={onHome}
        style={{ padding: "14px", fontSize: "0.95rem" }}
      >
        Ana Menüye Dön
      </button>

      <style>{`
        @keyframes mp-fadein {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

/* ══════════════════════════════
   ANA OYUN BİLEŞENİ
══════════════════════════════ */
export default function MultiplayerGame() {
  const navigate = useNavigate();
  const location = useLocation();
  const { roomCode, category: categoryId, isMatchmaking, isHost, timePerQuestion: initTime, questionCount: initQCount } = location.state || {};

  const catData = CATEGORIES.find(c => c.id === categoryId);

  /* ─ Oyun durumu ─ */
  const [phase,          setPhase]          = useState("countdown");
  // countdown | question | answered | results | finished

  const [question,       setQuestion]       = useState(null);
  const [shuffledOpts,   setShuffledOpts]   = useState([]);
  const [questionIndex,  setQuestionIndex]  = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(10);
  const [timeLeft,       setTimeLeft]       = useState(initTime || DEFAULT_TIME);
  const [totalTime,      setTotalTime]      = useState(initTime || DEFAULT_TIME);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answeredCount,  setAnsweredCount]  = useState(0);
  const [playerCount,    setPlayerCount]    = useState(0);

  /* ─ Jokerler ─ */
  const [jokerCounts,   setJokerCounts]   = useState({ fifty: 0, doubleAnswer: 0, doublePoints: 0 });
  const [fiftyUsed,     setFiftyUsed]     = useState(false);
  const [hiddenOpts,    setHiddenOpts]    = useState(new Set());  // gizlenen şıkların metni
  const [dblAnsUsed,    setDblAnsUsed]    = useState(false);
  const [dblAnsActive,  setDblAnsActive]  = useState(false);
  const [firstWrong,    setFirstWrong]    = useState(null);
  const [dblPtUsed,     setDblPtUsed]     = useState(false);
  const [dblPtActive,   setDblPtActive]   = useState(false);

  /* ─ Soru sonu ─ */
  const [correctAnswer,    setCorrectAnswer]    = useState(null);
  const [questionResults,  setQuestionResults]  = useState([]);
  const [players,          setPlayers]          = useState([]);
  const [isLast,           setIsLast]           = useState(false);

  /* ─ Oyun sonu ─ */
  const [finalPlayers, setFinalPlayers] = useState([]);
  const [earnedXP,     setEarnedXP]     = useState(0);
  const [myCorrect,    setMyCorrect]    = useState(0);
  const [myWrong,      setMyWrong]      = useState(0);

  /* ─ Rematch ─ */
  const [rematchVoted, setRematchVoted] = useState(false);
  const [lobbyOpen,    setLobbyOpen]    = useState(false); // biri lobiye döndü
  const [rematchInfo,  setRematchInfo]  = useState(null); // { count, total }

  /* ─ UI ─ */
  const [showExitModal, setShowExitModal] = useState(false);
  const [notification,  setNotification]  = useState("");

  const timerRef      = useRef(null);
  const watchdogRef   = useRef(null); // "results" fazında Q2 gelmezse devreye girer
  const correctRef    = useRef(0);
  const wrongRef      = useRef(0);
  const firstTryRef   = useRef(null); // Çift Cevap'ta ilk seçilen şık
  const hostRef       = useRef(!!isHost); // oda sahibi oyun sırasında değişebilir
  const myId          = socket.id;

  const showNotif = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleExit = () => {
    socket.disconnect();
    navigate("/");
  };

  /* ─ Joker sayılarını yükle ─ */
  useEffect(() => {
    setJokerCounts(getJokers());
  }, []);

  /* ─ Her yeni soruda joker durumlarını sıfırla ─ */
  useEffect(() => {
    if (phase === "question") {
      setHiddenOpts(new Set());
      setDblAnsActive(false);
      setFirstWrong(null);
      setDblPtActive(false);
    }
  }, [questionIndex]);

  // Odadakilerin görmediği sorulardan seçip oyunu başlatır (yalnızca host)
  const sorulariGonder = async () => {
    const odadaki = await odadaGorulenler(categoryId);
    socket.emit("start_game", { questions: getQuestions(categoryId, null, initQCount || 10, odadaki) });
  };

  /* ─ Güvenlik yönlendirmesi + matchmaking auto-start ─ */
  useEffect(() => {
    if (!roomCode) { navigate("/"); return; }

    // Matchmaking modunda host soruları seçer ve oyunu başlatır
    // (Lobby yok, kullanıcı buton tıklamaz — otomatik)
    if (isMatchmaking && isHost) {
      sorulariGonder();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ─ Yeniden bağlanma (oyundan düşme koruması) ─ */
  useEffect(() => {
    const playerName = (localStorage.getItem("quizmo_profile_name") || "").trim()
      || `Misafir${localStorage.getItem("quizmo_guest_id") || ""}`;

    const onReconnect = () => {
      if (roomCode) {
        socket.emit("rejoin_room", { roomCode, playerName });
      }
    };
    socket.on("connect", onReconnect);
    return () => socket.off("connect", onReconnect);
  }, [roomCode]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ─ Socket dinleyicileri ─ */
  useEffect(() => {
    if (!socket.connected) socket.connect();

    const onQuestionStart = ({ question: q, index, total, timeLimit }) => {
      clearTimeout(watchdogRef.current); // soru geldi, watchdog'u iptal et
      clearInterval(timerRef.current);
      setQuestion(q);
      goruldu(categoryId, q);
      setShuffledOpts(fisherYates(q.options));
      setQuestionIndex(index);
      setTotalQuestions(total);
      setTotalTime(timeLimit);
      setTimeLeft(timeLimit);
      setSelectedAnswer(null);
      setAnsweredCount(0);
      setPhase("question");
    };

    const onFirstTryWrong = () => {
      setFirstWrong(firstTryRef.current);
      setSelectedAnswer(null);
      setPhase("question");
    };

    const onPlayerAnswered = ({ count, total }) => {
      setAnsweredCount(count);
      setPlayerCount(total);
    };

    const onQuestionEnd = ({ correctAnswer: ca, results, players: updatedPlayers, isLast: last }) => {
      clearInterval(timerRef.current);
      const myResult = results.find(r => r.id === socket.id);
      if (myResult?.correct) correctRef.current++;
      else if (myResult?.answer) wrongRef.current++;
      setCorrectAnswer(ca);
      setQuestionResults(results);
      setPlayers(updatedPlayers);
      setIsLast(last);
      setPhase("results");

      // Son soru değilse: sonraki question_start gelmezse 7s sonra zorla yeniden bağlan
      if (!last) {
        clearTimeout(watchdogRef.current);
        watchdogRef.current = setTimeout(() => {
          const pName = (localStorage.getItem("quizmo_profile_name") || "").trim()
            || `Misafir${localStorage.getItem("quizmo_guest_id") || ""}`;
          socket.emit("rejoin_room", { roomCode, playerName: pName });
        }, 7000);
      }
    };

    const onGameOver = ({ players: finalP }) => {
      clearInterval(timerRef.current);
      const sorted   = [...finalP].sort((a, b) => b.score - a.score);
      const myPlayer = finalP.find(p => p.id === socket.id);
      if (myPlayer) {
        saveWeeklyScore(myPlayer.name, myPlayer.score);
        saveDailyScore(myPlayer.name, myPlayer.score);
        saveLocalStats(categoryId, correctRef.current, wrongRef.current);
        const myRank = sorted.findIndex(p => p.id === socket.id) + 1;
        const result = {
          categoryId,
          correct: correctRef.current,
          wrong:   wrongRef.current,
          score:   myPlayer.score,
          isMultiplayer: true,
          rank: myRank,
          allJokersUsed: false,
        };
        saveGameResult(result);
        const unlocked = checkAchievements(result);
        dispatchAchievements(unlocked);
        const xp = calcGameXP(correctRef.current, wrongRef.current, true);
        addXP(xp);
        setEarnedXP(xp);
        setMyCorrect(correctRef.current);
        setMyWrong(wrongRef.current);
        updateDailyQuestProgress(result);
      }
      setFinalPlayers(finalP);
      setPhase("finished");
    };

    const onFiftyResult = ({ hide }) => {
      if (!useJoker("fifty")) return;
      setHiddenOpts(new Set(hide));
      setFiftyUsed(true);
      setJokerCounts(getJokers());
    };

    const onPlayersUpdated = ({ players: list }) => {
      hostRef.current = !!list.find(p => p.id === socket.id)?.isHost;
    };

    const onLobbyOpened = ({ playerName }) => {
      setLobbyOpen(true);
      showNotif(`${playerName} lobiye döndü`);
    };

    const onLobbyState = ({ roomCode: code, room }) => {
      navigate("/lobby", { state: { roomCode: code, room } });
    };

    const onPlayerLeft = ({ playerName }) => {
      showNotif(`${playerName} oyundan ayrıldı 👋`);
    };

    const onRematchVoteUpdate = ({ count, total }) => {
      setRematchInfo({ count, total });
    };

    const onRematchReady = () => {
      // Tüm state'i sıfırla, countdown'a dön
      clearInterval(timerRef.current);
      setPhase("countdown");
      setQuestion(null);
      setShuffledOpts([]);
      setQuestionIndex(0);
      setSelectedAnswer(null);
      setAnsweredCount(0);
      setCorrectAnswer(null);
      setQuestionResults([]);
      setFinalPlayers([]);
      setIsLast(false);
      setRematchVoted(false);
      setRematchInfo(null);
      correctRef.current = 0;
      wrongRef.current   = 0;

      // Host yeni soruları gönderir
      if (hostRef.current) {
        sorulariGonder();
      }
    };

    socket.on("question_start",       onQuestionStart);
    socket.on("player_answered",      onPlayerAnswered);
    socket.on("first_try_wrong", onFirstTryWrong);
    socket.on("fifty_result",         onFiftyResult);
    socket.on("question_end",         onQuestionEnd);
    socket.on("game_over",            onGameOver);
    socket.on("player_left",          onPlayerLeft);
    socket.on("players_updated",      onPlayersUpdated);
    socket.on("lobby_opened",         onLobbyOpened);
    socket.on("lobby_state",          onLobbyState);
    socket.on("rematch_vote_update",  onRematchVoteUpdate);
    socket.on("rematch_ready",        onRematchReady);

    return () => {
      socket.off("question_start",       onQuestionStart);
      socket.off("player_answered",      onPlayerAnswered);
      socket.off("first_try_wrong", onFirstTryWrong);
      socket.off("fifty_result",         onFiftyResult);
      socket.off("question_end",         onQuestionEnd);
      socket.off("game_over",            onGameOver);
      socket.off("player_left",          onPlayerLeft);
      socket.off("players_updated",      onPlayersUpdated);
      socket.off("lobby_opened",         onLobbyOpened);
      socket.off("lobby_state",          onLobbyState);
      socket.off("rematch_vote_update",  onRematchVoteUpdate);
      socket.off("rematch_ready",        onRematchReady);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ─ Geri sayım zamanlayıcısı ─ */
  useEffect(() => {
    if (phase !== "question") {
      clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [phase, question]);

  /* ─ Joker: Yarı Yarıya ─ */
  const useJokerFifty = () => {
    if (fiftyUsed || phase !== "question" || selectedAnswer) return;
    // Doğru cevabı yalnızca sunucu biliyor; joker, cevabı gelince düşülür (onFiftyResult)
    if (getJokers().fifty > 0) socket.emit("use_fifty");
  };

  /* ─ Joker: Çift Cevap ─ */
  const useJokerDbl = () => {
    if (dblAnsUsed || phase !== "question" || selectedAnswer) return;
    if (!useJoker("doubleAnswer")) return;
    setDblAnsUsed(true);
    setDblAnsActive(true);
    setJokerCounts(getJokers());
  };

  /* ─ Joker: Çift Puan ─ */
  const useJokerPts = () => {
    if (dblPtUsed || phase !== "question" || selectedAnswer) return;
    if (!useJoker("doublePoints")) return;
    setDblPtUsed(true);
    setDblPtActive(true);
    setJokerCounts(getJokers());
  };

  /* ─ Cevap seç ─ */
  const handleAnswer = (opt, idx) => {
    if (phase !== "question" || timeLeft === 0) return;
    if (hiddenOpts.has(opt) || idx === firstWrong) return;

    if (dblAnsActive && firstWrong === null) {
      // Çift cevap: ilk deneme. Sunucu yanlışsa "first_try_wrong" gönderir, doğruysa kaydeder
      if (selectedAnswer !== null) return;
      firstTryRef.current = idx;
      setSelectedAnswer(opt);
      setPhase("answered");
      socket.emit("player_answer", { answer: opt, doublePts: dblPtActive, doubleAns: true });
      return;
    }

    if (selectedAnswer !== null) return; // zaten cevaplandı

    setSelectedAnswer(opt);
    setPhase("answered");
    socket.emit("player_answer", { answer: opt, doublePts: dblPtActive });
    setDblPtActive(false);
  };

  /* ═══════════════════════ RENDER ═══════════════════════ */

  /* ─ Çıkış modal + bildirim (ortak) ─ */
  const ExitModal = () => (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: "20px",
    }}>
      <div className="glass-card" style={{ padding: "32px", maxWidth: "360px", width: "100%", textAlign: "center" }}>
        <div style={{ fontSize: "2.8rem", marginBottom: "14px" }}>🚪</div>
        <h3 style={{ fontWeight: 900, fontSize: "1.2rem", margin: "0 0 10px" }}>Oyundan Çıkılsın mı?</h3>
        <p style={{ color: "#b4c6d4", fontSize: "0.86rem", margin: "0 0 24px" }}>
          Çıkarsan rakibin otomatik kazanır.
        </p>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            className="btn-secondary"
            onClick={() => setShowExitModal(false)}
            style={{ flex: 1, padding: "12px" }}
          >
            İptal
          </button>
          <button
            className="btn-danger"
            onClick={handleExit}
            style={{ flex: 1, padding: "12px" }}
          >
            Çık
          </button>
        </div>
      </div>
    </div>
  );

  const Notification = () => notification ? (
    <div style={{
      position: "fixed", top: "20px", left: "50%", transform: "translateX(-50%)",
      background: "var(--ust1)", backdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.15)", borderRadius: "14px",
      padding: "12px 24px", fontWeight: 700, fontSize: "0.9rem",
      zIndex: 900, whiteSpace: "nowrap",
      animation: "mp-fadein 0.3s ease",
    }}>
      {notification}
    </div>
  ) : null;

  const ustBar = (sag) => (
    <Ust
      baslik={catData?.name || "Online"} ikon={catData?.icon}
      geri="Çık" onGeri={() => setShowExitModal(true)} sag={sag}
    />
  );

  /* Countdown */
  if (phase === "countdown") {
    return (
      <div style={{ minHeight: "100vh", position: "relative" }}>
        {ustBar()}
        {showExitModal && <ExitModal />}
        <Notification />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "720px", margin: "0 auto", padding: "40px 20px" }}>
          <CountdownPhase />
        </div>
      </div>
    );
  }

  const handleRematch = () => {
    setRematchVoted(true);
    socket.emit("want_rematch");
  };

  /* Oyun bitti */
  if (phase === "finished") {
    return (
      <div style={{ minHeight: "100vh", position: "relative" }}>
        <Ust baslik="Oyun bitti" ikon={catData?.icon} />
        <Notification />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "680px", margin: "0 auto", padding: "40px 20px 80px" }}>
          <GameOverScreen
            players={finalPlayers}
            myId={myId}
            onHome={() => { socket.disconnect(); navigate("/"); }}
            onRematch={handleRematch}
            onLobby={isMatchmaking ? null : () => socket.emit("return_to_lobby")}
            lobbyOpen={lobbyOpen}
            rematchVoted={rematchVoted}
            rematchInfo={rematchInfo}
            earnedXP={earnedXP}
            correctCount={myCorrect}
            wrongCount={myWrong}
          />
        </div>
      </div>
    );
  }

  /* Soru arası sonuçlar */
  if (phase === "results") {
    return (
      <div style={{ minHeight: "100vh", position: "relative" }}>
        {ustBar(`${questionIndex + 1}/${totalQuestions}`)}
        {showExitModal && <ExitModal />}
        <Notification />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "680px", margin: "0 auto", padding: "40px 20px 80px" }}>
          <QuestionResults
            correctAnswer={correctAnswer}
            results={questionResults}
            players={players}
            myId={myId}
            isLast={isLast}
          />
        </div>
      </div>
    );
  }

  /* Soru yüklenmedi */
  if (!question) return null;

  /* ─ Aktif soru (question | answered) ─ */
  const isAnswered = phase === "answered";

  const durum = (opt, idx) => {
    if (hiddenOpts.has(opt)) return "gizli";
    if (firstWrong === idx) return "yanlis";
    if (isAnswered) return opt === selectedAnswer ? "secili" : "soluk";
    return timeLeft === 0 ? "soluk" : "";
  };
  const kapali = isAnswered || timeLeft === 0;

  return (
    <>
      {ustBar(`${questionIndex + 1}/${totalQuestions}`)}
      {showExitModal && <ExitModal />}
      <Notification />

      <main className="sayfa dar">
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 900 }}>
          <SureCubugu kalan={timeLeft} toplam={totalTime} />
          <span style={{ minWidth: 28, textAlign: "right", fontSize: "1.2rem", color: sureRengi(timeLeft, totalTime) }}>{timeLeft}</span>
        </div>

        <SoruKutusu no={questionIndex + 1} metin={question.question} ciftPuan={dblPtActive} />

        <div className="siklar">
          {shuffledOpts.map((opt, idx) => (
            <Sik key={`${questionIndex}-${idx}`} harf={"ABCD"[idx]} metin={opt} durum={durum(opt, idx)} disabled={kapali} onClick={() => handleAnswer(opt, idx)} />
          ))}
        </div>

        <p role="status" style={{ textAlign: "center", fontWeight: 800 }}>
          {dblAnsActive && !kapali && (firstWrong === null ? "İki şık seçebilirsin. " : "Son bir hakkın var. ")}
          {isAnswered ? "Cevabın kaydedildi. " : timeLeft === 0 ? "Süre doldu. " : ""}
          {answeredCount > 0 && `${answeredCount}/${playerCount || "?"} oyuncu cevapladı`}
        </p>

        <div className="jokerler">
          <Joker ikon="✂️" ad="Yarı yarıya" kullanildi={fiftyUsed} adet={jokerCounts.fifty} disabled={kapali} onClick={useJokerFifty} />
          <Joker ikon="✌️" ad="Çift cevap" kullanildi={dblAnsUsed} aktif={dblAnsActive} adet={jokerCounts.doubleAnswer} disabled={kapali} onClick={useJokerDbl} />
          <Joker ikon="⚡" ad="Çift puan" kullanildi={dblPtUsed} aktif={dblPtActive} adet={jokerCounts.doublePoints} disabled={kapali} onClick={useJokerPts} />
        </div>
        <Ilerleme toplam={totalQuestions} simdi={questionIndex} />
      </main>
    </>
  );
}
