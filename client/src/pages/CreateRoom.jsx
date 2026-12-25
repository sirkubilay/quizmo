import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import socket from "../socket";
import Ust from "../components/Ust";
import KategoriSec from "../components/KategoriSec";
import Secenekler from "../components/Secenekler";
import { getPlayerName } from "../utils/playerName";

const OYUNCU_SAYILARI = [2, 3, 4, 5, 6].map((n) => ({ value: n, label: n }));

export default function CreateRoom() {
  const navigate = useNavigate();
  const location = useLocation();
  const preCategory = location.state?.category || null;

  const [playerName] = useState(() => getPlayerName());
  const [avatar]     = useState(() => localStorage.getItem("quizmo_profile_avatar") || "😊");
  const [selectedCategory, setSelectedCategory] = useState(preCategory);
  const [maxPlayers, setMaxPlayers] = useState(6);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    socket.connect();

    socket.on("room_created", ({ roomCode, room }) => {
      navigate("/lobby", { state: { roomCode, room, isHost: true } });
    });

    socket.on("error", ({ message }) => {
      setError(message);
      setLoading(false);
    });

    return () => {
      socket.off("room_created");
      socket.off("error");
    };
  }, [navigate]);

  const handleCreate = () => {
    if (!selectedCategory) { setError("Önce bir kategori seç."); return; }
    setError("");
    setLoading(true);
    socket.emit("create_room", {
      playerName: playerName.trim(),
      category: selectedCategory.id,
      maxPlayers,
      avatar,
    });
  };

  const handleCatSelect = (cat) => {
    setSelectedCategory(prev => prev?.id === cat.id ? null : cat);
  };

  return (
    <>
      <Ust baslik="Oda oluştur" onGeri={() => navigate(-1)} />
      <main className="sayfa">
        <div className="kutu">
          <Secenekler baslik="En fazla oyuncu" secenekler={OYUNCU_SAYILARI} deger={maxPlayers} onSec={setMaxPlayers} />
        </div>
        <KategoriSec seciliId={selectedCategory?.id} onSec={handleCatSelect} />
        <div className="alt-cubuk">
          <span>{error || (selectedCategory ? `${selectedCategory.icon} ${selectedCategory.name}` : "Kategori seç")}</span>
          <button className="btn-primary" onClick={handleCreate} disabled={loading || !selectedCategory}>
            {loading ? "Oluşturuluyor…" : "Oda oluştur"}
          </button>
        </div>
      </main>
    </>
  );
}
