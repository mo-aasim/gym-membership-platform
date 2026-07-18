import { Request, Response } from "express";
import * as planService from "../services/planService";
import { asyncHandler } from "../utils/errors";

export const listTrainers = asyncHandler(
  async (_req: Request, res: Response) => {
    const trainers = await planService.listTrainers();
    res.json({ trainers });
  }
);

export const listSchedule = asyncHandler(
  async (_req: Request, res: Response) => {
    const schedule = await planService.listSchedule();
    res.json({ schedule });
  }
);
