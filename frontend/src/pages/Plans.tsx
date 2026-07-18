import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { Plan } from "../types";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Spinner } from "../components/ui";

export default function Plans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .plans()
      .then((d) => setPlans(d.plans))
      .finally(() => setLoading(false));
  }, []);

  const buy = async (id: string) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    setBusy(id);
    try {
      await api.purchase(id);
      await api.confirm(id);
      notify("Plan purchased! 💪", "success");
    } catch (e: any) {
      notify(e.message, "error");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-center text-3xl font-extrabold">Membership Plans</h1>
      <p className="mt-2 text-center text-white/60">
        Choose the plan that fits your journey.
      </p>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner className="h-8 w-8 text-flame-500" />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((p, i) => {
            const popular = i === 1;
            return (
              <div
                key={p.id}
                className={`card relative flex flex-col p-7 transition-transform duration-300 hover:-translate-y-1 ${
                  popular ? "ring-2 ring-flame-500" : ""
                }`}
              >
                {popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-flame-500 px-3 py-1 text-xs font-bold">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="text-xl font-bold">{p.name}</h3>
                <div className="mt-3 text-4xl font-extrabold text-flame-500">
                  ₹{p.price.toLocaleString("en-IN")}
                </div>
                <p className="text-sm text-white/50">per month</p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-white/70">
                  <li>✓ Full gym access</li>
                  <li>✓ Group classes</li>
                  <li>✓ {p.name === "Elite" ? "Personal trainer" : "App tracking"}</li>
                </ul>
                <button
                  onClick={() => buy(p.id)}
                  disabled={busy === p.id}
                  className="btn-flame mt-6 w-full"
                >
                  {busy === p.id ? <Spinner className="h-4 w-4" /> : "Buy Plan"}
                </button>
              </div>
            );
          })}
        </div>
      )}

      <div className="mx-auto mt-16 max-w-md">
        <BmiCalculator />
      </div>
    </div>
  );
}

function BmiCalculator() {
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const [result, setResult] = useState<{ bmi: number; cat: string } | null>(null);

  const calc = () => {
    const heightM = Number(h) / 100;
    const weight = Number(w);
    if (!heightM || !weight) return;
    const bmi = weight / (heightM * heightM);
    let cat = "Normal";
    if (bmi < 18.5) cat = "Underweight";
    else if (bmi < 25) cat = "Normal";
    else if (bmi < 30) cat = "Overweight";
    else cat = "Obese";
    setResult({ bmi: Math.round(bmi * 10) / 10, cat });
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-bold">BMI Calculator</h3>
      <p className="mb-4 text-sm text-white/50">Check where you stand.</p>
      <div className="space-y-3">
        <input
          className="input"
          type="number"
          placeholder="Height (cm)"
          value={h}
          onChange={(e) => setH(e.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Weight (kg)"
          value={w}
          onChange={(e) => setW(e.target.value)}
        />
        <button onClick={calc} className="btn-outline w-full">
          Calculate
        </button>
      </div>
      {result && (
        <div className="mt-4 rounded-xl bg-flame-500/10 p-4 text-center animate-pop">
          <div className="text-2xl font-extrabold text-flame-500">
            {result.bmi}
          </div>
          <div className="text-sm text-white/70">{result.cat}</div>
        </div>
      )}
    </div>
  );
}
