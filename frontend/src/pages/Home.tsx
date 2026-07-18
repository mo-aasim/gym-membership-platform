import { CountUp } from "../components/CountUp";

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
  return (
    <div>
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/80 via-ink-900/70 to-ink-900" />
        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center animate-fade-in">
          <span className="inline-block rounded-full bg-flame-500/20 px-4 py-1 text-sm font-semibold text-flame-500">
            #1 Fitness Studio
          </span>
          <h1 className="mt-5 text-5xl font-extrabold leading-tight sm:text-6xl">
            Build Your <span className="text-flame-500">Dream Body</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">
            Modern equipment, expert trainers, and membership plans that flex
            with your goals.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <a href="/plans" className="btn-flame px-7 py-3 text-base">
              View Plans
            </a>
            <a href="/login" className="btn-outline px-7 py-3 text-base">
              Join Now
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 py-16 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-6 text-center">
            <div className="text-3xl font-extrabold text-flame-500">
              <CountUp end={s.end} suffix={s.suffix} />
            </div>
            <div className="mt-1 text-sm text-white/60">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20">
        <h2 className="text-center text-3xl font-extrabold">Loved by members</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-6">
              <p className="text-white/80">“{t.text}”</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-flame-500 font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
