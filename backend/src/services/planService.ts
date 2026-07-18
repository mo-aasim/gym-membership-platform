import { prisma } from "../lib/prisma";

export async function listPlans() {
  return prisma.plan.findMany({ orderBy: { price: "asc" } });
}

export async function getPlan(id: string) {
  return prisma.plan.findUnique({ where: { id } });
}

export async function seedPlans() {
  const plans = [
    {
      name: "Basic",
      price: 999,
      tagline: "Start your fitness journey",
      features: JSON.stringify([
        "Full gym access",
        "Group classes",
        "Locker & shower",
        "App workout tracking",
      ]),
      highlight: false,
    },
    {
      name: "Pro",
      price: 1999,
      tagline: "For the consistent achiever",
      features: JSON.stringify([
        "Everything in Basic",
        "Unlimited group classes",
        "1 guest pass / month",
        "Nutrition basics guide",
      ]),
      highlight: true,
    },
    {
      name: "Elite",
      price: 4999,
      tagline: "Train like a pro",
      features: JSON.stringify([
        "Everything in Pro",
        "Personal trainer (4/mo)",
        "Recovery & sauna access",
        "Priority class booking",
      ]),
      highlight: false,
    },
  ];
  for (const p of plans) {
    await prisma.plan.upsert({
      where: { name: p.name },
      update: {
        tagline: p.tagline,
        features: p.features,
        highlight: p.highlight,
      },
      create: p,
    });
  }
}

export async function listTrainers() {
  return prisma.trainer.findMany({ orderBy: { rating: "desc" } });
}

export async function seedTrainers() {
  const trainers = [
    {
      name: "Aarav Sharma",
      role: "Strength Coach",
      bio: "Powerlifting specialist with 8+ years helping members build real strength.",
      img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400",
      rating: 4.9,
      specialties: JSON.stringify(["Strength", "Powerlifting", "Mobility"]),
    },
    {
      name: "Priya Nair",
      role: "Yoga & Mobility",
      bio: "Certified yoga instructor focused on breath, balance, and recovery.",
      img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400",
      rating: 4.8,
      specialties: JSON.stringify(["Yoga", "Mobility", "Breathwork"]),
    },
    {
      name: "Rohan Mehta",
      role: "HIIT & Conditioning",
      bio: "High-energy coach who lives for fat-loss and conditioning circuits.",
      img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400",
      rating: 4.7,
      specialties: JSON.stringify(["HIIT", "Conditioning", "Fat loss"]),
    },
    {
      name: "Sara Khan",
      role: "Nutrition Coach",
      bio: "Sports nutritionist who makes eating well simple and sustainable.",
      img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400",
      rating: 4.6,
      specialties: JSON.stringify(["Nutrition", "Weight management"]),
    },
  ];
  for (const t of trainers) {
    const existing = await prisma.trainer.findFirst({ where: { name: t.name } });
    if (!existing) await prisma.trainer.create({ data: t });
  }
}

export async function listSchedule() {
  return prisma.classSession.findMany();
}

export async function seedSchedule() {
  const sessions = [
    { day: "Mon", time: "06:30", name: "Sunrise Yoga", trainer: "Priya Nair", level: "All levels" },
    { day: "Mon", time: "18:00", name: "Strength 101", trainer: "Aarav Sharma", level: "Beginner" },
    { day: "Tue", time: "07:00", name: "HIIT Blast", trainer: "Rohan Mehta", level: "Intermediate" },
    { day: "Tue", time: "19:00", name: "Mobility Flow", trainer: "Priya Nair", level: "All levels" },
    { day: "Wed", time: "06:30", name: "Power Hour", trainer: "Aarav Sharma", level: "Advanced" },
    { day: "Wed", time: "18:30", name: "Conditioning", trainer: "Rohan Mehta", level: "Intermediate" },
    { day: "Thu", time: "07:00", name: "Core & Recovery", trainer: "Sara Khan", level: "All levels" },
    { day: "Thu", time: "19:00", name: "Strength 101", trainer: "Aarav Sharma", level: "Beginner" },
    { day: "Fri", time: "06:30", name: "Sunrise Yoga", trainer: "Priya Nair", level: "All levels" },
    { day: "Fri", time: "18:00", name: "HIIT Blast", trainer: "Rohan Mehta", level: "Intermediate" },
    { day: "Sat", time: "09:00", name: "Weekend Warrior", trainer: "Aarav Sharma", level: "All levels" },
    { day: "Sat", time: "11:00", name: "Family Mobility", trainer: "Priya Nair", level: "All levels" },
    { day: "Sun", time: "10:00", name: "Recovery Stretch", trainer: "Sara Khan", level: "All levels" },
  ];
  const count = await prisma.classSession.count();
  if (count === 0) {
    for (const s of sessions) await prisma.classSession.create({ data: s });
  }
}
