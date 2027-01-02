import { NextResponse } from "next/server";
import { answer, type ChatTurn } from "@/lib/chatbot/engine";
import { safetyIn } from "@/lib/chatbot/knowledge";
import { askClaude } from "@/lib/chatbot/llm";
import { starters } from "@/lib/chatbot/shared";

type Payload = {
  message?: unknown;
  history?: unknown;
};

const WINDOW = 10 * 60 * 1000;
const LIMIT = 30;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 2000) {
    for (const [key, value] of hits) {
      if (value.every((time) => now - time >= WINDOW)) hits.delete(key);
    }
  }

  return recent.length > LIMIT;
}

function cleanTurns(value: unknown): ChatTurn[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((turn): turn is Record<string, unknown> => typeof turn === "object" && turn !== null)
    .filter((turn) => turn.role === "user" || turn.role === "assistant")
    .filter((turn) => typeof turn.content === "string")
    .slice(-24)
    .map((turn) => ({
      role: turn.role as ChatTurn["role"],
      content: (turn.content as string).slice(0, 600),
    }));
}

/** Only our own pages may use the chat. */
function fromElsewhere(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== request.headers.get("host");
  } catch {
    return true;
  }
}

export async function POST(request: Request) {
  if (fromElsewhere(request)) {
    return NextResponse.json({ ok: false, error: "Not allowed." }, { status: 403, headers: { "Cache-Control": "no-store" } });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429, headers: { "Cache-Control": "no-store" } },
    );
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const message = typeof body.message === "string" ? body.message.trim().slice(0, 600) : "";
  if (!message) {
    return NextResponse.json(
      { ok: false, error: "Please type a message." },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const history = cleanTurns(body.history);
  const builtIn = answer(message, history);
  // Acid and leaks always get the fixed safety answer, straight away, in Hindi or Hinglish if that's how they wrote.
  const safety = safetyIn(message, builtIn.reply);
  // The four buttons shown at the start have ready answers, so they come back at once.
  const ready = !history.length && starters.includes(message);
  const result = safety ? { ...builtIn, reply: safety } : ready ? builtIn : ((await askClaude(message, history)) ?? builtIn);

  return NextResponse.json(
    { ok: true, ...result },
    { headers: { "Cache-Control": "no-store" } },
  );
}
