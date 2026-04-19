import "dotenv/config";
import cors from "cors";
import express from "express";
import { createServer } from "http";
import { WebSocketServer } from "ws";
import path from "path";
import { fileURLToPath } from "url";
import { initializeDatabase, getDatabaseStatus } from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { liveDataService } from "./services/liveDataService.js";

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server, path: "/ws" });
const PORT = Number(process.env.PORT || 4000);
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

await initializeDatabase();

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api", publicRoutes);
app.use("/api/admin", adminRoutes);

app.get("/api/database-status", (_req, res) => {
  res.json(getDatabaseStatus());
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, "../../frontend/dist");

app.use(express.static(distPath));

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.join(distPath, "index.html"));
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Unexpected server error." });
});

wss.on("connection", async (socket) => {
  socket.send(JSON.stringify(await liveDataService.getSocketPayload()));
});

setInterval(async () => {
  const payload = JSON.stringify(await liveDataService.getSocketPayload());
  for (const client of wss.clients) {
    if (client.readyState === 1) {
      client.send(payload);
    }
  }
}, 8000);

server.listen(PORT, () => {
  console.log(`Smart Event backend listening on http://localhost:${PORT}`);
});
