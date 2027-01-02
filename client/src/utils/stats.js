import { db } from "../firebase";
import {
  doc, setDoc, collection, where,
  getDocs, query, increment, serverTimestamp,
} from "firebase/firestore";

/* ── ISO hafta numarası: "2026-W22" ── */
function getWeekString() {
  const now = new Date();
  const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
}

/* ─────────────────────────────────────
   LOCAL STATS (localStorage)
   { categoryId: { correct, wrong } }
───────────────────────────────────── */
export function saveLocalStats(categoryId, correct, wrong) {
  if (!categoryId || (correct === 0 && wrong === 0)) return;
  try {
    const stats = JSON.parse(localStorage.getItem("quizmo_stats") || "{}");
    if (!stats[categoryId]) stats[categoryId] = { correct: 0, wrong: 0 };
    stats[categoryId].correct += correct;
    stats[categoryId].wrong  += wrong;
    localStorage.setItem("quizmo_stats", JSON.stringify(stats));
  } catch (e) {
    console.warn("İstatistik kaydedilemedi:", e);
  }
}

export function getLocalStats() {
  try {
    return JSON.parse(localStorage.getItem("quizmo_stats") || "{}");
  } catch {
    return {};
  }
}

/* ─────────────────────────────────────
   WEEKLY SCORE (Firestore)
───────────────────────────────────── */
export async function saveWeeklyScore(playerName, score) {
  if (!playerName || playerName === "Misafir" || score <= 0) return;
  const week  = getWeekString();
  const docId = `${week}_${playerName.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
  try {
    await setDoc(doc(db, "weekly_scores", docId), {
      playerName,
      week,
      totalScore:  increment(score),
      gamesPlayed: increment(1),
      updatedAt:   serverTimestamp(),
    }, { merge: true });
  } catch (err) {
    console.warn("Haftalık skor kaydedilemedi:", err);
  }
}

/* ─────────────────────────────────────
   GÜNLÜK PUAN: haftalık puanlarla aynı koleksiyonda, week alanında "G-2027-01-02" etiketiyle
───────────────────────────────────── */
const bugun = () => "G-" + new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });

/* Ad değişse de aynı satırda kalmak için cihaza özel rastgele kimlik */
function siraKimligi() {
  let id = localStorage.getItem("quizmo_sira_id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("quizmo_sira_id", id);
  }
  return id;
}

export async function saveDailyScore(playerName, score) {
  if (!playerName || !(score > 0)) return;
  const week = bugun();
  try {
    await setDoc(doc(db, "weekly_scores", `${week}_${siraKimligi()}`), {
      playerName,
      week,
      totalScore:  increment(score),
      gamesPlayed: increment(1),
      updatedAt:   serverTimestamp(),
    }, { merge: true });
  } catch (err) {
    console.warn("Günlük skor kaydedilemedi:", err);
  }
}

/* Bugünün ilk beşi ve oyuncunun kendi sırası (bugün puanı yoksa ben = null) */
export async function getDailyTop() {
  const week = bugun();
  const snap = await getDocs(query(collection(db, "weekly_scores"), where("week", "==", week)));
  const benim = `${week}_${siraKimligi()}`;
  const hepsi = snap.docs
    .map((d) => ({ id: d.id, ad: d.data().playerName, puan: d.data().totalScore, ben: d.id === benim }))
    .sort((a, b) => b.puan - a.puan)
    .map((o, i) => ({ ...o, sira: i + 1 }));
  return { ilk: hepsi.slice(0, 5), ben: hepsi.find((o) => o.ben) ?? null };
}

/* Hafta numarasına göre tekrarlanabilir ama değişken bot skorları */
const LEADERBOARD_BOTS = [
  { playerName: "murat41",     base: 13400, gamesBase: 22 },
  { playerName: "busee_99",    base: 11200, gamesBase: 18 },
  { playerName: "tolga2001",   base: 9600,  gamesBase: 15 },
  { playerName: "sinem_kayaa", base: 8100,  gamesBase: 13 },
  { playerName: "oguz_han26",  base: 6700,  gamesBase: 11 },
  { playerName: "ceren_ist34", base: 5400,  gamesBase: 9  },
  { playerName: "yusuf_efe06", base: 4200,  gamesBase: 7  },
  { playerName: "ayse_nurr",   base: 3100,  gamesBase: 5  },
  { playerName: "hakan_v",     base: 2200,  gamesBase: 4  },
  { playerName: "yasemin_7",   base: 1400,  gamesBase: 3  },
];

function getBotLeaderboard(week) {
  const wn = parseInt(week.split("-W")[1]) || 1;
  return LEADERBOARD_BOTS.map((b, i) => ({
    playerName:  b.playerName,
    totalScore:  b.base + Math.round(((wn * (i * 137 + 31)) % 20 - 10) * b.base / 100),
    gamesPlayed: b.gamesBase + ((wn * (i + 3)) % 5),
    week,
    isBot:       true,
  }));
}

export async function getWeeklyScores(adet) {
  const week = getWeekString();
  try {
    const q    = query(collection(db, "weekly_scores"), where("week", "==", week));
    const snap = await getDocs(q);
    const real = snap.docs.map(d => d.data());

    // Gerçek oyuncular önce gelsin; botlar eksik yerleri doldursun
    const realNames = new Set(real.map(e => e.playerName));
    const bots      = getBotLeaderboard(week).filter(b => !realNames.has(b.playerName));

    return [...real, ...bots]
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, adet);
  } catch (err) {
    console.warn("Haftalık sıralama alınamadı:", err);
    return getBotLeaderboard(week).slice(0, adet);
  }
}
