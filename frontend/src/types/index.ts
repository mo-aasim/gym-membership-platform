export interface Plan {
  id: string;
  name: string;
  price: number;
}

export interface Order {
  id: string;
  planId: string;
  amount: number;
  status: string;
  createdAt: string;
  plan: Plan;
}

export interface AuthResponse {
  token: string;
}
