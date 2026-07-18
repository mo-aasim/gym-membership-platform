export interface Plan {
  id: string;
  name: string;
  price: number;
  tagline: string;
  features: string;
  highlight: boolean;
}

export interface Order {
  id: string;
  planId: string;
  amount: number;
  status: string;
  createdAt: string;
  plan: Plan;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  bio: string;
  img: string;
  rating: number;
  specialties: string;
}

export interface ClassSession {
  id: string;
  day: string;
  time: string;
  name: string;
  trainer: string;
  level: string;
}

export interface AuthResponse {
  token: string;
}
