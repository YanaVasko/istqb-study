/* Ask AI on the website. The Claude API key stays here, in the ANTHROPIC_API_KEY setting of the Vercel project.
   GET says whether AI help is switched on. POST answers one question as lines of JSON: {t: text}, then {done, cut} or {error}. */
import Anthropic from "@anthropic-ai/sdk";
import { tutorRules } from "../src/tutor.mjs";

const MODEL = process.env.AI_MODEL || "claude-haiku-5-5";
const MAX_BODY = 90000, MAX_QUESTION = 2000, MAX_ANSWER_TOKENS = 4000;

/* Limits per visitor and for everyone together. They are kept in memory, so each running copy of this function counts for itself.
   The firewall rule in Vercel and the prepaid credit are the firm limits. */
const DAY = 86400000, PER_VISITOR = 20, PER_DAY = 500;
let day = 0, total = 0, visitors = new Map();
function overLimit(ip) {
  const today = Math.floor(Date.now() / DAY);
  if (today !== day) { day = today; total = 0; visitors = new Map(); }
  const n = visitors.get(ip) || 0;
  if (n >= PER_VISITOR) return "daily_limit";
  if (total >= PER_DAY) return "busy";
  visitors.set(ip, n + 1); total++;
  return null;
}

const json = (status, body) => Response.json(body, {status, headers: {"Cache-Control": "no-store"}});
const isText = (s, max) => typeof s === "string" && s.length > 0 && s.length <= max;

function readBody(raw) {
  if (raw.length > MAX_BODY) return null;
  let b; try { b = JSON.parse(raw); } catch { return null; }
  if (!b || !isText(b.course, 100) || typeof b.notes !== "string" || !Array.isArray(b.messages)) return null;
  const messages = b.messages.map(m => ({role: m?.role, content: m?.content}));
  const ok = messages.length > 0 && messages.length <= 9
    && messages.every((m, i) => m.role === (i % 2 ? "assistant" : "user") && isText(m.content, m.role === "user" ? MAX_QUESTION : 12000))
    && messages[messages.length - 1].role === "user";
  return ok ? {course: b.course, notes: b.notes, messages} : null;
}

export function GET() {
  return json(200, {ready: !!process.env.ANTHROPIC_API_KEY});
}

export async function POST(request) {
  if (!process.env.ANTHROPIC_API_KEY) return json(503, {error: "not_ready"});
  // Only the app's own pages may ask
  let from = null; try { from = new URL(request.headers.get("origin")).host; } catch { /* no origin */ }
  if (!from || from !== request.headers.get("host")) return json(403, {error: "not_allowed"});
  const body = readBody(await request.text());
  if (!body) return json(400, {error: "bad_request"});
  const limit = overLimit(request.headers.get("x-real-ip") || "unknown");
  if (limit) return json(429, {error: limit});

  const [first, ...rest] = body.messages;
  const params = {
    model: MODEL,
    max_tokens: MAX_ANSWER_TOKENS,
    output_config: {effort: "low"},
    system: tutorRules(body.course),
    messages: [{role: "user", content: `<study_notes>\n${body.notes}\n</study_notes>\n\nLearner's question:\n${first.content}`}, ...rest],
  };
  // Another model answers when this one declines a harmless question. Haiku has no such option.
  if (!MODEL.includes("haiku")) Object.assign(params, {betas: ["server-side-fallback-2026-07-01"], fallbacks: "default"});

  const stop = new AbortController();
  request.signal?.addEventListener("abort", () => stop.abort());
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(out) {
      const send = x => out.enqueue(enc.encode(JSON.stringify(x) + "\n"));
      try {
        const answer = new Anthropic({maxRetries: 1}).beta.messages.stream(params, {signal: stop.signal});
        for await (const e of answer) if (e.type === "content_block_delta" && e.delta.type === "text_delta") send({t: e.delta.text});
        const {stop_reason} = await answer.finalMessage();
        send(stop_reason === "refusal" ? {error: "declined"} : {done: true, cut: stop_reason === "max_tokens"});
      } catch (e) {
        if (!stop.signal.aborted) {
          console.error("Ask AI failed:", e?.status || "", e?.name, e?.message);
          try { send({error: e?.status === 429 || e?.status === 529 ? "busy" : "failed"}); } catch { /* the visitor left */ }
        }
      }
      try { out.close(); } catch { /* already closed */ }
    },
    cancel() { stop.abort(); },
  });
  return new Response(stream, {headers: {"Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store"}});
}
