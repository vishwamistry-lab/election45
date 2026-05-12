import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Basic API for simulated real-time election feed
  app.get("/api/v1/pulse", (req, res) => {
    res.json({
      status: "active",
      timestamp: new Date().toISOString(),
      activeUsers: Math.floor(Math.random() * 1000) + 500,
      globalTrend: "shift_to_center",
      majorIssue: "Urban Unemployment"
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PulseX Intelligence Server running on http://localhost:${PORT}`);
  });
}

startServer();
