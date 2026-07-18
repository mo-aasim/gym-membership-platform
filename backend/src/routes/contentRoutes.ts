import { Router } from "express";
import * as contentController from "../controllers/contentController";

const router = Router();
router.get("/trainers", contentController.listTrainers);
router.get("/schedule", contentController.listSchedule);

export default router;
