import { useEffect, useState } from "react";
import { api } from "../api/client";
import { Order } from "../types";
import { useAuth } from "../context/AuthContext";
import { Spinner } from "../components/ui";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#ff3c00", "#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899"];

export default function Dashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { username } = useAuth();

  useEffect(() => {
    api
      .orders()
      .then((d) => setOrders(d.orders))
      .finally(() => setLoading(false));
  }, []);

  const totalSpend = orders.reduce((s, o) => s + o.amount, 0);

  const chartData = orders.map((o, i) => ({
    name: `${o.plan?.name ?? "Plan"} #${i + 1}`,
    amount: o.amount,
  }));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">
        Welcome, <span className="text-flame-500">{username}</span>
      </h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="card p-6">
          <div className="text-sm text-white/50">Total Spend</div>
          <div className="mt-1 text-3xl font-extrabold text-flame-500">
            ₹{totalSpend.toLocaleString("en-IN")}
          </div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-white/50">Plans Owned</div>
          <div className="mt-1 text-3xl font-extrabold">
            {orders.length}
          </div>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-bold">Spending by Plan</h2>
      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner className="h-8 w-8 text-flame-500" />
        </div>
      ) : orders.length === 0 ? (
        <div className="card mt-4 p-10 text-center text-white/50">
          No purchases yet.{" "}
          <a href="/plans" className="font-semibold text-flame-500">
            Buy a plan →
          </a>
        </div>
      ) : (
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="card p-4">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" tick={{ fill: "#aaa", fontSize: 11 }} />
                <YAxis tick={{ fill: "#aaa", fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    background: "#15151a",
                    border: "1px solid #333",
                    borderRadius: 12,
                  }}
                />
                <Bar dataKey="amount" fill="#ff3c00" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-4">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="amount"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip
                  contentStyle={{
                    background: "#15151a",
                    border: "1px solid #333",
                    borderRadius: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <h2 className="mt-10 text-xl font-bold">Order History</h2>
      {orders.length === 0 ? (
        <p className="mt-2 text-white/50">No orders yet.</p>
      ) : (
        <div className="mt-4 space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="card flex items-center justify-between p-4">
              <div>
                <h3 className="font-semibold">{o.plan?.name ?? "Plan"}</h3>
                <span className="inline-block rounded-full bg-flame-500/15 px-2 py-0.5 text-xs font-semibold text-flame-500">
                  {o.status}
                </span>
              </div>
              <div className="text-right">
                <div className="font-bold">₹{o.amount.toLocaleString("en-IN")}</div>
                <small className="text-white/40">
                  {new Date(o.createdAt).toLocaleDateString()}
                </small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
