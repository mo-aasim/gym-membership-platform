import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { api, getToken, setToken, clearToken } from "../api/client";

interface AuthContextValue {
  username: string | null;
  isAuthenticated: boolean;
  theme: "dark" | "light";
  login: (u: string, p: string) => Promise<void>;
  register: (u: string, p: string) => Promise<void>;
  logout: () => void;
  toggleTheme: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const THEME_KEY = "gym_theme";

function decodeUsername(token: string): string | null {
  try {
    return JSON.parse(atob(token.split(".")[1])).username ?? null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState<string | null>(() => {
    const t = getToken();
    return t ? decodeUsername(t) : null;
  });
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (localStorage.getItem(THEME_KEY) as "dark" | "light") || "dark"
  );

  useEffect(() => {
    document.body.className = theme === "light" ? "light" : "";
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const login = async (u: string, p: string) => {
    const { token } = await api.login(u, p);
    setToken(token);
    setUsername(decodeUsername(token));
  };
  const register = async (u: string, p: string) => {
    const { token } = await api.register(u, p);
    setToken(token);
    setUsername(decodeUsername(token));
  };
  const logout = () => {
    clearToken();
    setUsername(null);
  };
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <AuthContext.Provider
      value={{
        username,
        isAuthenticated: !!username,
        theme,
        login,
        register,
        logout,
        toggleTheme,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
