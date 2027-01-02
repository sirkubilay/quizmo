import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Secenekler from "../components/Secenekler";
import AltMenu from "../components/AltMenu";
import Ust from "../components/Ust";
import { Istatistik } from "../components/Istatistik";
import { ACHIEVEMENTS, getUnlockedAchievements } from "../utils/achievements";
import { THEMES, applyTheme, getSavedThemeId } from "../utils/theme";
import { NAME_STYLES, getSavedNameStyleId, saveNameStyleId } from "../utils/nameStyle";
import PlayerAvatar from "../components/PlayerAvatar";
import PlayerName from "../components/PlayerName";
import { getDailyQuest, getQuestDef } from "../utils/dailyQuest";
import { FREE_AVATARS, PREMIUM_AVATARS, getAvatarMeta, isPremium as checkPremium } from "../data/avatars";


function getClientId() {
  let id = localStorage.getItem("quizmo_client_id");
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("quizmo_client_id", id);
  }
  return id;
}

const SERVER = import.meta.env.VITE_SERVER_URL || "http://localhost:3001";

function GununGorevi() {
  const [durum] = useState(getDailyQuest);
  const gorev = durum && getQuestDef(durum.questId);
  if (!gorev) return null;
  return (
    <section className="kutu">
      <small className="soluk">{durum.completed ? "Günün görevi tamamlandı" : "Günün görevi"}</small>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, fontWeight: 700 }}>
        <span>{gorev.text}</span>
        <span>{durum.progress}/{gorev.goal}</span>
      </div>
    </section>
  );
}

/* ══════════════════════════════
   BAŞARIMLAR SEKMESİ
══════════════════════════════ */
function AchievementsTab() {
  const unlocked = getUnlockedAchievements();
  const unlockedCount = Object.keys(unlocked).length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* İlerleme */}
      <div className="glass-card" style={{ padding: "20px", display: "flex", alignItems: "center", gap: "16px" }}>
        <div style={{ fontSize: "2rem" }}>🏅</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: "1rem", marginBottom: "6px" }}>
            {unlockedCount} / {ACHIEVEMENTS.length} Başarım
          </div>
          <div style={{ height: "8px", background: "rgba(255,255,255,0.08)", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${Math.round((unlockedCount / ACHIEVEMENTS.length) * 100)}%`,
              background: "#f4b63f",
              borderRadius: "4px",
              transition: "width 0.8s ease",
              boxShadow: "none",
            }} />
          </div>
        </div>
        <div style={{ fontWeight: 900, fontSize: "1.1rem", color: "#f4b63f" }}>
          %{Math.round((unlockedCount / ACHIEVEMENTS.length) * 100)}
        </div>
      </div>

      {/* Achievement ızgara */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        {ACHIEVEMENTS.map((ach) => {
          const isUnlocked = !!unlocked[ach.id];
          const unlockedAt = unlocked[ach.id]
            ? new Date(unlocked[ach.id]).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })
            : null;
          return (
            <div
              key={ach.id}
              className="glass-card"
              style={{
                padding: "16px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                opacity: isUnlocked ? 1 : 0.45,
                border: `1px solid ${isUnlocked ? ach.color + "55" : "rgba(255,255,255,0.08)"}`,
                background: isUnlocked
                  ? `linear-gradient(135deg, ${ach.color}18, ${ach.color}08)`
                  : "rgba(255,255,255,0.04)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ fontSize: "2rem", filter: isUnlocked ? "none" : "grayscale(1)" }}>
                {isUnlocked ? ach.emoji : "🔒"}
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: "0.88rem", color: isUnlocked ? "white" : "#b4c6d4" }}>
                  {ach.name}
                </div>
                <div style={{ fontSize: "0.72rem", color: "#b4c6d4", marginTop: "3px", lineHeight: 1.35 }}>
                  {ach.description}
                </div>
              </div>
              {isUnlocked && (
                <div style={{ fontSize: "0.65rem", color: ach.color, fontWeight: 700 }}>
                  ✓ {unlockedAt}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════
   ARKADAŞLAR SEKMESİ
══════════════════════════════ */
function FriendsTab() {
  const [friends, setFriends] = useState(() => {
    try { return JSON.parse(localStorage.getItem("quizmo_friends") || "[]"); } catch { return []; }
  });
  const [input, setInput] = useState("");
  const [error, setError]   = useState("");

  const saveFriends = (list) => {
    setFriends(list);
    localStorage.setItem("quizmo_friends", JSON.stringify(list));
  };

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed || trimmed.length < 2) { setError("En az 2 karakter gir."); return; }
    if (friends.some(f => f.name.toLowerCase() === trimmed.toLowerCase())) { setError("Bu arkadaş zaten listende."); return; }
    if (friends.length >= 50) { setError("En fazla 50 arkadaş ekleyebilirsin."); return; }
    saveFriends([...friends, { name: trimmed, addedAt: Date.now() }]);
    setInput("");
    setError("");
  };

  const handleRemove = (name) => saveFriends(friends.filter(f => f.name !== name));

  const AVATARS = ["😊","🎮","🧠","🌟","🔥","👑","🐉","💎","🦁","🔮","⚡","🌙","🎭","🏆","🦊","🐺","🦋","🌊","🎯","🚀"];
  const getAvatar = (name) => AVATARS[name.charCodeAt(0) % AVATARS.length];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Ekle */}
      <div className="glass-card" style={{ padding: "20px" }}>
        <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b4c6d4", marginBottom: "12px" }}>
          Arkadaş Ekle
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <input
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setError(""); }}
            onKeyDown={e => e.key === "Enter" && handleAdd()}
            placeholder="Kullanıcı adı gir..."
            maxLength={20}
            style={{ flex: 1, background: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.15)", borderRadius: "12px", padding: "11px 14px", color: "white", fontFamily: "Nunito, sans-serif", fontSize: "0.92rem", outline: "none", boxSizing: "border-box" }}
          />
          <button
            onClick={handleAdd}
            style={{ padding: "11px 18px", borderRadius: "12px", border: "none", background: "var(--accent)", color: "white", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer" }}
          >
            Ekle
          </button>
        </div>
        {error && <div style={{ fontSize: "0.75rem", color: "#fca5a5", marginTop: "8px" }}>{error}</div>}
      </div>

      {/* Liste */}
      {friends.length === 0 ? (
        <div className="glass-card" style={{ padding: "36px", textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "10px" }}>👥</div>
          <div style={{ color: "#b4c6d4", fontSize: "0.9rem" }}>Henüz arkadaş eklemedin.</div>
        </div>
      ) : (
        <div className="glass-card" style={{ padding: "20px" }}>
          <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b4c6d4", marginBottom: "14px" }}>
            {friends.length} Arkadaş
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {friends.map((f) => (
              <div key={f.name} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", borderRadius: "12px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize: "1.6rem" }}>{getAvatar(f.name)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{f.name}</div>
                  <div style={{ fontSize: "0.7rem", color: "#b4c6d4" }}>
                    {new Date(f.addedAt).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })} tarihinde eklendi
                  </div>
                </div>
                <button
                  onClick={() => handleRemove(f.name)}
                  style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "8px", color: "#fca5a5", padding: "5px 10px", cursor: "pointer", fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: "0.75rem" }}
                >
                  Çıkar
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════
   İSİM STİLİ MODAL
══════════════════════════════ */
function NameStyleModal({ playerName, activeStyleId, onSelect, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 99999,
        background: "rgba(0,0,0,0.65)",
        display: "flex", alignItems: "flex-end", justifyContent: "center",
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%", maxWidth: "600px",
          background: "var(--ust1)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderTopLeftRadius: "28px", borderTopRightRadius: "28px",
          padding: "24px 20px 40px",
          boxShadow: "0 -24px 60px rgba(0,0,0,0.7)",
          animation: "sheet-up 0.32s cubic-bezier(0.34,1.3,0.64,1)",
          maxHeight: "82vh", overflowY: "auto",
        }}
      >
        <style>{`@keyframes sheet-up { from{transform:translateY(100%);opacity:0} to{transform:translateY(0);opacity:1} }`}</style>

        {/* Handle */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "16px" }}>
          <div style={{ width: "40px", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,0.18)" }} />
        </div>

        {/* Başlık */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: "1.1rem" }}>İsim Stili</div>
            <div style={{ fontSize: "0.72rem", color: "#b4c6d4", marginTop: "2px" }}>Kullanıcı adının görünüşünü seç</div>
          </div>
          <button
            onClick={onClose}
            style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "8px", color: "white", width: "30px", height: "30px", cursor: "pointer", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            ✕
          </button>
        </div>

        {/* Stil grid — 2 kolon */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {NAME_STYLES.map((ns) => {
            const selected = activeStyleId === ns.id;
            return (
              <button
                key={ns.id}
                onClick={() => onSelect(ns.id)}
                style={{
                  padding: "14px 12px",
                  borderRadius: "16px",
                  cursor: "pointer",
                  border: `2px solid ${selected ? "#f4b63f" : "rgba(255,255,255,0.09)"}`,
                  background: selected
                    ? "rgba(255,255,255,0.14)"
                    : "rgba(255,255,255,0.04)",
                  transition: "all 0.18s",
                                    transform: selected ? "scale(1.03)" : "scale(1)",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
                }}
              >
                {/* İsim önizlemesi — kullanıcının gerçek adıyla */}
                <span style={{
                  display: "inline-block",
                  fontWeight: 800,
                  fontSize: "0.95rem",
                  lineHeight: 1.3,
                  ...ns.style,
                  ...(Object.keys(ns.style).length === 0 ? { color: "white" } : {}),
                }}>
                  {playerName || "Kahraman"}
                </span>
                {/* Stil adı */}
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ fontSize: "0.85rem" }}>{ns.emoji}</span>
                  <span style={{ fontSize: "0.7rem", color: selected ? "#f4b63f" : "#b4c6d4", fontWeight: 700 }}>{ns.name}</span>
                </div>
                {selected && (
                  <div style={{ position: "absolute", top: "6px", right: "8px", fontSize: "0.65rem", color: "#f4b63f", fontWeight: 900 }}>✓</div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════
   TEMALAR SEKMESİ
══════════════════════════════ */
function ThemesTab() {
  const [activeTheme, setActiveTheme] = useState(getSavedThemeId());

  const handleSelect = (themeId) => {
    setActiveTheme(themeId);
    applyTheme(themeId);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b4c6d4", marginBottom: "4px" }}>
        Renk Teması Seç
      </div>
      {THEMES.map((theme) => {
        const selected = activeTheme === theme.id;
        return (
          <button
            key={theme.id}
            onClick={() => handleSelect(theme.id)}
            style={{
              width: "100%",
              padding: "0",
              background: "none",
              borderRadius: "18px",
              border: `2px solid ${selected ? theme.accent : "rgba(255,255,255,0.1)"}`,
              overflow: "hidden",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: selected ? `0 0 20px ${theme.accent}55` : "none",
              transform: selected ? "scale(1.02)" : "scale(1)",
            }}
          >
            {/* Önizleme gradient */}
            <div style={{ height: "70px", background: theme.gradient, position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "0 20px", gap: "12px" }}>
                <div style={{ fontSize: "1.8rem" }}>{theme.emoji}</div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontWeight: 800, fontSize: "1rem", color: "white" }}>{theme.name}</div>
                  <div style={{ fontSize: "0.72rem", color: "#b4c6d4" }}>
                    
                  </div>
                </div>
              </div>
              {/* Accent color circles */}
              <div style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", display: "flex", gap: "6px" }}>
                <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: theme.accent }} />
                <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: theme.accent2 }} />
              </div>
            </div>
            {selected && (
              <div style={{ background: `${theme.accent}22`, padding: "8px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 800, color: theme.accent }}>✓ Aktif Tema</span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════
   ANA BİLEŞEN
══════════════════════════════ */
export default function ProfilePage() {
  const navigate = useNavigate();
  const [param, setParam] = useSearchParams();
  const activeTab = param.get("sekme") || "profil";
  const setActiveTab = (sekme) => setParam({ sekme }, { replace: true });
  const [showNameStyle,   setShowNameStyle]  = useState(false);
  const [nameStyleId,     setNameStyleId]    = useState(getSavedNameStyleId);

  const [kayitli, setKayitli] = useState(() => localStorage.getItem("quizmo_profile_name") || "");
  const [name, setName] = useState(kayitli);
  const [avatar, setAvatar] = useState(() => localStorage.getItem("quizmo_profile_avatar") || "😊");

  const [nameStatus, setNameStatus] = useState("idle");

  const yeniAd   = name.trim();
  const degisti  = yeniAd !== kayitli;

  // Ad yalnızca "Kaydet"e basılınca kaydedilir
  const adiKaydet = async () => {
    if (yeniAd.length < 2) { setNameStatus("short"); return; }
    setNameStatus("checking");
    const clientId = getClientId();
    try {
      const res = await fetch(
        `${SERVER}/check-username?name=${encodeURIComponent(yeniAd)}&clientId=${clientId}`,
        { signal: AbortSignal.timeout(4000) }
      );
      if (!(await res.json()).available) { setNameStatus("taken"); return; }
      await fetch(`${SERVER}/register-username`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: yeniAd, clientId }),
        signal: AbortSignal.timeout(4000),
      });
    } catch { /* Sunucuya ulaşılamazsa ad yine de bu cihaza kaydedilir */ }
    localStorage.setItem("quizmo_profile_name", yeniAd);
    window.dispatchEvent(new Event("quizmo-profile-updated"));
    setKayitli(yeniAd);
    setName(yeniAd);
    setNameStatus("saved");
  };

  const currentMeta = getAvatarMeta(avatar);
  const isPremium   = checkPremium(avatar);

  const nameStatusColor = {
    saved:    "#10b981", taken: "#ef4444", checking: "#f59e0b",
    short:    "#f59e0b", idle:  "transparent",
  }[nameStatus];

  const nameStatusText = {
    saved:    "Kaydedildi",
    taken:    "Bu kullanıcı adı alınmış",
    checking: "Kontrol ediliyor...",
    short:    "En az 2 karakter gir",
    idle:     "",
  }[nameStatus];

  const TABS = [
    { value: "profil",       label: "Profil"     },
    { value: "stats",        label: "İstatistik" },
    { value: "achievements", label: "Başarım"    },
    { value: "friends",      label: "Arkadaşlar" },
    { value: "themes",       label: "Tema"       },
  ];

  return (
    <>
    <div style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      {showNameStyle && (
        <NameStyleModal
          playerName={name.trim() || "Kahraman"}
          activeStyleId={nameStyleId}
          onSelect={(id) => { setNameStyleId(id); saveNameStyleId(id); }}
          onClose={() => setShowNameStyle(false)}
        />
      )}
      <Ust baslik="Profil" onGeri={() => navigate(-1)} />


      <div style={{ position: "relative", zIndex: 1, maxWidth: "600px", margin: "0 auto", padding: "22px 16px 50px", display: "flex", flexDirection: "column", gap: "18px" }}>

        <Secenekler kay secenekler={TABS} deger={activeTab} onSec={setActiveTab} />

        {/* Profil sekmesi */}
        {activeTab === "profil" && (
          <>
            {/* Seçili Avatar Önizleme */}
            <div
              className="glass-card"
              style={{
                padding: "28px",
                marginBottom: "20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <PlayerAvatar emoji={avatar} size={90} float={isPremium} style={{ borderRadius: "50%" }} />
              <div style={{ textAlign: "center" }}>
                <PlayerName
                  name={name.trim() || "İsimsiz Kahraman"}
                  styleId={nameStyleId}
                  style={{ fontWeight: 800, fontSize: "1.15rem" }}
                />
                <div style={{ fontSize: "0.78rem", color: "#b4c6d4", marginTop: "3px" }}>
                  {currentMeta?.name || ""}
                  {isPremium && (
                    <span style={{ marginLeft: "6px", color: "#fbbf24", fontWeight: 700 }}>✦ PREMIUM</span>
                  )}
                </div>
              </div>
              {/* İsim stili butonu */}
              <button
                onClick={() => setShowNameStyle(true)}
                style={{
                  marginTop: "4px",
                  padding: "8px 18px",
                  borderRadius: "20px",
                  border: "1.5px solid color-mix(in srgb, var(--accent) 40%, transparent)",
                  background: "color-mix(in srgb, var(--accent) 12%, transparent)",
                  color: "#f4b63f",
                  fontFamily: "Nunito, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.78rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.2s",
                }}
              >
                İsim Stili
              </button>
            </div>

            {/* Kullanıcı Adı */}
            <div className="glass-card" style={{ padding: "22px", marginBottom: "20px" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b4c6d4", marginBottom: "10px" }}>
                Kullanıcı Adı
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setNameStatus("idle"); }}
                onKeyDown={(e) => e.key === "Enter" && degisti && nameStatus !== "checking" && adiKaydet()}
                readOnly={nameStatus === "checking"}
                aria-label="Kullanıcı adı"
                placeholder="Kullanıcı adın..."
                maxLength={20}
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.07)",
                  border: `1.5px solid ${
                    nameStatus === "available" ? "rgba(16,185,129,0.6)"
                    : nameStatus === "taken"   ? "rgba(239,68,68,0.6)"
                    : "rgba(255,255,255,0.15)"
                  }`,
                  borderRadius: "12px",
                  padding: "12px 16px",
                  color: "white",
                  fontSize: "1rem",
                  fontWeight: 600,
                  outline: "none",
                  fontFamily: "Nunito, sans-serif",
                  boxSizing: "border-box",
                  transition: "border-color 0.25s",
                }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "7px", alignItems: "center" }}>
                <span style={{ fontSize: "0.72rem", color: nameStatusColor, fontWeight: 600, transition: "color 0.2s" }}>
                  {nameStatusText}
                </span>
                <span style={{ fontSize: "0.72rem", color: "#b4c6d4" }}>
                  {name.length}/20
                </span>
              </div>
              {degisti && (
                <div className="ikili" style={{ marginTop: "12px" }}>
                  <button className="btn-secondary" disabled={nameStatus === "checking"} onClick={() => { setName(kayitli); setNameStatus("idle"); }}>Vazgeç</button>
                  <button className="btn-primary" disabled={nameStatus === "checking"} onClick={adiKaydet}>Kaydet</button>
                </div>
              )}
            </div>

            {/* Ücretsiz Avatarlar */}
            <div className="glass-card" style={{ padding: "22px", marginBottom: "16px" }}>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b4c6d4", marginBottom: "16px" }}>
                Ücretsiz Avatarlar
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {FREE_AVATARS.map((av) => {
                  const selected = avatar === av.emoji;
                  return (
                    <button
                      key={av.emoji}
                      onClick={() => { setAvatar(av.emoji); localStorage.setItem("quizmo_profile_avatar", av.emoji); window.dispatchEvent(new Event("quizmo-profile-updated")); }}
                      title={av.name}
                      style={{
                        width: "68px", height: "68px", borderRadius: "16px",
                        background: selected
                          ? "#fff6e6"
                          : "rgba(255,255,255,0.06)",
                        border: selected
                          ? "2px solid #f4b63f"
                          : "1.5px solid rgba(255,255,255,0.1)",
                        cursor: "pointer", fontSize: "1.9rem",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "all 0.2s ease",
                        transform: selected ? "translateY(-3px)" : "translateY(0)",
                                                position: "relative",
                      }}
                    >
                      {av.emoji}
                      {selected && (
                        <div style={{ position: "absolute", bottom: "4px", right: "4px", width: "14px", height: "14px", borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.5rem", color: "white", fontWeight: 900 }}>✓</div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Premium Avatarlar */}
            <div className="glass-card" style={{ padding: "22px", marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "#b4c6d4" }}>
                  Premium Karakterler
                </span>
                <span style={{ fontSize: "0.65rem", fontWeight: 800, color: "#fbbf24", background: "rgba(251,191,36,0.12)", border: "1px solid rgba(251,191,36,0.3)", borderRadius: "20px", padding: "2px 9px" }}>
                  DEMO
                </span>
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {PREMIUM_AVATARS.map((av) => {
                  const selected = avatar === av.emoji;
                  return (
                    <button
                      key={av.emoji}
                      onClick={() => { setAvatar(av.emoji); localStorage.setItem("quizmo_profile_avatar", av.emoji); window.dispatchEvent(new Event("quizmo-profile-updated")); }}
                      title={av.name}
                      style={{
                        padding: 0, background: "none", border: "none", cursor: "pointer",
                        transform: selected ? "translateY(-3px)" : "translateY(0)",
                        transition: "transform 0.2s ease",
                        position: "relative",
                      }}
                    >
                      <PlayerAvatar emoji={av.emoji} size={68} style={{ borderRadius: "16px", border: selected ? `2px solid ${av.glow}cc` : undefined }} />
                      {selected && (
                        <div style={{ position: "absolute", bottom: "4px", right: "4px", width: "14px", height: "14px", borderRadius: "50%", background: av.glow, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.5rem", color: "white", fontWeight: 900, zIndex: 2 }}>✓</div>
                      )}
                    </button>
                  );
                })}
              </div>
              <p style={{ fontSize: "0.75rem", color: "#b4c6d4", margin: "14px 0 0", textAlign: "center" }}>
                Premium karakterler yakında satın alınabilecek ✨
              </p>
            </div>

          </>
        )}

        {activeTab === "stats" && <GununGorevi />}
        {activeTab === "stats" && <Istatistik />}
        {activeTab === "achievements" && <AchievementsTab />}
        {activeTab === "friends" && <FriendsTab />}
        {activeTab === "themes" && <ThemesTab />}
      </div>
    </div>
      <AltMenu />
    </>
  );
}
