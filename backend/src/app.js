import express from "express";
import cors from "cors";
import healthRoutes from "./routes/health.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "backend" });
});

app.use("/api", healthRoutes);

export default app;