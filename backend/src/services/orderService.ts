import { prisma } from "../lib/prisma";
import { AppError } from "../utils/errors";
import * as paymentService from "./paymentService";

export async function purchasePlan(userId: string, planId: string) {
  const plan = await prisma.plan.findUnique({ where: { id: planId } });
  if (!plan) throw new AppError("Plan not found", 404);

  const payment = await paymentService.createPaymentIntent(plan.price, {
    userId,
    planId,
  });

  return { clientSecret: payment.clientSecret, amount: plan.price };
}

export async function confirmPurchase(userId: string, planId: string) {
  const plan = await prisma.plan.findUnique({ where: { id: planId } });
  if (!plan) throw new AppError("Plan not found", 404);

  return prisma.order.create({
    data: { userId, planId, amount: plan.price, status: "paid" },
  });
}

export async function listOrders(userId: string) {
  return prisma.order.findMany({
    where: { userId },
    include: { plan: true },
    orderBy: { createdAt: "desc" },
  });
}
