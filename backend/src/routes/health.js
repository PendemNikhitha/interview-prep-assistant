import { Router } from "express";

const router = Router();

router.get("/ai-health", async (req, res) => {
  try {
    const response = await fetch(`${process.env.AI_SERVICE_URL}/health`);
    const data = await response.json();
    res.json({ backend: "ok", aiService: data });
  } catch (err) {
    res.status(502).json({
      backend: "ok",
      aiService: "unreachable",
      error: err.message,
    });
  }
});

export default router;