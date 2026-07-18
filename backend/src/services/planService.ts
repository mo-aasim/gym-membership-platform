import { prisma } from "../lib/prisma";

export async function listPlans() {
  return prisma.plan.findMany({ orderBy: { price: "asc" } });
}

export async function getPlan(id: string) {
  return prisma.plan.findUnique({ where: { id } });
}

export async function seedPlans() {
  const plans = [
    { name: "Basic", price: 999 },
    { name: "Pro", price: 1999 },
    { name: "Elite", price: 4999 },
  ];
  for (const p of plans) {
    await prisma.plan.upsert({
      where: { name: p.name },
      update: {},
      create: p,
    });
  }
}
