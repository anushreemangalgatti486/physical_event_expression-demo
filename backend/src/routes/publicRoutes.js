import { Router } from "express";
import { liveDataService } from "../services/liveDataService.js";
import { authenticateToken } from "../middleware/auth.js";

const router = Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "smart-event-backend", timestamp: new Date().toISOString() });
});

router.get("/live", async (_req, res) => {
  const data = await liveDataService.getPublicLiveData();
  res.json(data);
});

router.get("/attendee/dashboard", authenticateToken, async (req, res) => {
  const data = await liveDataService.getAttendeeDashboard(req.user);
  res.json(data);
});

router.post("/feedback", authenticateToken, async (req, res) => {
  const { rating, comments, zone } = req.body ?? {};
  if (!rating || !comments) {
    return res.status(400).json({ message: "Rating and comments are required." });
  }

  const feedback = await liveDataService.addFeedback({ rating, comments, zone });
  res.status(201).json({ message: "Feedback submitted successfully.", feedback });
});

export default router;

