import { Plan, Order, Trainer, ClassSession } from "../types";

const TOKEN_KEY = "gym_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}
export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, { ...options, headers });
  if (!res.ok) {
    let message = "Request failed";
    try {
      const body = await res.json();
      message = body.message ?? message;
    } catch {
      /* ignore */
    }
    throw new ApiError(message, res.status);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  register: (username: string, password: string) =>
    request<{ token: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  login: (username: string, password: string) =>
    request<{ token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  plans: () => request<{ plans: Plan[] }>("/plans"),
  trainers: () => request<{ trainers: Trainer[] }>("/content/trainers"),
  schedule: () => request<{ schedule: ClassSession[] }>("/content/schedule"),
  orders: () => request<{ orders: Order[] }>("/orders"),
  purchase: (planId: string) =>
    request<{ clientSecret: string; amount: number }>("/orders/purchase", {
      method: "POST",
      body: JSON.stringify({ planId }),
    }),
  confirm: (planId: string) =>
    request<{ order: Order }>("/orders/confirm", {
      method: "POST",
      body: JSON.stringify({ planId }),
    }),
};
