// ================================================================
// TEAM: Back-end and Safety      BRANCH: backend
// ================================================================
// The server: serves the app (public/), the content files (content/), and answers
// the app's questions (/api/...).
//
// Works now: the app, the content files, and two routes that are placeholders.
//
// HERE YOU WILL WRITE:
// 1. /api/factcheck: done in factcheck.js. Add limits (limits.js) so a public link
//    can't run up the AI bill.
// 2. /api/moderate: done in moderation.js, using the Content team's rules.
// 3. Any new route: write its shape in docs/api.md FIRST, so Front-end knows it.
// 4. Never log what young people write. Only log errors.
// Keys: only from environment variables (.env on a laptop, hosting settings online).
// ================================================================

import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { factCheck } from "./factcheck.js";
import { moderate } from "./moderation.js";
import { allow } from "./limits.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
try { process.loadEnvFile(path.join(root, ".env")); } catch { /* no .env: fine */ }
const PORT = Number(process.env.PORT) || 3000;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".md": "text/markdown; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".wav": "audio/wav", ".mp3": "audio/mpeg" };

async function readBody(req, max = 100_000) {
  const chunks = []; let size = 0;
  for await (const c of req) { size += c.length; if (size > max) throw new Error("too big"); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

function send(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(obj));
}

http.createServer(async (req, res) => {
  try {
    if (req.method === "POST" && req.url === "/api/factcheck") {
      const limit = allow(req);
      if (limit) return send(res, 200, { summary: limit, accurate: [], misleading: [], uncertain: [], sources: [], careNote: "", mode: "fixed" });
      return send(res, 200, await factCheck(await readBody(req)));
    }
    if (req.method === "POST" && req.url === "/api/moderate") {
      return send(res, 200, await moderate((await readBody(req)).text || ""));
    }
    if (req.method !== "GET") return send(res, 405, { error: "Not allowed" });

    // Files: /content/... from content/, everything else from public/.
    const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const isContent = urlPath.startsWith("/content/");
    const base = path.join(root, isContent ? "content" : "public");
    const rel = isContent ? urlPath.slice("/content".length) : urlPath === "/" ? "/index.html" : urlPath;
    const file = path.normalize(path.join(base, rel));
    if (!file.startsWith(base + path.sep)) return send(res, 403, { error: "Forbidden" }); // nothing outside public/ and content/
    const body = await fs.readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch (err) {
    if (err.code === "ENOENT") return send(res, 404, { error: "Not found" });
    console.error(err.message);
    send(res, 500, { error: "Something went wrong" });
  }
}).listen(PORT, () => console.log(`App running at http://localhost:${PORT}`));
