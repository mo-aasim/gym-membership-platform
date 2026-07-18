import { useEffect, useState } from "react";
import { api } from "../api/client";
import { Order } from "../types";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Spinner } from "../components/ui";
import { PageTransition } from "../components/motion";
import { SectionHeading, EmptyState } from "../components/feedback";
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
import { Wallet, CreditCard, TrendingUp } from "lucide-react";

const COLORS = ["#ff3c00", "#10b981", "#3b82f6", "#f59e0b", "#8b5cf6", "#ec4899"];

export default function Dashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { username } = useAuth();
  const { theme } = useTheme();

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

  const grid = theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)";
  const axis = theme === "dark" ? "#aaa" : "#64748b";
  const tooltipBg = theme === "dark" ? "#15151a" : "#ffffff";
  const tooltipBorder = theme === "dark" ? "#333" : "#e2e8f0";

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-extrabold text-ink-900 dark:text-white">
          Welcome, <span className="text-flame-500">{username}</span>
        </h1>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Stat
            icon={<Wallet className="h-5 w-5" />}
            label="Total Spend"
            value={`₹${totalSpend.toLocaleString("en-IN")}`}
          />
          <Stat
            icon={<CreditCard className="h-5 w-5" />}
            label="Plans Owned"
            value={String(orders.length)}
          />
          <Stat
            icon={<TrendingUp className="h-5 w-5" />}
            label="Avg / Plan"
            value={
              orders.length
                ? `₹${Math.round(totalSpend / orders.length).toLocaleString("en-IN")}`
                : "—"
            }
          />
        </div>

        <SectionHeading
          className="mt-10"
          title="Spending by Plan"
          subtitle="A quick visual of where your membership money goes."
        />
        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="h-8 w-8 text-flame-500" />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            className="mt-6"
            title="No purchases yet"
            description="Buy a plan to see your spending breakdown."
            action={
              <a href="/plans" className="btn-flame">
                Buy a plan
              </a>
            }
          />
        ) : (
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <div className="card p-4">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={grid} />
                  <XAxis dataKey="name" tick={{ fill: axis, fontSize: 11 }} />
                  <YAxis tick={{ fill: axis, fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      background: tooltipBg,
                      border: `1px solid ${tooltipBorder}`,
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
                      background: tooltipBg,
                      border: `1px solid ${tooltipBorder}`,
                      borderRadius: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <SectionHeading
          className="mt-10"
          title="Order History"
          subtitle="Every plan you've purchased."
        />
        {orders.length === 0 ? (
          <p className="mt-2 text-muted">No orders yet.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="card flex items-center justify-between p-4">
                <div>
                  <h3 className="font-semibold text-ink-900 dark:text-white">
                    {o.plan?.name ?? "Plan"}
                  </h3>
                  <span className="inline-block rounded-full bg-flame-500/15 px-2 py-0.5 text-xs font-semibold text-flame-600 dark:text-flame-300">
                    {o.status}
                  </span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-ink-900 dark:text-white">
                    ₹{o.amount.toLocaleString("en-IN")}
                  </div>
                  <small className="text-muted">
                    {new Date(o.createdAt).toLocaleDateString()}
                  </small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="card flex items-center gap-4 p-6">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-flame-50 text-flame-600 dark:bg-flame-500/10 dark:text-flame-300">
        {icon}
      </div>
      <div>
        <div className="text-sm text-muted">{label}</div>
        <div className="text-2xl font-extrabold text-ink-900 dark:text-white">
          {value}
        </div>
      </div>
    </div>
  );
}
