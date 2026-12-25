import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import socket from "../socket";
import Ust from "../components/Ust";
import PlayerAvatar from "../components/PlayerAvatar";
import { getPlayerName } from "../utils/playerName";

export default function JoinRoom() {
  const navigate = useNavigate();
  const [playerName] = useState(() => getPlayerName());
  const [avatar]     = useState(() => localStorage.getItem("quizmo_profile_avatar") || "😊");
  const [roomCode, setRoomCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    socket.connect();

    socket.on("room_joined", ({ roomCode, room }) => {
      navigate("/lobby", { state: { roomCode, room, isHost: false } });
    });

    socket.on("error", ({ message }) => {
      setError(message);
      setLoading(false);
    });

    return () => {
      socket.off("room_joined");
      socket.off("error");
    };
  }, [playerName, navigate]);

  const handleJoin = () => {
    if (!playerName.trim()) { setError("Önce profilinden bir isim gir."); return; }
    if (!roomCode.trim() || roomCode.length < 4) { setError("Geçerli bir oda kodu gir."); return; }
    setError("");
    setLoading(true);
    socket.emit("join_room", { playerName: playerName.trim(), roomCode: roomCode.toUpperCase().trim(), avatar });
  };

  const handleCodeChange = (e) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
    setRoomCode(val);
  };

  return (
    <>
      <Ust baslik="Odaya katıl" onGeri={() => navigate(-1)} />
      <main className="sayfa dar">
        <div className="kutu krem">
          <label htmlFor="oda-kodu"><h2 style={{ marginBottom: 12 }}>Oda kodu</h2></label>
          <input
            id="oda-kodu"
            className="kod-gir"
            type="text"
            autoComplete="off"
            value={roomCode}
            onChange={handleCodeChange}
            placeholder="ABC123"
            maxLength={6}
            onKeyDown={(e) => e.key === "Enter" && handleJoin()}
          />
        </div>
        <div className="kisi">
          <PlayerAvatar emoji={avatar} size={42} />
          <div>{playerName}</div>
        </div>
        {error && <div className="hata" role="alert">{error}</div>}
        <button className="btn-primary" onClick={handleJoin} disabled={loading}>
          {loading ? "Katılınıyor…" : "Odaya gir"}
        </button>
      </main>
    </>
  );
}
