import { Request, Response } from "express";
import { z } from "zod";
import * as orderService from "../services/orderService";
import { asyncHandler, AppError } from "../utils/errors";
import { config } from "../utils/config";

const purchaseSchema = z.object({ planId: z.string().min(1) });

export const purchase = asyncHandler(async (req: Request, res: Response) => {
  if (!config.stripeSecretKey) {
    throw new AppError("Payments are not configured on the server", 503);
  }
  const { planId } = purchaseSchema.parse(req.body);
  const result = await orderService.purchasePlan(req.user!.userId, planId);
  res.json(result);
});

export const confirm = asyncHandler(async (req: Request, res: Response) => {
  const { planId } = purchaseSchema.parse(req.body);
  const order = await orderService.confirmPurchase(req.user!.userId, planId);
  res.status(201).json({ order });
});

export const listOrders = asyncHandler(async (req: Request, res: Response) => {
  const orders = await orderService.listOrders(req.user!.userId);
  res.json({ orders });
});
