// api.js: the only place the app talks to the AI. Ready to use.
// The key is read from OPENAI_API_KEY (hosting settings, or a local .env file). Never put it in code.
//
//   import { askAI, transcribe } from "./api.js";
//   const r = await askAI({ instructions: "...", text: "the post", imageDataUrl, json: true });
//   if (r.ok) use r.text; else show a fixed reply (r.error says why).

try { process.loadEnvFile(); } catch {}

const BASE = "https://api.openai.com/v1";
const MODEL = process.env.FACTCHECK_MODEL || "gpt-5-mini";

async function call(path, init) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return { ok: false, error: "no-key" };
  try {
    const r = await fetch(BASE + path, {
      ...init,
      headers: { Authorization: `Bearer ${key}`, ...(init.headers || {}) },
      signal: AbortSignal.timeout(30000),
    });
    const data = await r.json();
    if (!r.ok) return { ok: false, error: data.error?.message || `status ${r.status}` };
    return { ok: true, data };
  } catch (e) {
    return { ok: false, error: e.name === "TimeoutError" ? "timeout" : "network" };
  }
}

// Text (and optionally one screenshot) in, text out.
// json: true asks for a JSON answer; the instructions must then mention JSON.
export async function askAI({ instructions = "", text = "", imageDataUrl, json = false }) {
  const content = [{ type: "input_text", text }];
  if (imageDataUrl) content.push({ type: "input_image", image_url: imageDataUrl });
  const body = { model: MODEL, instructions, input: [{ role: "user", content }], store: false };
  if (json) body.text = { format: { type: "json_object" } };

  const r = await call("/responses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) return r;
  const out = (r.data.output || [])
    .flatMap((o) => o.content || [])
    .filter((c) => c.type === "output_text")
    .map((c) => c.text)
    .join("");
  return out ? { ok: true, text: out } : { ok: false, error: "empty" };
}

// Voice note in (base64 audio), words out.
export async function transcribe(base64Audio, mimeType = "audio/ogg") {
  const form = new FormData();
  form.append("model", "gpt-4o-mini-transcribe");
  form.append("file", new Blob([Buffer.from(base64Audio, "base64")], { type: mimeType }), "voice." + (mimeType.split("/")[1] || "ogg"));
  const r = await call("/audio/transcriptions", { method: "POST", body: form });
  return r.ok ? { ok: true, text: r.data.text || "" } : r;
}
