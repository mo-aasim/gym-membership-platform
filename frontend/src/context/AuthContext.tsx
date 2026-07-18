import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";
import { api, getToken, setToken, clearToken } from "../api/client";

interface AuthContextValue {
  username: string | null;
  isAuthenticated: boolean;
  login: (u: string, p: string) => Promise<void>;
  register: (u: string, p: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function decodeUsername(token: string): string | null {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.username ?? null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState<string | null>(() => {
    const t = getToken();
    return t ? decodeUsername(t) : null;
  });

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

  return (
    <AuthContext.Provider
      value={{
        username,
        isAuthenticated: !!username,
        login,
        register,
        logout,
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
