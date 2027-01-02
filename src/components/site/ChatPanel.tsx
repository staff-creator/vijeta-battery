"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { askChat, closeChat, isPhone, restartChat, useChat, whatsappHref, type ChatMessage } from "@/components/site/chatStore";
import { ChatMark } from "@/components/site/ChatMark";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { starters, welcome, type ChatLink, type ChatProduct } from "@/lib/chatbot/shared";
import { site } from "@/lib/site";
import styles from "./chat.module.css";

/*
 * One left edge and one right edge for everything in the chat: answers, cards
 * and buttons. Only the visitor's own messages sit to the right.
 */
const bubble = "w-fit whitespace-pre-wrap break-words px-4 py-3 text-[1.0625rem] leading-[1.45]";
const answer = `${bubble} max-w-full rounded-[12px] bg-mist`;
const box = "flex min-h-12 items-center justify-center rounded-[10px] px-3 py-2 text-center text-[1rem] font-semibold leading-tight";
const outlined = `${box} border-2 border-line bg-paper text-royal hover:border-royal active:bg-mist`;
const headerButton = "grid h-11 w-11 shrink-0 place-items-center rounded-[10px] hover:bg-fill-deep";

/** Equal boxes, two to a row. Long ones get a row each, and a lone one fills the row. */
const rowOf = (labels: string[]) => `grid gap-x-3 gap-y-2 ${labels.length > 1 && labels.every((label) => label.length <= 24) ? "grid-cols-2" : "grid-cols-1"}`;

function Choices({ options, onPick }: { options: string[]; onPick: (text: string) => void }) {
  return (
    <div className={`mt-3 ${rowOf(options)}`}>
      {options.map((option) => (
        <button key={option} type="button" onClick={() => onPick(option)} className={outlined}>
          {option}
        </button>
      ))}
    </div>
  );
}

/** On phones the page is behind the panel, so step out of the way when a link opens it. */
const leaveOnPhone = () => {
  if (isPhone()) closeChat(false);
};

function Photo({ product, className }: { product: ChatProduct; className: string }) {
  return product.photo ? (
    <span className={`relative block shrink-0 bg-tile ${className}`}>
      <Image src={product.photo} alt="" fill sizes="144px" className={product.cutout ? "object-contain p-2" : "object-cover"} />
    </span>
  ) : null;
}

function FullDetails({ product, label = "Photos and full details" }: { product: ChatProduct; label?: string }) {
  return product.href ? (
    <Link href={product.href} onClick={leaveOnPhone} className="inline-flex min-h-11 items-center text-[1rem] font-semibold text-royal underline underline-offset-4">
      {label}
    </Link>
  ) : null;
}

/** One product: everything you'd ask about it, there in the chat. */
function Product({ product }: { product: ChatProduct }) {
  return (
    <div className="overflow-hidden rounded-[10px] border-2 border-line bg-paper">
      <div className="flex items-stretch">
        <Photo product={product} className="min-h-28 w-28" />
        <div className="flex flex-col justify-center px-4 py-3">
          <p className="font-display text-[1.5rem] font-bold leading-tight">{product.name}</p>
          <p className="text-[1rem] leading-snug text-ink/75">{product.line}</p>
        </div>
      </div>
      {product.specs?.length ? (
        <dl className="border-t border-line px-4 text-[1rem] leading-snug">
          {product.specs.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 border-b border-line py-2 last:border-b-0">
              <dt className="shrink-0 text-ink/75">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {(product.note || product.href) && (
        <div className="border-t border-line bg-mist px-4 py-1">
          {product.note && <p className="py-1.5 text-[0.9375rem] leading-snug text-ink/80">{product.note}</p>}
          <FullDetails product={product} />
        </div>
      )}
    </div>
  );
}

/** Two products: a card each, with a gap between. Their rows line up, so the difference is easy to see. */
function Compare({ pair }: { pair: ChatProduct[] }) {
  const labels = [...new Set(pair.flatMap((product) => product.specs?.map(([label]) => label) ?? []))];
  const value = (product: ChatProduct, label: string) => product.specs?.find((row) => row[0] === label)?.[1] ?? "Ask us";
  const note = pair.find((product) => product.note)?.note;
  const photos = pair.some((product) => product.photo);
  const pages = pair.some((product) => product.href);
  const rows = 1 + Number(photos) + labels.length + Number(pages);
  return (
    <div>
      <div className="grid grid-cols-2 gap-x-3">
        {pair.map((product) => (
          <div key={product.name} style={{ gridRow: `span ${rows}` }} className="grid min-w-0 grid-rows-subgrid overflow-hidden rounded-[10px] border-2 border-line bg-paper text-[1rem] leading-snug">
            {photos && <div className="bg-tile">{product.photo && <Photo product={product} className="h-24 w-full" />}</div>}
            <div className="px-3 py-2.5">
              <p className="font-display text-[1.25rem] font-bold leading-tight">{product.name}</p>
              <p className="text-[0.9375rem] text-ink/75">{product.line}</p>
            </div>
            {labels.map((label) => (
              <div key={label} className="border-t border-line px-3 py-2">
                <p className="text-[0.9375rem] text-ink/75">{label}</p>
                <p className="font-semibold">{value(product, label)}</p>
              </div>
            ))}
            {pages && (
              <div className="border-t border-line bg-mist px-3">
                <FullDetails product={product} label="Full details" />
              </div>
            )}
          </div>
        ))}
      </div>
      {note && <p className="mt-2 text-[0.9375rem] leading-snug text-ink/80">{note}</p>}
    </div>
  );
}

const DELAY = 0.028;
const words = (text: string) => text.split(/(?<=\s)/);

/** A new answer writes itself out. The space is already there, so nothing jumps. */
function Words({ text, fresh }: { text: string; fresh: boolean }) {
  if (!fresh) return text;
  return words(text).map((word, index) => (
    <span key={index} className={styles.word} style={{ animationDelay: `${index * DELAY}s` }}>
      {word}
    </span>
  ));
}

function Action({ link, messages, label = link.label }: { link: ChatLink; messages: ChatMessage[]; label?: string }) {
  if (link.href === site.whatsapp) {
    return (
      <a href={whatsappHref(messages)} target="_blank" rel="noopener noreferrer" className={`${styles.wa} ${box} gap-2`}>
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        {label}
      </a>
    );
  }
  return link.href.startsWith("/") ? (
    <Link href={link.href} onClick={leaveOnPhone} className={outlined}>
      {label}
    </Link>
  ) : (
    <a href={link.href} className={`${outlined} gap-2`}>
      {link.href.startsWith("tel:") && <PhoneIcon className="h-5 w-5 shrink-0" />}
      {label}
    </a>
  );
}

/** What to do next. Side by side, the WhatsApp one gets a short name so both fit on one line. */
function Actions({ links, messages }: { links: ChatLink[]; messages: ChatMessage[] }) {
  if (!links.length) return null;
  const names = links.map((link) => (links.length > 1 && link.href === site.whatsapp ? "WhatsApp us" : link.label));
  return (
    <div className={rowOf(names)}>
      {links.map((link, index) => (
        <Action key={link.label} link={link} messages={messages} label={names[index]} />
      ))}
    </div>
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
  // Answers already here when the chat opens are not written out again.
  const [seen] = useState(() => last?.id ?? 0);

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
    <div ref={panel} role="dialog" aria-label="Vijeta AI chat" tabIndex={-1} className={styles.panel}>
      <header className="flex shrink-0 items-center gap-1 bg-fill py-3 pl-4 pr-2 text-white">
        <ChatMark className="mr-2 h-9 w-9 shrink-0" />
        <div className="min-w-0 flex-1">
          <h2 className="text-[1.5rem] leading-none text-white">Vijeta AI</h2>
          <p className="mt-1 text-[0.9375rem] leading-tight text-white/90">AI assistant</p>
        </div>
        <a href={whatsappHref(messages)} target="_blank" rel="noopener noreferrer" aria-label="Carry on with our team on WhatsApp" className={headerButton}>
          <WhatsAppIcon className="h-7 w-7" />
        </a>
        <a href={`tel:${site.phonePrimary}`} aria-label={`Call ${site.phonePrimaryLabel}`} className={headerButton}>
          <PhoneIcon className="h-6 w-6" />
        </a>
        <button type="button" onClick={() => closeChat()} aria-label="Close chat" className={headerButton}>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-6 w-6">
            <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div ref={thread} data-lenis-prevent className={`${styles.thread} relative min-h-0 flex-1 overflow-y-auto px-4 py-4`}>
        <div role="log" aria-live="polite" className="flex flex-col gap-2">
          <p className={answer}>{welcome}</p>
          {messages.map((message) =>
            message.role === "user" ? (
              <p key={message.id} data-mine className={`${bubble} ${styles.mine} mt-4 mb-1 max-w-[85%] self-end rounded-[12px] bg-fill text-white`}>
                {message.content}
              </p>
            ) : (
              <div key={message.id} className="mt-1 flex flex-col gap-3">
                <p className={answer}>
                  <Words text={message.content} fresh={message.id > seen} />
                </p>
                {message.products?.length ? (
                  <div className={message.id > seen ? styles.card : undefined} style={{ animationDelay: `${words(message.content).length * DELAY}s` }}>
                    {message.products.length === 2 ? <Compare pair={message.products} /> : message.products.map((product) => <Product key={product.name} product={product} />)}
                  </div>
                ) : null}
                {/* Only the newest answer keeps its big WhatsApp button; older ones would just repeat it. */}
                {message.links && <Actions links={message.links.filter((link) => message === last || link.href !== site.whatsapp)} messages={messages} />}
              </div>
            ),
          )}
          {waiting && (
            <div className="mt-1 flex h-12 w-fit items-center rounded-[12px] bg-mist px-4">
              <span className={styles.dots} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="sr-only">Looking that up</span>
            </div>
          )}
        </div>

        {!messages.length ? <Choices options={starters} onPick={ask} /> : choices?.length ? <Choices options={choices} onPick={ask} /> : null}
        {messages.length > 1 && !waiting && (
          <button type="button" onClick={restartChat} className="mx-auto mt-3 flex min-h-11 items-center px-3 text-[1rem] text-ink/75 underline underline-offset-4 hover:text-royal">
            Start again
          </button>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
        }}
        className="flex shrink-0 items-end gap-2 border-t border-line bg-paper px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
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
          className="h-[3.25rem] min-w-0 flex-1 resize-none rounded-[10px] border-2 border-ink/25 bg-paper px-3.5 py-[0.6875rem] text-[1.0625rem] leading-snug outline-none placeholder:text-ink/65 focus:border-royal"
        />
        <button type="submit" disabled={!draft.trim() || waiting} className="h-[3.25rem] shrink-0 rounded-[10px] bg-fill px-5 text-[1.0625rem] font-semibold text-white hover:bg-fill-deep disabled:bg-mist disabled:text-ink/60">
          Send
        </button>
      </form>
    </div>
  );
}
