import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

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
    <div className="mx-auto flex max-w-md flex-col px-4 py-16">
      <div className="card p-8">
        <h2 className="text-center text-2xl font-extrabold">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h2>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input
            className="input"
            placeholder="Username (min 3)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            className="input"
            placeholder="Password (min 6)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && (
            <div className="rounded-lg bg-red-500/20 px-3 py-2 text-sm text-red-300">
              {error}
            </div>
          )}
          <button type="submit" disabled={busy} className="btn-flame w-full">
            {busy ? "Please wait…" : mode === "login" ? "Login" : "Register"}
          </button>
        </form>
        <button
          className="mt-4 w-full text-center text-sm font-medium text-flame-500 hover:underline"
          onClick={() => setMode((m) => (m === "login" ? "register" : "login"))}
        >
          {mode === "login"
            ? "Need an account? Register"
            : "Already have an account? Login"}
        </button>
      </div>
    </div>
  );
}
