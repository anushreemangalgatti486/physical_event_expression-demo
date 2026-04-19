import { Router } from "express";
import jwt from "jsonwebtoken";
import { liveDataService } from "../services/liveDataService.js";

const router = Router();
const jwtSecret = process.env.JWT_SECRET || "dev-secret-change-me";

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = await liveDataService.authenticate(email, password);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    jwtSecret,
    { expiresIn: "8h" }
  );

  return res.json({ token, user });
});

export default router;
