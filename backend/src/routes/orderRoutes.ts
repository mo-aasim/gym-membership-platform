import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import * as orderController from "../controllers/orderController";

const router = Router();
router.use(authMiddleware);
router.post("/purchase", orderController.purchase);
router.post("/confirm", orderController.confirm);
router.get("/", orderController.listOrders);
export default router;
