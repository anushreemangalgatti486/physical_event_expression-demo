import { Router } from "express";
import { authenticateToken, authorizeRole } from "../middleware/auth.js";
import { liveDataService } from "../services/liveDataService.js";

const router = Router();

router.use(authenticateToken, authorizeRole("admin"));

router.get("/dashboard", async (_req, res) => {
  const data = await liveDataService.getAdminDashboard();
  res.json(data);
});

router.post("/alerts", async (req, res) => {
  const { title, message, priority } = req.body ?? {};
  if (!title || !message) {
    return res.status(400).json({ message: "Title and message are required." });
  }

  const alert = await liveDataService.addAdminAlert({ title, message, priority });
  res.status(201).json({ message: "Alert created successfully.", alert });
});

export default router;

