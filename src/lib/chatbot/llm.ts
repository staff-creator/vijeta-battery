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
import type { ChatTurn } from "@/lib/chatbot/engine";
import { knowledgeText, products, type ProductId } from "@/lib/chatbot/knowledge";
import { uses, type ChatLink, type ChatResult } from "@/lib/chatbot/shared";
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
const productIds = Object.keys(products) as ProductId[];

const list = (title: string, lines: string[]) => [title, ...lines.map((line) => `- ${line}`), ""];

// The same text on every request, so the API caches it.
const SYSTEM = [
  ...voice,
  "",
  ...list("WHAT TO AIM FOR", goals),
  ...list("RULES", limits),
  ...list("WHAT TO FILL IN", [
    "reply: the message the visitor reads. Don't write links in it, the buttons do that.",
    `products: cards to show, only when your reply is about exactly that product, at most 2. Batteries from the printed range list have no card, so leave it empty for those. ${productIds.map((id) => `${id} = ${products[id].name}, ${products[id].line}`).join("; ")}.`,
    "buttons: at most 2. Use whatsapp whenever your reply sends them to our team. Leave it empty while you are still asking a question.",
    "quick_replies: up to 4 short answers the visitor could tap next, written as the visitor would say them. Each is either an answer to the question you just asked or a question you can answer. Never about WhatsApp, calling, sending a photo or talking to the team, which the buttons do. Leave it empty if there is no obvious set.",
    "ask_use: true only when you don't yet know what the battery is for and your reply asks that. It shows picture choices: car, tractor, auto rickshaw, truck, home backup, industry.",
  ]),
  "WHAT YOU KNOW (the names in brackets are only for you)",
  knowledgeText,
  ...extraFacts.map((fact) => `- ${fact}`),
].join("\n");

const SCHEMA = {
  type: "object",
  properties: {
    reply: { type: "string" },
    products: { type: "array", items: { type: "string", enum: productIds } },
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
const PRICE = /(?:₹|\brs\.?|\binr\b)\s*\d|\d[\d,]*\s*(?:rupees|rs\b|\/-)/i;

function toResult(text: string): ChatResult | null {
  const data = JSON.parse(text) as Record<string, unknown>;
  const reply = typeof data.reply === "string" ? data.reply.replace(/\*\*/g, "").replace(/\s*—\s*/g, ", ").trim() : "";
  if (!reply || reply.length > 900 || PRICE.test(reply)) return null;

  const cards = [...new Set(strings(data.products))].filter((id): id is ProductId => id in products).slice(0, 2);
  const links = [...new Set(strings(data.buttons))].filter((id): id is ButtonId => id in buttons).slice(0, 2);
  const chips = data.ask_use === true ? uses.map((use) => use.label) : strings(data.quick_replies).map((chip) => chip.trim()).filter((chip) => chip && chip.length <= 40).slice(0, 4);

  return {
    reply,
    ...(links.length && { links: links.map((id) => buttons[id]) }),
    ...(cards.length && { products: cards.map((id) => products[id]) }),
    ...(chips.length && { chips }),
  };
}

export async function askClaude(message: string, history: ChatTurn[]): Promise<ChatResult | null> {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  client ??= new Anthropic({ timeout: 10_000, maxRetries: 1 });

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 2000,
      output_config: { effort: "low", format: { type: "json_schema", schema: SCHEMA } },
      system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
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
