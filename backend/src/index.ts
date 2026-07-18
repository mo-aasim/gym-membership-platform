import express from "express";
import cors from "cors";
import { config } from "./utils/config";
import { errorHandler } from "./middleware/errorHandler";
import authRoutes from "./routes/authRoutes";
import planRoutes from "./routes/planRoutes";
import orderRoutes from "./routes/orderRoutes";
import contentRoutes from "./routes/contentRoutes";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ status: "ok" }));
  app.use("/api/auth", authRoutes);
  app.use("/api/plans", planRoutes);
  app.use("/api/orders", orderRoutes);
  app.use("/api/content", contentRoutes);

  app.use(errorHandler);
  return app;
}

if (require.main === module) {
  const app = createApp();
  app.listen(config.port, () => {
    console.log(`Gym API listening on port ${config.port}`);
  });
}
