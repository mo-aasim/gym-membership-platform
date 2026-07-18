import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, username, logout, theme, toggleTheme } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-900/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold">
          <span className="text-2xl">🔥</span>
          <span>
            ZIM<span className="text-flame-500">Fitness</span>
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <Link to="/" className="text-sm font-medium text-white/80 hover:text-flame-500">
            Home
          </Link>
          <Link to="/plans" className="text-sm font-medium text-white/80 hover:text-flame-500">
            Plans
          </Link>
          {isAuthenticated && (
            <Link to="/dashboard" className="text-sm font-medium text-white/80 hover:text-flame-500">
              Dashboard
            </Link>
          )}
          <button
            onClick={toggleTheme}
            className="btn-outline px-3 py-1.5 text-sm"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <span className="hidden text-sm text-white/60 sm:block">{username}</span>
              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="btn-outline px-3 py-1.5 text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-flame text-sm">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
