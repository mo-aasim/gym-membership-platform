import { Request, Response } from "express";
import { z } from "zod";
import * as authService from "../services/authService";
import { asyncHandler } from "../utils/errors";

const credentialsSchema = z.object({
  username: z.string().min(3).max(30),
  password: z.string().min(6).max(100),
});

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { username, password } = credentialsSchema.parse(req.body);
  const token = await authService.register(username, password);
  res.status(201).json({ token });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { username, password } = credentialsSchema.parse(req.body);
  const token = await authService.login(username, password);
  res.json({ token });
});
