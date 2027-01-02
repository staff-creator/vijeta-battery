/**
 * Claude, behind the chat window.
 *
 * It needs ANTHROPIC_API_KEY on the server (CHAT_MODEL is optional). Without a
 * key, or whenever Claude is slow, fails or breaks a rule, this returns null and
 * /api/chat uses the rule-based answer from ./engine, so the chat always works.
 *
 * Claude writes the words and picks cards and buttons from fixed lists, so it
 * can never link to a page or show a product that doesn't exist.
 */
import Anthropic from "@anthropic-ai/sdk";
import { extraFacts, goals, limits, voice } from "@/lib/chatbot/brief";
import { rangeCards } from "@/lib/chatbot/brochure";
import type { ChatTurn } from "@/lib/chatbot/engine";
import { cellCards, knowledgeText, languageOf, products } from "@/lib/chatbot/knowledge";
import { uses, type ChatLink, type ChatProduct, type ChatResult } from "@/lib/chatbot/shared";
import { site } from "@/lib/site";

const MODEL = process.env.CHAT_MODEL || "claude-haiku-5-5";

const buttons = {
  whatsapp: { label: "Send this on WhatsApp", href: site.whatsapp },
  call: { label: "Call us", href: `tel:${site.phonePrimary}` },
  email: { label: "Send an email", href: `mailto:${site.email}` },
  all_products: { label: "All products", href: "/products" },
  chargers: { label: "See our chargers", href: "/chargers" },
  warranty: { label: "Warranty help", href: "/warranty" },
  dealer_enquiry: { label: "Dealer enquiry form", href: "/dealership#enquiry" },
  our_work: { label: "See our work", href: "/our-work" },
  about: { label: "About us", href: "/about" },
} satisfies Record<string, ChatLink>;

type ButtonId = keyof typeof buttons;
const buttonIds = Object.keys(buttons) as ButtonId[];
const cards: Record<string, ChatProduct> = { ...products, ...cellCards, ...rangeCards };
const cardIds = Object.keys(cards);
const named = (id: string, reply: string) => (id === "charger" ? /30 V, 10 A/.test(reply) : new RegExp(`\\b${cards[id].name}\\b(?!-)`, "i").test(reply));

const list = (title: string, lines: string[]) => [title, ...lines.map((line) => `- ${line}`), ""];

// The same text on every request, so the API caches it.
const SYSTEM = [
  ...voice,
  "",
  ...list("WHAT TO AIM FOR", goals),
  ...list("RULES", limits),
  ...list("WHAT TO FILL IN", [
    "reply: the message the visitor reads. Don't write links in it, the buttons do that.",
    "products: detail cards shown under your reply, at most 2. Each lists the capacity, size, backup, weight or warranty by itself. Bring one up on your own, without being asked, every time you name or recommend a product or a printed range model, and bring up both when comparing two or when two could suit. For home backup (a battery for home or an inverter, or a load in watts), answer first: bring up 150ah and 225ah together, say which suits and why, and only then ask one question. At about 300 W the backup is about 3 and 5 hours; for any other load give no hours, and above 600 W say the team should match the battery and inverter. Never say one home battery is cheaper or costs less. Never for a product you are not talking about, or for a general question about warranty, dealers or the company. Because the card carries the numbers, use the reply to say why it suits them, not to repeat the card. When two are shown, end with a clear pick, such as \"For 5 hours at 300 W, go with the 225 Ah tall.\", and ask a question only if the answer would change that pick.",
    `Card ids: ${Object.entries({ ...products, ...cellCards }).map(([id, card]) => `${id} = ${card.name}, ${card.line}`).join("; ")}. Printed range models use their own code: ${Object.keys(rangeCards).join(", ")}.`,
    "buttons: at most 2. Use whatsapp whenever your reply sends them to our team. Leave it empty while you are still asking a question.",
    "quick_replies: at most 2 short answers the visitor could tap next, written as the visitor would say them. Each is either an answer to the question you just asked or a question you can answer. Never about prices, stock, WhatsApp, calling, sending a photo or talking to the team, which the buttons do. Leave it empty if there is no obvious set.",
    "ask_use: true only when they want a battery, you don't yet know what for, and your reply asks that. Never for a hello or for warranty, dealer or company questions. It shows choices: car, tractor, auto rickshaw, truck, home backup, industry.",
  ]),
  "WHAT YOU KNOW (the names in brackets are only for you)",
  knowledgeText,
  ...extraFacts.map((fact) => `- ${fact}`),
].join("\n");

const SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    products: { type: "array", items: { type: "string", enum: cardIds } },
    buttons: { type: "array", items: { type: "string", enum: buttonIds } },
    quick_replies: { type: "array", items: { type: "string" } },
    ask_use: { type: "boolean" },
  },
  required: ["reply", "products", "buttons", "quick_replies", "ask_use"],
  additionalProperties: false,
};

let client: Anthropic | undefined;

/** The newest turns, starting with the visitor. */
function conversation(message: string, history: ChatTurn[]): Anthropic.MessageParam[] {
  const recent = history.slice(-12);
  while (recent.length && recent[0].role !== "user") recent.shift();
  return [...recent.map(({ role, content }) => ({ role, content })), { role: "user" as const, content: message }];
}

const strings = (value: unknown) => (Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []);

/** An amount of money means it made up a price: we publish none. */
const PRICE = /(?:₹|\brs\.?|\binr\b)\s*\d|\d[\d,]*\s*(?:rupees?|rupaye|rupay|rupaiye|rs\b|\/-|रुपय|रुपए|रु\b|रु\.|হাজার টাকা|টাকা|ரூபாய்|રૂપિયા)/i;

function toResult(text: string): ChatResult | null {
  const data = JSON.parse(text) as Record<string, unknown>;
  const reply = typeof data.reply === "string" ? data.reply.replace(/\*\*/g, "").replace(/\s*—\s*/g, ", ").trim() : "";
  if (!reply || reply.length > 900 || PRICE.test(reply)) return null;

  const picked = [...new Set(strings(data.products))].filter((id) => Object.hasOwn(cards, id));
  // A model named in the reply always brings its card, even if Claude forgot to ask for it.
  const shown = (picked.length || /\bGold\b/.test(reply) ? picked : cardIds.filter((id) => named(id, reply))).slice(0, 2);
  const links = [...new Set(strings(data.buttons))].filter((id): id is ButtonId => id in buttons).slice(0, 2);
  const chips = data.ask_use === true ? uses : strings(data.quick_replies).map((chip) => chip.trim()).filter((chip) => chip && chip.length <= 40).slice(0, 2);

  return {
    reply,
    ...(links.length && { links: links.map((id) => buttons[id]) }),
    ...(shown.length && { products: shown.map((id) => cards[id]) }),
    ...(chips.length && { chips }),
  };
}

export async function askClaude(message: string, history: ChatTurn[]): Promise<ChatResult | null> {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  const language = languageOf(message);
  client ??= new Anthropic({ timeout: 10_000, maxRetries: 1 });

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 2000,
      output_config: { effort: "medium", format: { type: "json_schema", schema: SCHEMA } },
      system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }, ...(language ? [{ type: "text" as const, text: language }] : [])],
      messages: conversation(message, history),
    });
    if (response.stop_reason !== "end_turn") {
      console.error(`chat: stopped early (${response.stop_reason})`);
      return null;
    }
    const text = response.content.map((block) => (block.type === "text" ? block.text : "")).join("");
    const result = toResult(text);
    if (!result) console.error("chat: reply broke a rule, used the built-in answer");
    return result;
  } catch (error) {
    // Never log what the visitor wrote.
    if (error instanceof Anthropic.AuthenticationError) console.error("chat: API key rejected");
    else if (error instanceof Anthropic.RateLimitError) console.error("chat: rate limited by the API");
    else if (error instanceof Anthropic.APIConnectionError) console.error("chat: could not reach the API in time");
    else if (error instanceof Anthropic.APIError) console.error(`chat: API error ${error.status}`);
    else console.error("chat: unreadable reply");
    return null;
  }
}
