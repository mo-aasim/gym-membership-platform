import { Send, MessageCircle, Globe, Flame } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "Plans", to: "/plans" },
  { label: "Trainers", to: "/trainers" },
  { label: "Schedule", to: "/schedule" },
  { label: "Dashboard", to: "/dashboard" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink-100 bg-white/60 dark:border-white/5 dark:bg-surface-dark-raised/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-xl font-extrabold text-ink-900 dark:text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-flame-500 text-white">
              <Flame className="h-5 w-5" />
            </span>
            ZIM<span className="text-flame-500">Fitness</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Modern equipment, expert trainers, and membership plans that flex
            with your goals.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-ink-900 dark:text-white">
            Explore
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  className="transition hover:text-flame-600 dark:hover:text-flame-400"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-ink-900 dark:text-white">
            Studio
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>Open 5am – 11pm</li>
            <li>12 cities & counting</li>
            <li>Free first class</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-ink-900 dark:text-white">
            Follow
          </h4>
          <div className="mt-3 flex gap-3">
            {[Send, MessageCircle, Globe].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink-200 text-ink-600 transition hover:border-flame-400 hover:text-flame-600 dark:border-white/10 dark:text-ink-300 dark:hover:text-flame-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-ink-100 py-5 text-center text-xs text-muted dark:border-white/5">
        © {new Date().getFullYear()} ZIM Fitness · Built as a full-stack demo
      </div>
    </footer>
  );
}
