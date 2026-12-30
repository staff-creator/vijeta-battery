"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { askChat, closeChat, isPhone, restartChat, useChat, whatsappHref, type ChatMessage } from "@/components/site/chatStore";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { greeting, otherQuestions, uses, type ChatLink, type ChatProduct } from "@/lib/chatbot/shared";
import { site } from "@/lib/site";
import styles from "./chat.module.css";

const bubble = "w-fit max-w-[88%] whitespace-pre-wrap break-words px-4 py-3 text-[1.0625rem] leading-[1.45]";
const headerButton = "grid h-11 w-11 shrink-0 place-items-center rounded-[8px]";
const quick = "min-h-11 rounded-[8px] border-2 border-royal bg-paper px-3.5 py-2 text-left text-[1rem] font-semibold leading-tight text-royal hover:bg-royal hover:text-white active:bg-royal active:text-white";

/** On phones the page is behind the panel, so step out of the way when a link opens it. */
const leaveOnPhone = () => {
  if (isPhone()) closeChat(false);
};

function Product({ product, only }: { product: ChatProduct; only: boolean }) {
  return (
    <Link href={product.href} onClick={leaveOnPhone} className="group flex items-stretch overflow-hidden rounded-[12px] border border-line bg-paper hover:border-royal">
      <span className={`relative shrink-0 bg-tile ${only ? "w-36 min-h-36" : "w-24 min-h-24"}`}>
        <Image src={product.photo} alt="" fill sizes="144px" className={product.cutout ? "object-contain p-2" : "object-cover"} />
      </span>
      <span className="flex flex-col justify-center gap-0.5 px-4 py-3">
        <span className="font-display text-[1.25rem] font-bold leading-tight">{product.name}</span>
        <span className="text-[1rem] leading-snug text-ink/75">{product.line}</span>
        <span className="mt-1 text-[1rem] font-semibold text-royal underline underline-offset-4">See details</span>
      </span>
    </Link>
  );
}

function Action({ link, messages }: { link: ChatLink; messages: ChatMessage[] }) {
  if (link.href === site.whatsapp) {
    return (
      <a href={whatsappHref(messages)} target="_blank" rel="noopener noreferrer" className={`${styles.wa} flex min-h-12 w-full items-center justify-center gap-2 rounded-[8px] px-4 text-[1.0625rem] font-semibold`}>
        <WhatsAppIcon className="h-7 w-7" />
        {link.label}
      </a>
    );
  }
  const plain = "inline-flex min-h-11 items-center text-[1.0625rem] font-semibold text-royal underline underline-offset-4";
  return link.href.startsWith("/") ? (
    <Link href={link.href} onClick={leaveOnPhone} className={plain}>
      {link.label}
    </Link>
  ) : (
    <a href={link.href} className={plain}>
      {link.label}
    </a>
  );
}

function Uses({ onPick }: { onPick: (text: string) => void }) {
  return (
    <ul className="grid grid-cols-3 gap-2">
      {uses.map((use) => (
        <li key={use.label}>
          <button type="button" onClick={() => onPick(use.label)} className="flex h-full w-full flex-col overflow-hidden rounded-[12px] bg-tile text-center hover:bg-royal hover:text-white active:bg-royal active:text-white">
            <span className="relative m-2 mb-0 block h-16 sm:h-[4.5rem]">
              <Image src={use.photo} alt="" fill sizes="130px" className="object-contain" />
            </span>
            <span className="flex min-h-12 flex-1 items-center justify-center px-1.5 pb-1.5 text-[1rem] font-semibold leading-tight">{use.label}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function ChatPanel() {
  const { messages, waiting, quiet } = useChat();
  const [draft, setDraft] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const placed = useRef(false);
  const last = messages.at(-1);

  // Desktop: start typing straight away. Phones: keep the keyboard down so the choices stay visible.
  useEffect(() => {
    if (quiet) return;
    (isPhone() ? panel : input).current?.focus({ preventScroll: true });
  }, [quiet]);

  // Phones: fill exactly the space the keyboard leaves, and hold the page still behind.
  useEffect(() => {
    const element = panel.current;
    const viewport = window.visualViewport;
    const query = window.matchMedia("(max-width: 639px)");
    const root = document.documentElement;
    if (!element) return;
    const fit = () => {
      const phone = query.matches;
      root.style.overflow = phone ? "hidden" : "";
      element.style.height = phone && viewport ? `${viewport.height}px` : "";
      element.style.top = phone && viewport ? `${viewport.offsetTop}px` : "";
      if (phone && document.activeElement === input.current) thread.current?.scrollTo({ top: thread.current.scrollHeight });
    };
    fit();
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    query.addEventListener("change", fit);
    return () => {
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      query.removeEventListener("change", fit);
      root.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const element = panel.current;
      if (!element) return;
      const inside = element.contains(document.activeElement);
      if (event.key === "Escape" && (inside || document.activeElement === document.body)) {
        event.preventDefault();
        closeChat();
      }
      if (event.key !== "Tab" || !isPhone()) return;
      const stops = [...element.querySelectorAll<HTMLElement>("a[href], button:not(:disabled), textarea")];
      const edge = event.shiftKey ? stops[0] : stops.at(-1);
      if (!inside || document.activeElement === edge || document.activeElement === element) {
        event.preventDefault();
        (event.shiftKey ? stops.at(-1) : stops[0])?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Follow the conversation, but never scroll the question they just asked out of sight.
  useLayoutEffect(() => {
    const box = thread.current;
    if (!box || !messages.length) return;
    const asked = box.querySelectorAll<HTMLElement>("[data-mine]");
    const question = asked[asked.length - 1];
    const bottom = box.scrollHeight - box.clientHeight;
    const top = question ? Math.min(bottom, question.offsetTop - 16) : bottom;
    const smooth = placed.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
    placed.current = true;
  }, [messages.length, waiting]);

  function ask(text: string) {
    if (!text.trim() || waiting) return;
    void askChat(text);
    setDraft("");
    if (input.current) input.current.style.height = "";
    // The tapped choice disappears, so give focus somewhere sensible to go.
    if (!isPhone()) input.current?.focus();
    else if (document.activeElement !== input.current) panel.current?.focus({ preventScroll: true });
  }

  const choices = last?.role === "assistant" && !waiting ? last.chips : undefined;

  return (
    <div ref={panel} role="dialog" aria-label="Ask Vijeta" tabIndex={-1} className={styles.panel}>
      <header className="flex shrink-0 items-center gap-2 bg-royal py-3 pl-4 pr-3 text-white">
        <div className="min-w-0 flex-1">
          <h2 className="text-[1.5rem] leading-none text-white">Ask Vijeta</h2>
          <p className="mt-1 text-[0.9375rem] leading-tight text-white/90">Instant, automatic answers</p>
        </div>
        <a href={whatsappHref(messages)} target="_blank" rel="noopener noreferrer" aria-label="Carry on with our team on WhatsApp" className={`${headerButton} ${styles.wa}`}>
          <WhatsAppIcon className="h-7 w-7" />
        </a>
        <a href={`tel:${site.phonePrimary}`} aria-label={`Call ${site.phonePrimaryLabel}`} className={`${headerButton} bg-paper text-royal`}>
          <PhoneIcon className="h-6 w-6" />
        </a>
        <button type="button" onClick={() => closeChat()} aria-label="Close chat" className={`${headerButton} hover:bg-royal-deep`}>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-6 w-6">
            <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div ref={thread} data-lenis-prevent className={`${styles.thread} relative min-h-0 flex-1 overflow-y-auto px-4 py-4`}>
        <div role="log" aria-live="polite" className="flex flex-col gap-2">
          <p className={`${bubble} rounded-[12px] rounded-bl-[3px] bg-mist`}>{greeting}</p>
          {messages.map((message) =>
            message.role === "user" ? (
              <p key={message.id} data-mine className={`${bubble} ${styles.mine} mt-3 self-end rounded-[12px] rounded-br-[3px] bg-royal text-white`}>
                {message.content}
              </p>
            ) : (
              <div key={message.id} className={`${styles.theirs} mt-1 flex flex-col gap-2`}>
                <p className={`${bubble} rounded-[12px] rounded-bl-[3px] bg-mist`}>{message.content}</p>
                {message.products?.map((product) => (
                  <Product key={product.href} product={product} only={message.products?.length === 1} />
                ))}
                {/* Only the newest answer keeps its big WhatsApp button; older ones would just repeat it. */}
                {message.links && (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                    {message.links.filter((link) => message === last || link.href !== site.whatsapp).map((link) => (
                      <Action key={link.label} link={link} messages={messages} />
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
          {waiting && (
            <div className="mt-1 flex w-fit items-center rounded-[12px] rounded-bl-[3px] bg-mist py-3.5 pl-4 pr-6">
              <span className={styles.battery} aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <span className="sr-only">Looking that up</span>
            </div>
          )}
        </div>

        {!messages.length ? (
          <div className="mt-3">
            <Uses onPick={ask} />
            <p className="mb-2 mt-5 text-[1.0625rem]">Or something else?</p>
            <div className="flex flex-wrap gap-2">
              {otherQuestions.map((question) => (
                <button key={question} type="button" onClick={() => ask(question)} className={quick}>
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : choices?.[0] === uses[0].label ? (
          <div className="mt-3">
            <Uses onPick={ask} />
          </div>
        ) : choices?.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {choices.map((choice) => (
              <button key={choice} type="button" onClick={() => ask(choice)} className={quick}>
                {choice}
              </button>
            ))}
          </div>
        ) : null}
        {messages.length > 1 && !waiting && (
          <button type="button" onClick={restartChat} className="mt-3 min-h-11 text-[1rem] text-ink/75 underline underline-offset-4 hover:text-royal">
            Start again
          </button>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
        }}
        className="flex shrink-0 items-end gap-2 border-t border-line bg-paper px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <textarea
          ref={input}
          rows={1}
          value={draft}
          maxLength={600}
          enterKeyHint="send"
          aria-label="Your question"
          placeholder="Type your question"
          onChange={(event) => {
            setDraft(event.target.value);
            event.target.style.height = "auto";
            event.target.style.height = `${Math.min(event.target.scrollHeight + 4, 128)}px`;
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              ask(draft);
            }
          }}
          className="min-h-12 flex-1 resize-none rounded-[8px] border-2 border-ink/25 bg-paper px-3.5 py-2.5 text-[1.0625rem] leading-snug outline-none placeholder:text-ink/65 focus:border-royal"
        />
        <button type="submit" disabled={!draft.trim() || waiting} className="min-h-12 shrink-0 rounded-[8px] bg-royal px-5 text-[1.0625rem] font-semibold text-white hover:bg-royal-deep disabled:bg-mist disabled:text-ink/60">
          Send
        </button>
      </form>
    </div>
  );
}
