import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Star, Activity } from "lucide-react";
import { api } from "../api/client";
import { Plan } from "../types";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Spinner } from "../components/ui";
import { PageTransition } from "../components/motion";
import { SectionHeading } from "../components/feedback";

// (SectionHeading imported above)

function parseFeatures(raw: string): string[] {
  try {
    return JSON.parse(raw) as string[];
  } catch {
    return ["Full gym access", "Group classes"];
  }
}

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
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-12">
        <SectionHeading
          eyebrow="Membership"
          title="Choose your plan"
          subtitle="Flexible plans that grow with your fitness journey."
        />

        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner className="h-8 w-8 text-flame-500" />
          </div>
        ) : (
          <StaggerGrid plans={plans} busy={busy} onBuy={buy} />
        )}

        <div className="mx-auto mt-16 max-w-md">
          <BmiCalculator />
        </div>
      </div>
    </PageTransition>
  );
}

function StaggerGrid({
  plans,
  busy,
  onBuy,
}: {
  plans: Plan[];
  busy: string | null;
  onBuy: (id: string) => void;
}) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      className="mt-10 grid gap-6 md:grid-cols-3"
    >
      {plans.map((p) => {
        const popular = p.highlight;
        const features = parseFeatures(p.features);
        return (
          <motion.div
            key={p.id}
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className={`card relative flex flex-col p-7 ${
              popular ? "ring-2 ring-flame-500" : ""
            }`}
          >
            {popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-flame-500 px-3 py-1 text-xs font-bold text-white shadow">
                MOST POPULAR
              </span>
            )}
            <h3 className="text-xl font-bold text-ink-900 dark:text-white">
              {p.name}
            </h3>
            <p className="mt-1 text-sm text-muted">{p.tagline}</p>
            <div className="mt-3 text-4xl font-extrabold text-flame-500">
              ₹{p.price.toLocaleString("en-IN")}
              <span className="text-sm font-medium text-muted">/mo</span>
            </div>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-ink-700 dark:text-ink-200">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-flame-500" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => onBuy(p.id)}
              disabled={busy === p.id}
              className="btn-flame mt-6 w-full"
            >
              {busy === p.id ? (
                <Spinner className="h-4 w-4" />
              ) : (
                <>
                  <Star className="h-4 w-4" /> Buy Plan
                </>
              )}
            </button>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

function BmiCalculator() {
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const [result, setResult] = useState<{ bmi: number; cat: string } | null>(
    null
  );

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
      <div className="flex items-center gap-2">
        <Activity className="h-5 w-5 text-flame-500" />
        <h3 className="text-lg font-bold text-ink-900 dark:text-white">
          BMI Calculator
        </h3>
      </div>
      <p className="mb-4 text-sm text-muted">Check where you stand.</p>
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
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 rounded-xl bg-flame-500/10 p-4 text-center"
        >
          <div className="text-2xl font-extrabold text-flame-500">
            {result.bmi}
          </div>
          <div className="text-sm text-ink-700 dark:text-ink-200">
            {result.cat}
          </div>
        </motion.div>
      )}
    </div>
  );
}
