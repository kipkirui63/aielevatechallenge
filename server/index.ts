import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { registerRoutes } from "./routes"; // <- Add this

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const staticDir = path.resolve(__dirname, "../server/public");
const PORT = process.env.PORT || 6090;

const app = express();
app.use(express.json());
app.use(express.static(staticDir));

(async () => {
  await registerRoutes(app); // <-- now all /api/* routes are mounted

  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticDir, "index.html"));
  });

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
// console.log(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
// console.log(process.env.VITE_STRIPE_PUBLIC_KEY);
 
 });
})();

