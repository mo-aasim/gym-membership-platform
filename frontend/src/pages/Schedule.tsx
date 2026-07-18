import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, CalendarDays, Signal } from "lucide-react";
import { api } from "../api/client";
import { ClassSession } from "../types";
import { Spinner } from "../components/ui";
import { PageTransition } from "../components/motion";
import { SectionHeading, EmptyState } from "../components/feedback";

const DAY_ORDER = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Schedule() {
  const [schedule, setSchedule] = useState<ClassSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .schedule()
      .then((d) => setSchedule(d.schedule))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const byDay = DAY_ORDER.map((day) => ({
    day,
    classes: schedule
      .filter((s) => s.day === day)
      .sort((a, b) => a.time.localeCompare(b.time)),
  })).filter((g) => g.classes.length > 0);

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-12">
        <SectionHeading
          eyebrow="Weekly"
          title="Class schedule"
          subtitle="Book a spot and train with our coaches all week long."
        />

        {loading ? (
          <div className="mt-10 flex justify-center">
            <Spinner className="h-8 w-8 text-flame-500" />
          </div>
        ) : byDay.length === 0 ? (
          <EmptyState title="No classes scheduled" />
        ) : (
          <div className="mt-10 space-y-6">
            {byDay.map((group, gi) => (
              <motion.div
                key={group.day}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.04 }}
              >
                <div className="mb-3 flex items-center gap-2 text-lg font-bold text-ink-900 dark:text-white">
                  <CalendarDays className="h-5 w-5 text-flame-500" />
                  {group.day}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {group.classes.map((c) => (
                    <div key={c.id} className="card flex items-center gap-4 p-4">
                      <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-flame-50 text-flame-600 dark:bg-flame-500/10 dark:text-flame-300">
                        <Clock className="h-4 w-4" />
                        <span className="text-[10px] font-bold">
                          {c.time}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-ink-900 dark:text-white">
                          {c.name}
                        </div>
                        <div className="text-xs text-muted">
                          with {c.trainer}
                        </div>
                      </div>
                      <span className="chip">
                        <Signal className="h-3 w-3" />
                        {c.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
