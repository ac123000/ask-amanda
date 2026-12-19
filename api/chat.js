// Vercel serverless function: POST /api/chat
// Replaces the Base44 server function. Needs ONE of GEMINI_API_KEY (has a free tier),
// ANTHROPIC_API_KEY or OPENAI_API_KEY in Vercel > Project > Settings > Environment Variables.
import { buildPrompt, FALLBACK_REPLY, LIMIT_REPLY } from "./_prompt.js";

const MESSAGES_PER_HOUR = 30;
const hits = new Map(); // best-effort, per server instance (no database needed)

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MESSAGES_PER_HOUR;
}

function validate(body) {
  if (!body || typeof body !== "object") return null;
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message || message.length > 500) return null;
  const history = Array.isArray(body.history) ? body.history.slice(-24) : [];
  const clean = history
    .filter((h) => h && (h.role === "user" || h.role === "assistant") && typeof h.content === "string")
    .map((h) => ({ role: h.role, content: h.content.slice(0, 1500) }));
  return { message, history: clean };
}

async function askAnthropic(prompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-haiku-4-5",
      max_tokens: 400,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`Anthropic ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.content?.map((c) => c.text || "").join("") || "";
}

async function askOpenAI(prompt) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      max_tokens: 400,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

// Google Gemini through its OpenAI-compatible endpoint. Free tier via aistudio.google.com.
async function askGemini(prompt) {
  const res = await fetch("https://generativelanguage.googleapis.com/v1beta/openai/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.GEMINI_API_KEY}` },
    body: JSON.stringify({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash",
      max_tokens: 400,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

function parseAnswer(text) {
  const match = text.match(/\{[\s\S]*\}/);
  if (match) {
    try {
      const obj = JSON.parse(match[0]);
      if (typeof obj.reply === "string" && obj.reply.trim()) {
        return { reply: obj.reply.trim(), suggestBooking: Boolean(obj.suggest_booking) };
      }
    } catch {
      /* fall through */
    }
  }
  return { reply: text.trim() || FALLBACK_REPLY, suggestBooking: false };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const input = validate(body);
  if (!input) return Response.json({ error: "Bad request" }, { status: 400 });

  const ip = (request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) return Response.json({ reply: LIMIT_REPLY, suggestBooking: true });

  const prompt = buildPrompt(input.history, input.message);
  try {
    let text;
    if (process.env.ANTHROPIC_API_KEY) text = await askAnthropic(prompt);
    else if (process.env.OPENAI_API_KEY) text = await askOpenAI(prompt);
    else if (process.env.GEMINI_API_KEY) text = await askGemini(prompt);
    else {
      console.error("Amanda Bot: no GEMINI_API_KEY, ANTHROPIC_API_KEY or OPENAI_API_KEY set");
      return Response.json({ reply: FALLBACK_REPLY, suggestBooking: false });
    }
    return Response.json(parseAnswer(text));
  } catch (error) {
    console.error("Amanda Bot error:", error.message);
    return Response.json({ reply: FALLBACK_REPLY, suggestBooking: false });
  }
}
