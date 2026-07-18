import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Award } from "lucide-react";
import { api } from "../api/client";
import { Trainer } from "../types";
import { Spinner } from "../components/ui";
import { PageTransition } from "../components/motion";
import { SectionHeading, EmptyState } from "../components/feedback";

function parseSpecialties(raw: string): string[] {
  try {
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

export default function Trainers() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .trainers()
      .then((d) => setTrainers(d.trainers))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeading
          eyebrow="Our team"
          title="Meet the trainers"
          subtitle="Certified coaches who care about your progress."
        />

        {loading ? (
          <div className="mt-10 flex justify-center">
            <Spinner className="h-8 w-8 text-flame-500" />
          </div>
        ) : trainers.length === 0 ? (
          <EmptyState title="No trainers yet" />
        ) : (
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {trainers.map((t) => {
              const specs = parseSpecialties(t.specialties);
              return (
                <motion.div
                  key={t.id}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    show: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ y: -6 }}
                  className="card overflow-hidden"
                >
                  <div className="relative h-44 overflow-hidden bg-ink-100 dark:bg-white/5">
                    <img
                      src={t.img}
                      alt={t.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-xs font-semibold text-white backdrop-blur">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {t.rating.toFixed(1)}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-base font-bold text-ink-900 dark:text-white">
                      {t.name}
                    </h3>
                    <p className="text-sm font-medium text-flame-500">
                      {t.role}
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm text-muted">
                      {t.bio}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {specs.map((s) => (
                        <span
                          key={s}
                          className="inline-flex items-center gap-1 rounded-full bg-flame-50 px-2 py-0.5 text-xs font-medium text-flame-700 dark:bg-flame-500/10 dark:text-flame-300"
                        >
                          <Award className="h-3 w-3" />
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </PageTransition>
  );
}
