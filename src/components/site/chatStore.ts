"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { ChatLink, ChatProduct, ChatResult } from "@/lib/chatbot/shared";
import { site } from "@/lib/site";

/**
 * One conversation shared by the desktop buttons, the phone bar and the panel.
 * It lives outside React so it survives page changes, and in sessionStorage so
 * it survives a reload. It goes to /api/chat, which asks Claude for the answer.
 */
export type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
  links?: ChatLink[];
  products?: ChatProduct[];
  chips?: string[];
};

type State = {
  open: boolean;
  /** Came back open after a reload, so don't take the keyboard focus. */
  quiet: boolean;
  waiting: boolean;
  messages: ChatMessage[];
};

const KEY = "vj-chat-3";
const empty: State = { open: false, quiet: false, waiting: false, messages: [] };
let state = empty;
let loaded = false;
let round = 0;
let opener: HTMLElement | null = null;
const listeners = new Set<() => void>();

export const isPhone = () => window.matchMedia("(max-width: 639px)").matches;

function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ open: state.open, messages: state.messages }));
  } catch {
    /* Private mode: the chat still works, it just won't survive a reload. */
  }
  listeners.forEach((listener) => listener());
}

function load() {
  loaded = true;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Partial<State> | null;
    if (!saved || !Array.isArray(saved.messages)) return;
    const messages = saved.messages.filter((item) => item && typeof item.content === "string");
    if (messages.length || saved.open) set({ messages, open: !!saved.open && !isPhone(), quiet: true });
  } catch {
    /* Nothing usable saved. */
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!loaded) load();
  return () => {
    listeners.delete(listener);
  };
}

export const useChat = () => useSyncExternalStore(subscribe, () => state, () => empty);

export function openChat(from?: HTMLElement) {
  opener = from ?? null;
  set({ open: true, quiet: false });
}

export function closeChat(returnFocus = true) {
  set({ open: false });
  const target = opener;
  if (returnFocus && target) requestAnimationFrame(() => target.isConnected && target.focus({ preventScroll: true }));
}

export function restartChat() {
  round += 1;
  set({ messages: [], waiting: false });
}

/** Keeps counting after "Start again", so new answers are always newer than what was there before. */
let lastId = 0;
const nextId = () => (lastId = Math.max(lastId, state.messages.at(-1)?.id ?? 0) + 1);

export async function askChat(text: string) {
  const content = text.trim().slice(0, 600);
  if (!content || state.waiting) return;
  const history = state.messages.slice(-24).map((message) => ({ role: message.role, content: message.content }));
  const mine = round;
  set({ waiting: true, messages: [...state.messages, { id: nextId(), role: "user", content }] });

  const [result] = await Promise.all([
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: content, history }),
    })
      .then((response) => response.json() as Promise<ChatResult & { ok?: boolean }>)
      .catch(() => null),
    // Long enough to see that something is being looked up, no longer.
    new Promise((resolve) => setTimeout(resolve, 550)),
  ]);
  if (mine !== round) return;

  const answer: ChatResult =
    result?.ok && typeof result.reply === "string"
      ? result
      : {
          reply: "I can't answer just now. Send it to our team on WhatsApp instead, your question goes with it.",
          links: [
            { label: "Send this on WhatsApp", href: site.whatsapp },
            { label: "Call us", href: `tel:${site.phonePrimary}` },
          ],
        };
  set({
    waiting: false,
    messages: [...state.messages, { id: nextId(), role: "assistant", content: answer.reply, links: answer.links, products: answer.products, chips: answer.chips }],
  });
}

const smallTalk = /^(hi+|hello|hey|namaste|ok(ay)?|thanks?|thank you|yes|no|haan|choose a battery|whom do i contact\??)[\s.!]*$/i;

/** WhatsApp opens with whatever they have already asked here. */
export function whatsappHref(messages: ChatMessage[]) {
  const asked = [...new Set(messages.filter((message) => message.role === "user" && !smallTalk.test(message.content.trim())).map((message) => message.content.trim()))].slice(-6);
  if (!asked.length) return site.whatsapp;
  const text = `Hi Vijeta Batteries, I was asking this on your website:\n${asked.map((question) => `- ${question.slice(0, 200)}`).join("\n")}`;
  return `${site.whatsapp.split("?")[0]}?text=${encodeURIComponent(text)}`;
}

/** True while an enquiry form is on screen, so nothing floats over its fields. */
export function useFormInView() {
  const pathname = usePathname();
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const forms = document.querySelectorAll("#contact form, #enquiry form");
    if (!forms.length || typeof IntersectionObserver === "undefined") return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
      setInView(visible.size > 0);
    });
    forms.forEach((form) => observer.observe(form));
    return () => {
      observer.disconnect();
      setInView(false);
    };
  }, [pathname]);
  return inView;
}
