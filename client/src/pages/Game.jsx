import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getQuestions } from "../data/questions/index.js";
import { goruldu } from "../utils/gorulenler";
import Ust from "../components/Ust";
import { Logo } from "../components/Bilge";
import { Ilerleme, Joker, SoruKutusu, Sik, SureCubugu, sureRengi } from "../components/Oyun";
import { saveDailyScore, saveLocalStats } from "../utils/stats";
import { getPlayerName } from "../utils/playerName";
import { saveGameResult, checkAchievements, dispatchAchievements } from "../utils/achievements";
import { addXP, calcGameXP } from "../utils/xp";
import { updateDailyQuestProgress } from "../utils/dailyQuest";

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

/* ══════════════════════════════
   SONUÇ EKRANI
══════════════════════════════ */
function ResultScreen({ score, questions, maxScore, category, onRestart, onHome, earnedXP, correctCount, wrongCount }) {
  const pct      = maxScore ? Math.round((score / maxScore) * 100) : 0;
  const emoji    = pct >= 80 ? "🏆" : pct >= 60 ? "🥈" : pct >= 40 ? "😊" : "📚";
  const msg      = pct >= 80 ? "Mükemmel!" : pct >= 60 ? "Harika iş!" : pct >= 40 ? "Fena değil!" : "Daha çok çalış!";
  const total    = (correctCount || 0) + (wrongCount || 0);
  const xpBonus  = total >= 10 ? 30 : 10;

  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const text = `${emoji} ${category?.icon || ""} ${category?.name || "Quiz"}\n🎯 ${score} puan · %${pct} başarı\n\nBİLGE'de oyna!`;
    if (navigator.share) {
      try { await navigator.share({ title: "BİLGE Sonucu", text }); } catch {}
    } else {
      navigator.clipboard.writeText(text).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <Ust baslik="Sonuç" ikon={category?.icon} onGeri={onHome} geri="Ana menü" />
      <main className="sayfa dar">
        <div className="kutu krem orta animate-slide-up">
          <h2 style={{ fontSize: "1.6rem", fontWeight: 900 }}>{msg}</h2>
          <p style={{ marginBottom: 18, fontWeight: 700 }}>{category?.name}</p>
          <div className="sonuc-puan">{score}</div>
          <p style={{ marginTop: 4 }}>puan</p>
          <div className="ikili" style={{ marginTop: 20, fontWeight: 800 }}>
            <span style={{ color: "#0c6b4c" }}>{correctCount} doğru</span>
            <span style={{ color: "#a92a20" }}>{wrongCount} yanlış</span>
            <span>{questions.length} soru</span>
          </div>
        </div>
        {earnedXP > 0 && (
          <div className="kisi">
            <div style={{ color: "#f4b63f", fontSize: "1.15rem" }}>
              +{earnedXP} XP
              <small className="soluk">{correctCount} doğru × 15, tamamlama +{xpBonus}</small>
            </div>
          </div>
        )}
        <button className="btn-primary" onClick={onRestart}>Tekrar oyna</button>
        <div className="ikili">
          <button className="btn-secondary" onClick={handleShare}>{copied ? "Kopyalandı" : "Sonucu paylaş"}</button>
          <button className="btn-secondary" onClick={onHome}>Ana menü</button>
        </div>
      </main>
    </>
  );
}

/* ══════════════════════════════
   ANA OYUN
══════════════════════════════ */
export default function Game() {
  const navigate = useNavigate();
  const location = useLocation();
  const { category, questionCount, timePerQuestion = 20, mode } = location.state || {};
  const TIMER = timePerQuestion;

  /* ─ Soru bankası ─ */
  const [questions, setQuestions] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [noQ,       setNoQ]       = useState(false);

  /* ─ Oyun durumu ─ */
  const [current,  setCurrent]  = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);       // seçilen idx
  const [timeLeft, setTimeLeft] = useState(TIMER);
  const [score,    setScore]    = useState(0);
  const [finished, setFinished] = useState(false);
  const correctRef = useRef(0);
  const wrongRef   = useRef(0);

  /* ─ Jokerler ─ */
  // 1) Yarı Yarıya
  const [fiftyUsed,    setFiftyUsed]    = useState(false);
  const [hiddenOpts,   setHiddenOpts]   = useState(new Set());  // gizlenen şık indexleri

  // 2) Çift Cevap
  const [dblAnsUsed,   setDblAnsUsed]   = useState(false);
  const [dblAnsActive, setDblAnsActive] = useState(false);
  const [firstWrong,   setFirstWrong]   = useState(null);       // ilk yanlış idx

  // 3) Çift Puan
  const [dblPtUsed,    setDblPtUsed]    = useState(false);
  const [dblPtActive,  setDblPtActive]  = useState(false);

  const timerRef = useRef(null);
  const fastAnswersRef = useRef(0);

  /* ─ Soruları yükle ─ */
  useEffect(() => {
    if (!category) { navigate("/"); return; }
    const qs = getQuestions(category.id, null, questionCount || 10);
    if (!qs?.length) { setNoQ(true); setLoading(false); return; }
    setQuestions(qs.map(q => ({ ...q, shuffledOptions: shuffle(q.options) })));
    setLoading(false);
  }, []);

  /* ─ Ekrana gelen soruyu görüldü diye işaretle ─ */
  useEffect(() => { goruldu(category?.id, questions[current]); }, [questions, current]);

  /* ─ Oyun bitince istatistik + achievement kaydet ─ */
  useEffect(() => {
    if (!finished || !category?.id) return;
    saveLocalStats(category.id, correctRef.current, wrongRef.current);
    saveDailyScore(getPlayerName(), score);
    const result = {
      categoryId: category.id,
      correct: correctRef.current,
      wrong: wrongRef.current,
      score,
      isMultiplayer: false,
      allJokersUsed: fiftyUsed && dblAnsUsed && dblPtUsed,
      fastAnswers: fastAnswersRef.current,
    };
    saveGameResult(result);
    const unlocked = checkAchievements(result);
    dispatchAchievements(unlocked);
    addXP(calcGameXP(correctRef.current, wrongRef.current, false));
    updateDailyQuestProgress(result);
  }, [finished]);

  /* ─ Timer ─ */
  const goNext = useCallback(() => {
    clearInterval(timerRef.current);
    setTimeout(() => {
      if (current + 1 >= questions.length) {
        setFinished(true);
      } else {
        setCurrent(c => c + 1);
        setSelected(null);
        setAnswered(false);
        setHiddenOpts(new Set());
        setDblAnsActive(false);
        setFirstWrong(null);
        setDblPtActive(false);
      }
    }, 1500);
  }, [current, questions.length]);

  const handleTimeout = useCallback(() => {
    if (answered) return;
    clearInterval(timerRef.current);
    setAnswered(true);
    setSelected(null);
    goNext();
  }, [answered, goNext]);

  useEffect(() => {
    if (loading || finished || answered) return;
    setTimeLeft(TIMER);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timerRef.current); handleTimeout(); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [current, loading, finished]);

  /* ─ Şık seç ─ */
  const handleSelect = (optText, idx) => {
    if (answered || hiddenOpts.has(idx)) return;
    const q = questions[current];
    const isCorrect = optText === q.answer;

    if (dblAnsActive && firstWrong === null) {
      // Çift cevap: ilk seçim
      if (isCorrect) {
        clearInterval(timerRef.current);
        const pts = Math.max(timeLeft * 10, 10) * (dblPtActive ? 2 : 1);
        setScore(s => s + pts);
        correctRef.current++;
        if (timeLeft <= 10) fastAnswersRef.current++;
        setSelected(idx);
        setAnswered(true);
        setDblPtActive(false);
        goNext();
      } else {
        // ilk yanlış — bir hak daha ver
        setFirstWrong(idx);
        // devam et, timer çalışmaya devam eder
      }
      return;
    }

    // Normal seçim veya çift cevap ikinci deneme
    clearInterval(timerRef.current);
    setSelected(idx);
    setAnswered(true);
    if (isCorrect) {
      const pts = Math.max(timeLeft * 10, 10) * (dblPtActive ? 2 : 1);
      setScore(s => s + pts);
      correctRef.current++;
      if (timeLeft <= 10) fastAnswersRef.current++;
    } else {
      wrongRef.current++;
    }
    setDblPtActive(false);
    goNext();
  };

  /* ─ Joker: Yarı Yarıya ─ */
  const useJokerFifty = () => {
    if (fiftyUsed || answered) return;
    const q = questions[current];
    const correctIdx = q.shuffledOptions.findIndex(o => o === q.answer);
    const wrongIdxs  = q.shuffledOptions.map((_, i) => i).filter(i => i !== correctIdx);
    const toHide     = shuffle(wrongIdxs).slice(0, 2);
    setHiddenOpts(new Set(toHide));
    setFiftyUsed(true);
  };

  /* ─ Joker: Çift Cevap ─ */
  const useJokerDblAns = () => {
    if (dblAnsUsed || answered) return;
    setDblAnsActive(true);
    setDblAnsUsed(true);
  };

  /* ─ Joker: Çift Puan ─ */
  const useJokerDblPt = () => {
    if (dblPtUsed || answered) return;
    setDblPtActive(true);
    setDblPtUsed(true);
  };

  /* ─ Loading/no-q ─ */
  if (loading) return (
    <main className="sayfa dar" style={{ textAlign: "center", paddingTop: "28vh" }}>
      <div className="arama"><Logo /></div>
      <p>Sorular hazırlanıyor…</p>
    </main>
  );

  if (noQ) return (
    <>
      <Ust baslik="Soru bulunamadı" onGeri={() => navigate(-1)} />
      <main className="sayfa dar"><p>Bu kategoride soru bulunamadı. Başka bir kategori seç.</p></main>
    </>
  );

  if (finished) {
    const maxScore = questions.length * 200;
    const earnedXP = calcGameXP(correctRef.current, wrongRef.current, false);
    return <ResultScreen score={score} questions={questions} maxScore={maxScore} category={category} onRestart={() => navigate("/solo")} onHome={() => navigate("/")} earnedXP={earnedXP} correctCount={correctRef.current} wrongCount={wrongRef.current} />;
  }

  /* ─ Aktif soru ─ */
  const q = questions[current];
  const correctIdx = q.shuffledOptions.findIndex(o => o === q.answer);
  const durum = (idx) => {
    if (hiddenOpts.has(idx)) return "gizli";
    if (idx === firstWrong) return "yanlis";
    if (!answered) return "";
    if (idx === correctIdx) return "dogru";
    return idx === selected ? "yanlis" : "soluk";
  };

  return (
    <>
      <Ust baslik={category?.name} ikon={category?.icon} geri="Çık" onGeri={() => navigate(-1)} sag={`${score} puan`} />
      <main className="sayfa dar">
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 900 }}>
          <span className="soluk">{current + 1}/{questions.length}</span>
          <SureCubugu kalan={timeLeft} toplam={TIMER} />
          <span style={{ minWidth: 28, textAlign: "right", fontSize: "1.2rem", color: sureRengi(timeLeft, TIMER) }}>{timeLeft}</span>
        </div>

        <SoruKutusu no={current + 1} metin={q.question} ciftPuan={dblPtActive} />

        {dblAnsActive && !answered && (
          <p style={{ textAlign: "center", fontWeight: 800, color: "#f4b63f" }}>
            {firstWrong !== null ? "Son bir hakkın var" : "İki şık seçebilirsin"}
          </p>
        )}

        <div className="siklar">
          {q.shuffledOptions.map((opt, idx) => (
            <Sik key={`${current}-${idx}`} harf={"ABCD"[idx]} metin={opt} durum={durum(idx)} disabled={answered} onClick={() => handleSelect(opt, idx)} />
          ))}
        </div>

        {answered && selected === null && (
          <div className="hata" role="status">Süre doldu. Doğru cevap: {q.answer}</div>
        )}

        <div className="jokerler">
          <Joker ikon="✂️" ad="Yarı yarıya" kullanildi={fiftyUsed} disabled={answered} onClick={useJokerFifty} />
          <Joker ikon="✌️" ad="Çift cevap" kullanildi={dblAnsUsed} aktif={dblAnsActive} disabled={answered} onClick={useJokerDblAns} />
          <Joker ikon="⚡" ad="Çift puan" kullanildi={dblPtUsed} aktif={dblPtActive} disabled={answered} onClick={useJokerDblPt} />
        </div>
        <Ilerleme toplam={questions.length} simdi={current} />
      </main>
    </>
  );
}
