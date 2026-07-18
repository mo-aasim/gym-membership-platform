import { Router } from "express";
import * as planController from "../controllers/planController";

const router = Router();
router.get("/", planController.listPlans);
router.get("/:id", planController.getPlan);
export default router;
