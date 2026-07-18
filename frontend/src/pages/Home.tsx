import { CountUp } from "../components/CountUp";
import { motion } from "framer-motion";
import { Quote, Star, ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { PageTransition, FadeIn } from "../components/motion";
import { AnimatePresence } from "framer-motion";

const stats = [
  { label: "Members", end: 12000, suffix: "+" },
  { label: "Expert Trainers", end: 48, suffix: "" },
  { label: "Classes / week", end: 200, suffix: "+" },
  { label: "Cities", end: 12, suffix: "" },
];

const testimonials = [
  {
    name: "Aarav S.",
    text: "Lost 14kg in 6 months. The trainers actually care about your progress.",
    role: "Member since 2023",
  },
  {
    name: "Priya M.",
    text: "Best gym in town. Clean equipment, great vibe, flexible plans.",
    role: "Member since 2022",
  },
  {
    name: "Rohan K.",
    text: "The dashboard keeps me motivated — I can see every rupee I've invested.",
    role: "Member since 2024",
  },
];

export default function Home() {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];

  const move = (dir: number) =>
    setIdx((prev) => (prev + dir + testimonials.length) % testimonials.length);

  return (
    <PageTransition>
      <div>
        {/* Hero */}
        <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1600&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900/85 via-ink-900/75 to-ink-900/95" />
          <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block rounded-full bg-flame-500/20 px-4 py-1 text-sm font-semibold text-flame-400"
            >
              #1 Fitness Studio
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-5 text-5xl font-extrabold leading-tight text-white sm:text-6xl"
            >
              Build Your <span className="text-flame-500">Dream Body</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-5 max-w-xl text-lg text-white/75"
            >
              Modern equipment, expert trainers, and membership plans that flex
              with your goals.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-8 flex justify-center gap-3"
            >
              <a href="/plans" className="btn-flame px-7 py-3 text-base">
                View Plans
              </a>
              <a href="/trainers" className="btn-outline px-7 py-3 text-base">
                Meet Trainers
              </a>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <FadeIn className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 py-16 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="card p-6 text-center">
              <div className="text-3xl font-extrabold text-flame-500">
                <CountUp end={s.end} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-sm text-muted">{s.label}</div>
            </div>
          ))}
        </FadeIn>

        {/* Testimonials carousel */}
        <section className="mx-auto max-w-3xl px-4 pb-20">
          <h2 className="text-center section-title">Loved by members</h2>
          <div className="card relative mt-8 overflow-hidden p-8 text-center">
            <Quote className="mx-auto h-8 w-8 text-flame-500/40" />
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <p className="mt-3 text-lg font-medium text-ink-800 dark:text-ink-100">
                  “{t.text}”
                </p>
                <div className="mt-5 flex items-center justify-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-flame-500 font-bold text-white">
                    {t.name[0]}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-ink-900 dark:text-white">
                      {t.name}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                onClick={() => move(-1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition hover:border-flame-400 hover:text-flame-600 dark:border-white/10 dark:text-ink-300"
                aria-label="Previous"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 w-2 rounded-full transition ${
                      i === idx ? "bg-flame-500" : "bg-ink-300 dark:bg-white/20"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => move(1)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition hover:border-flame-400 hover:text-flame-600 dark:border-white/10 dark:text-ink-300"
                aria-label="Next"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
