import { Link, useNavigate } from "react-router-dom";
import { Flame } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { isAuthenticated, username, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/80 backdrop-blur-xl dark:border-white/5 dark:bg-surface-dark/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-extrabold text-ink-900 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-flame-500 text-white">
            <Flame className="h-5 w-5" />
          </span>
          ZIM<span className="text-flame-500">Fitness</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 hover:text-flame-600 dark:text-ink-200 dark:hover:bg-white/10 dark:hover:text-flame-400 sm:block"
          >
            Home
          </Link>
          <Link
            to="/plans"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 hover:text-flame-600 dark:text-ink-200 dark:hover:bg-white/10 dark:hover:text-flame-400 sm:block"
          >
            Plans
          </Link>
          <Link
            to="/trainers"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 hover:text-flame-600 dark:text-ink-200 dark:hover:bg-white/10 dark:hover:text-flame-400 sm:block"
          >
            Trainers
          </Link>
          <Link
            to="/schedule"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 hover:text-flame-600 dark:text-ink-200 dark:hover:bg-white/10 dark:hover:text-flame-400 sm:block"
          >
            Schedule
          </Link>
          {isAuthenticated && (
            <Link
              to="/dashboard"
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 hover:text-flame-600 dark:text-ink-200 dark:hover:bg-white/10 dark:hover:text-flame-400"
            >
              Dashboard
            </Link>
          )}
          <ThemeToggle />
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <span className="hidden text-sm text-muted sm:block">
                {username}
              </span>
              <button onClick={handleLogout} className="btn-outline text-sm">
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
