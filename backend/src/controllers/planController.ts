import { Request, Response } from "express";
import * as planService from "../services/planService";
import { asyncHandler, AppError } from "../utils/errors";

export const listPlans = asyncHandler(async (_req: Request, res: Response) => {
  const plans = await planService.listPlans();
  res.json({ plans });
});

export const getPlan = asyncHandler(async (req: Request, res: Response) => {
  const plan = await planService.getPlan(req.params.id);
  if (!plan) throw new AppError("Plan not found", 404);
  res.json({ plan });
});
