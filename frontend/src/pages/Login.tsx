import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, User, Flame } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { PageTransition } from "../components/motion";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"login" | "register">("login");
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "login") await login(username, password);
      else await register(username, password);
      notify(mode === "login" ? "Welcome back!" : "Account created", "success");
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <PageTransition>
      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-card-light dark:border-white/5 dark:bg-surface-dark-raised dark:shadow-card md:grid-cols-2">
        <div className="relative hidden flex-col justify-between bg-gradient-to-br from-flame-500 to-flame-700 p-8 text-white md:flex">
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-center gap-2 text-xl font-extrabold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
              <Flame className="h-5 w-5" />
            </span>
            ZIMFitness
          </div>
          <div className="relative">
            <h2 className="text-2xl font-extrabold leading-tight">
              Train harder. Track smarter.
            </h2>
            <p className="mt-3 text-sm text-white/85">
              Log in to view your plans, spending, and progress — all in one
              dashboard.
            </p>
          </div>
          <p className="relative text-xs text-white/70">
            Demo app · Stripe runs in test mode.
          </p>
        </div>

        <div className="p-8">
          <h2 className="text-center text-2xl font-extrabold text-ink-900 dark:text-white">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink-700 dark:text-ink-200">
                Username
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  className="input pl-9"
                  placeholder="at least 3 characters"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-ink-700 dark:text-ink-200">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  type="password"
                  className="input pl-9"
                  placeholder="at least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg bg-red-500/20 px-3 py-2 text-sm text-red-600 dark:text-red-300"
              >
                {error}
              </motion.div>
            )}
            <button type="submit" disabled={busy} className="btn-flame w-full">
              {busy ? "Please wait…" : mode === "login" ? "Login" : "Register"}
            </button>
          </form>
          <button
            className="mt-4 w-full text-center text-sm font-medium text-flame-600 hover:underline dark:text-flame-400"
            onClick={() => setMode((m) => (m === "login" ? "register" : "login"))}
          >
            {mode === "login"
              ? "Need an account? Register"
              : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
