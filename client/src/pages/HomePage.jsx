import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getLocalStats, getWeeklyTop3 } from "../utils/stats";
import { CATEGORIES } from "../data/categories";
import { THEMES, applyTheme, getSavedThemeId, COLORBLIND_MODES, applyColorblindMode, getSavedColorblindMode } from "../utils/theme";
import * as xpModule from "../utils/xp";
import * as dailyQuestModule from "../utils/dailyQuest";
import PlayerAvatar from "../components/PlayerAvatar";
import PlayerName from "../components/PlayerName";
import { BilgeYazi, Ikon, Logo, Orgu, Resim } from "../components/Bilge";
import "./home.css";

const OYNA = [
  { id: "solo",   title: "Tek oyuncu",  path: "/solo" },
  { id: "online", title: "Online oyna", path: "/online" },
];
const KISAYOLLAR = [
  { ikon: "oda",    title: "Oda oluştur",    path: "/create-room" },
  { ikon: "katil",  title: "Odaya katıl",    path: "/join-room" },
  { ikon: "profil", title: "Profil",         path: "/profile" },
  { ikon: "canli",  title: "Canlı etkinlik", not: "Yakında", path: null },
];

/*
  Footer logo — sadece dağ çizgileri, daireye yok.
  viewBox yazının bulunduğu alana kesilmiş → yazıyla aynı yükseklik.
  Dağ x: 28–172 → padding ile 20–180 (genişlik 160)
  Dağ y: 52–132 → padding ile 45–138 (yükseklik 93)
*/
function AltayLogo() {
  return (
    <svg
      width="31"
      height="18"
      viewBox="20 45 160 93"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Dağ çizgisi — altın, daire yok */}
      <path
        d="M28,132 L55,78 L74,108 L100,52 L126,108 L145,78 L172,132"
        fill="none"
        stroke="#F5A623"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Kar kapakları */}
      <path d="M93,67 L100,52 L107,67 Z"  fill="white" fillOpacity="0.9" />
      <path d="M49,89  L55,78  L61,89  Z"  fill="white" fillOpacity="0.72" />
      <path d="M139,89 L145,78 L151,89 Z"  fill="white" fillOpacity="0.72" />
    </svg>
  );
}

/* ── Hesap Sil Modalı ── */
function DeleteAccountModal({ onClose }) {
  const navigate = useNavigate();
  const [reason, setReason] = useState("");
  const [deleted, setDeleted] = useState(false);

  const handleDelete = () => {
    const keys = Object.keys(localStorage).filter(k => k.startsWith("quizmo_"));
    keys.forEach(k => localStorage.removeItem(k));
    setDeleted(true);
    setTimeout(() => { navigate("/"); window.location.reload(); }, 2000);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 99999, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div className="glass-card animate-bounce-in" style={{ maxWidth: "420px", width: "100%", padding: "32px 28px", textAlign: "center" }}>
        {deleted ? (
          <>
            <div style={{ fontSize: "3rem", marginBottom: "12px" }}>✅</div>
            <div style={{ fontWeight: 800, fontSize: "1.1rem" }}>Hesabın silindi.</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", marginTop: "8px" }}>Yönlendiriliyorsun...</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: "3rem", marginBottom: "10px" }}>😢</div>
            <h3 style={{ fontWeight: 900, fontSize: "1.3rem", marginBottom: "6px" }}>Üzgünüz</h3>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.88rem", marginBottom: "22px", lineHeight: 1.5 }}>
              Hesap silme nedeninizi bizimle paylaşır mısınız?
            </p>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="Nedeninizi buraya yazabilirsiniz..."
              rows={3}
              style={{
                width: "100%", boxSizing: "border-box",
                background: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.15)",
                borderRadius: "12px", padding: "12px 14px", color: "white",
                fontFamily: "Nunito, sans-serif", fontSize: "0.9rem", resize: "vertical",
                outline: "none", marginBottom: "20px",
              }}
            />
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={onClose}
                style={{ flex: 1, padding: "13px", borderRadius: "12px", border: "1.5px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.07)", color: "white", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer" }}
              >
                İptal
              </button>
              <button
                onClick={handleDelete}
                style={{ flex: 1, padding: "13px", borderRadius: "12px", border: "none", background: "linear-gradient(135deg,#ef4444,#dc2626)", color: "white", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer", boxShadow: "0 6px 20px rgba(239,68,68,0.4)" }}
              >
                🗑️ Hesabı Sil
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Ayarlar Paneli ── */
function SettingsPanel({ onClose, onDeleteRequest }) {
  const [activeTheme,      setActiveTheme]      = useState(getSavedThemeId());
  const [activeColorblind, setActiveColorblind] = useState(getSavedColorblindMode());
  const [openSection,      setOpenSection]      = useState(null);
  const panelRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) onClose();
    }
    setTimeout(() => document.addEventListener("mousedown", handleClick), 50);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  const toggle = (id) => setOpenSection(v => v === id ? null : id);

  const CB_DESCS = {
    none:         "Standart renkler",
    protanopia:   "Kırmızı-yeşil (kırmızı zayıf)",
    deuteranopia: "Kırmızı-yeşil (yeşil zayıf)",
    tritanopia:   "Mavi-sarı renk körlüğü",
    grayscale:    "Tüm renkler griye dönüşür",
  };

  return (
    <>
      <div
        ref={panelRef}
        style={{
          position: "fixed", top: "68px", right: "16px",
          width: "min(360px, calc(100vw - 32px))",
          background: "var(--ust1)",
          border: "1px solid rgba(255,255,255,0.14)",
          borderRadius: "22px", backdropFilter: "blur(30px)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
          zIndex: 9000, overflow: "hidden",
          animation: "settings-drop 0.28s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        <style>{`@keyframes settings-drop { from{opacity:0;transform:translateY(-14px) scale(0.95)} to{opacity:1;transform:translateY(0) scale(1)} }`}</style>

        {/* Header */}
        <div style={{ padding: "18px 20px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ fontWeight: 800, fontSize: "1rem" }}>⚙️ Ayarlar</div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "8px", color: "white", width: "28px", height: "28px", cursor: "pointer", fontSize: "0.9rem" }}>✕</button>
        </div>

        <div style={{ maxHeight: "75vh", overflowY: "auto" }}>

          {/* ── Temalar accordion ── */}
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <button
              onClick={() => toggle("tema")}
              style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", background: "none", border: "none", color: "white", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer" }}
            >
              <span>🎨 Temalar</span>
              <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", transition: "transform 0.2s", transform: openSection === "tema" ? "rotate(180deg)" : "none" }}>▼</span>
            </button>
            {openSection === "tema" && (
              <div style={{ padding: "0 12px 14px", display: "flex", flexDirection: "column", gap: "7px" }}>
                {THEMES.map((theme) => {
                  const sel = activeTheme === theme.id;
                  return (
                    <button key={theme.id} onClick={() => { setActiveTheme(theme.id); applyTheme(theme.id); }}
                      style={{ width: "100%", padding: 0, background: "none", borderRadius: "12px", overflow: "hidden", border: `2px solid ${sel ? theme.accent : "rgba(255,255,255,0.08)"}`, cursor: "pointer", transition: "all 0.2s", boxShadow: sel ? `0 0 14px ${theme.accent}44` : "none" }}
                    >
                      <div style={{ height: "46px", background: theme.gradient, display: "flex", alignItems: "center", padding: "0 12px", gap: "8px" }}>
                        <span style={{ fontSize: "1.2rem" }}>{theme.emoji}</span>
                        <span style={{ fontWeight: 800, fontSize: "0.88rem", color: "white", flex: 1 }}>{theme.name}</span>
                        <div style={{ display: "flex", gap: "4px" }}>
                          <div style={{ width: "13px", height: "13px", borderRadius: "50%", background: theme.accent }} />
                          <div style={{ width: "13px", height: "13px", borderRadius: "50%", background: theme.accent2 }} />
                        </div>
                        {sel && <span style={{ fontSize: "0.8rem", marginLeft: "4px" }}>✓</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Erişilebilirlik accordion ── */}
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <button
              onClick={() => toggle("erisim")}
              style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", background: "none", border: "none", color: "white", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: "0.95rem", cursor: "pointer" }}
            >
              <span>👁️ Erişilebilirlik</span>
              <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", transition: "transform 0.2s", transform: openSection === "erisim" ? "rotate(180deg)" : "none" }}>▼</span>
            </button>
            {openSection === "erisim" && (
              <div style={{ padding: "0 12px 14px", display: "flex", flexDirection: "column", gap: "7px" }}>
                {COLORBLIND_MODES.map((mode) => {
                  const sel = activeColorblind === mode.id;
                  return (
                    <button key={mode.id} onClick={() => { setActiveColorblind(mode.id); applyColorblindMode(mode.id); }}
                      style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "11px", cursor: "pointer", border: `1.5px solid ${sel ? "var(--accent)" : "rgba(255,255,255,0.08)"}`, background: sel ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.04)", width: "100%", fontFamily: "Nunito, sans-serif", transition: "all 0.2s" }}
                    >
                      <span style={{ fontSize: "1.3rem" }}>{mode.emoji}</span>
                      <div style={{ flex: 1, textAlign: "left" }}>
                        <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "white" }}>{mode.name}</div>
                        <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)" }}>{CB_DESCS[mode.id]}</div>
                      </div>
                      {sel && <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", color: "white", fontWeight: 900 }}>✓</div>}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Hesabımı Sil ── */}
          <div style={{ padding: "14px 20px 18px" }}>
            <button
              onClick={() => { onClose(); onDeleteRequest(); }}
              style={{ width: "100%", padding: "12px", borderRadius: "12px", border: "2px solid rgba(239,68,68,0.6)", background: "rgba(239,68,68,0.2)", color: "#fca5a5", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", transition: "all 0.2s" }}
            >
              🗑️ Hesabımı Sil
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Gear Icon SVG ── */
function GearIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function Cubuk({ yuzde, renk }) {
  return <div className="cubuk"><i style={{ width: `${Math.min(yuzde, 100)}%`, background: renk }} /></div>;
}

function basariRengi(pct) {
  return pct >= 70 ? "#14b8b4" : pct >= 40 ? "#f2b84b" : "#ff8a75";
}

function Istatistikler({ stats, onPlay }) {
  const entries = Object.entries(stats)
    .filter(([, v]) => v.correct + v.wrong > 0)
    .sort(([, a], [, b]) => (b.correct + b.wrong) - (a.correct + a.wrong));
  const dogru = entries.reduce((s, [, v]) => s + v.correct, 0);
  const yanlis = entries.reduce((s, [, v]) => s + v.wrong, 0);
  const toplam = dogru + yanlis;

  if (toplam === 0) {
    return (
      <section className="panel">
        <h2>İstatistiklerin</h2>
        <p className="soluk">Henüz oyun oynamadın.</p>
        <button className="metin-dugme" onClick={onPlay}>İlk oyununu oyna</button>
      </section>
    );
  }

  const oran = Math.round((dogru / toplam) * 100);
  return (
    <section className="panel">
      <h2>İstatistiklerin</h2>
      <div className="ozet">
        <strong style={{ color: basariRengi(oran) }}>%{oran}</strong>
        <span>{toplam} sorudan {dogru} doğru, {yanlis} yanlış</span>
      </div>
      <Cubuk yuzde={oran} renk={basariRengi(oran)} />
      <ul className="kategoriler">
        {entries.map(([id, s]) => {
          const cat = CATEGORIES.find((c) => c.id === id);
          const pct = Math.round((s.correct / (s.correct + s.wrong)) * 100);
          return (
            <li key={id}>
              <div><span>{cat?.icon ?? "❓"} {cat?.name ?? id}</span><b>{s.correct}/{s.correct + s.wrong}</b></div>
              <Cubuk yuzde={pct} renk={basariRengi(pct)} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [top3,         setTop3]         = useState(null); // null: yükleniyor
  const [localStats]                    = useState(getLocalStats);
  const [showSettings, setShowSettings] = useState(false);
  const [showDelete,   setShowDelete]   = useState(false);
  const [xpData,       setXpData]       = useState({ level: 1, current: 0, max: 500 });
  const [dailyQuest]                    = useState(() => dailyQuestModule.getDailyQuest());
  const [playerName,   setPlayerName]   = useState("");
  const [playerAvatar, setPlayerAvatar] = useState("🦉");
  const questDef = dailyQuest ? dailyQuestModule.getQuestDef(dailyQuest.questId) : null;

  useEffect(() => {
    const refreshProfile = () => {
      setPlayerName(localStorage.getItem("quizmo_profile_name") || "");
      setPlayerAvatar(localStorage.getItem("quizmo_profile_avatar") || "🦉");
      const total = xpModule.getTotalXP();
      const { current, max } = xpModule.getLevelProgress(total);
      setXpData({ level: xpModule.getLevel(total), current, max });
    };
    refreshProfile();
    getWeeklyTop3().then((l) => setTop3(l || [])).catch(() => setTop3([]));

    // Aynı sekmedeki profil değişikliği ve sekmeye geri dönüş
    window.addEventListener("quizmo-profile-updated", refreshProfile);
    window.addEventListener("focus", refreshProfile);
    return () => {
      window.removeEventListener("quizmo-profile-updated", refreshProfile);
      window.removeEventListener("focus", refreshProfile);
    };
  }, []);

  return (
    <div className="ana">
      {showDelete   && <DeleteAccountModal onClose={() => setShowDelete(false)} />}
      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} onDeleteRequest={() => setShowDelete(true)} />}

      <header className="kahraman">
        <Orgu id="orgu" className="orgu" />
        <div className="ust">
          <h1 className="marka">
            <Logo className="logo" />
            <BilgeYazi className="yazi" />
          </h1>
          <button className="oyuncu" onClick={() => navigate("/profile")} aria-label="Profili aç">
            <PlayerAvatar emoji={playerAvatar} size={40} shimmer={false} />
            <span className="oyuncu-bilgi">
              <span className="oyuncu-ad">
                <PlayerName name={playerName || "Misafir"} style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "120px" }} />
                <small>Seviye {xpData.level}</small>
              </span>
              <Cubuk yuzde={(xpData.current / xpData.max) * 100} renk="var(--govde)" />
            </span>
          </button>
          <button className="ayar" onClick={() => setShowSettings((v) => !v)} aria-label="Ayarlar" title="Ayarlar" aria-expanded={showSettings}>
            <GearIcon />
          </button>
        </div>
      </header>
      <div className="serit" aria-hidden="true" />

      <main className="icerik">
        <nav aria-label="Oyun menüsü">
          <div className="oyna">
            {OYNA.map((m) => (
              <button key={m.id} className={`kart ${m.id}`} onClick={() => navigate(m.path)}>
                <Resim ad={m.id} className="resim" />
                <b>{m.title}</b>
                <span className="git"><Ikon ad="ok" /></span>
              </button>
            ))}
          </div>
          <div className="kisayollar">
            {KISAYOLLAR.map((m) => (
              <button key={m.title} onClick={() => navigate(m.path)} disabled={!m.path}>
                <span className={`rozet ${m.ikon}`}><Ikon ad={m.ikon} /></span>
                <b>{m.title}{m.not && <small>{m.not}</small>}</b>
              </button>
            ))}
          </div>
        </nav>

        {questDef && (
          <section className="gorev">
            <div>
              <h2>{dailyQuest.completed ? "Günün görevi tamamlandı" : "Günün görevi"}</h2>
              <p>{questDef.text}</p>
              <Cubuk yuzde={(dailyQuest.progress / questDef.goal) * 100} renk="#f4b63f" />
              <small>{dailyQuest.progress}/{questDef.goal} · Ödül {questDef.xp} XP</small>
            </div>
          </section>
        )}

        <div className="paneller">
          <Istatistikler stats={localStats} onPlay={() => navigate("/solo")} />
          <section className="panel">
            <h2>Bu haftanın bilgeleri</h2>
            {top3 === null && <p className="soluk">Yükleniyor…</p>}
            {top3?.length === 0 && <p className="soluk">Bu hafta henüz skor yok.</p>}
            {top3?.length > 0 && (
              <ol className="siralama">
                {top3.map((e, i) => (
                  <li key={i}>
                    <i className={`sira s${i + 1}`}>{i + 1}</i>
                    <span>{e.playerName}<small>{e.gamesPlayed} oyun</small></span>
                    <b>{e.totalScore}</b>
                  </li>
                ))}
              </ol>
            )}
            <button className="metin-dugme" onClick={() => navigate("/leaderboard")}>Tüm sıralamayı gör</button>
          </section>
        </div>
      </main>

      <footer className="alt">
        <span className="altay"><AltayLogo /> Altay Gaming</span>
        <button onClick={() => navigate("/privacy")}>Gizlilik sözleşmesi</button>
        <span>© 2026 BİLGE. Tüm hakları saklıdır.</span>
      </footer>
    </div>
  );
}
