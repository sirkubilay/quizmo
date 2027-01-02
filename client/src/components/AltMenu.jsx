import { useLocation, useNavigate } from "react-router-dom";
import { Ikon } from "./Bilge";
import "./altmenu.css";

const MENU = [
  { ikon: "ev",       ad: "Ana sayfa",   path: "/" },
  { ikon: "kategori", ad: "Kategoriler", path: "/solo" },
  { ikon: "kupa",     ad: "Sıralama",    path: "/leaderboard" },
  { ikon: "profil",   ad: "Profil",      path: "/profile" },
];

/* Ana sayfalar arasında geçiş; oyun ve oda ekranlarında gösterilmez */
export default function AltMenu() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <nav className="alt-menu" aria-label="Ana menü">
      {MENU.map((m) => (
        <button
          key={m.path}
          aria-current={pathname === m.path || (m.path !== "/" && pathname.startsWith(m.path + "/")) ? "page" : undefined}
          onClick={() => pathname !== m.path && navigate(m.path, { replace: pathname !== "/" })}
        >
          <Ikon ad={m.ikon} />
          <span>{m.ad}</span>
        </button>
      ))}
    </nav>
  );
}
