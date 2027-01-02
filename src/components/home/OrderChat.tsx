"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/track";
import { SectionHead } from "./SectionHead";
import { Icon, WhatsAppLaptop, type Message } from "./WhatsAppLaptop";
import styles from "./WhatsAppLaptop.module.css";
import { whatsappLink } from "./whatsapp";

/** An example conversation, labelled as one on screen. The battery facts come from homeProducts.ts. */
const chat: Message[] = [
  { mine: true, text: "Hi, I need a battery for my home inverter", time: "11:02" },
  { mine: false, text: "Sure. How long are your power cuts?", time: "11:03" },
  { mine: true, text: "Around 3 hours. Just fans, lights and wifi", time: "11:03" },
  { mine: false, text: "This one will do. 150 Ah tall, about 3 hours at 300 W", time: "11:05", photo: true },
  { mine: true, text: "Nice. I’m in Ujjain", time: "11:05" },
  { mine: false, text: "Sending you the price and your nearest dealer", time: "11:06" },
];

export function OrderChat() {
  const stage = useRef<HTMLDivElement>(null);
  const stop = useRef<() => void>(() => {});
  const [shown, setShown] = useState(chat.length);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");

  // Complete without JavaScript. Plays through once when it scrolls into view, and hands over the moment someone taps the bar.
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let live = true;
    let timer = 0;
    const wait = (ms: number) => new Promise<void>((done) => { timer = window.setTimeout(done, ms); });

    const play = async () => {
      setShown(0);
      await wait(500);
      for (let at = 0; at < chat.length && live; at += 1) {
        const message = chat[at];
        if (message.mine) {
          for (let end = 1; end <= message.text.length && live; end += 1) {
            setText(message.text.slice(0, end));
            await wait(32);
          }
          await wait(280);
          if (!live) return;
          setText("");
        } else {
          setTyping(true);
          await wait(1300);
          if (!live) return;
          setTyping(false);
        }
        setShown(at + 1);
        await wait(message.mine ? 550 : 900);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[entries.length - 1].isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.75 },
    );
    observer.observe(el);
    const end = () => {
      live = false;
      observer.disconnect();
      window.clearTimeout(timer);
    };
    stop.current = () => {
      if (!live) return;
      end();
      setShown(chat.length);
      setTyping(false);
      setText("");
    };
    return end;
  }, []);

  const send = (event: FormEvent) => {
    event.preventDefault();
    track("whatsapp_click");
    window.open(whatsappLink(text.trim() || "Hi Vijeta Batteries, I need a battery for: "), "_blank", "noopener");
  };

  return (
    <>
      <SectionHead title="Order it on WhatsApp">Type what you need and hit send. It opens in your WhatsApp.</SectionHead>
      <div ref={stage} className="mt-8 px-2 sm:px-8 lg:mt-11">
        <WhatsAppLaptop messages={chat.slice(0, shown)} typing={typing}>
          <form onSubmit={send} className={styles.compose}>
            <Icon name="plus" />
            <Icon name="smile" />
            <input
              value={text}
              onPointerDown={() => stop.current()}
              onFocus={() => stop.current()}
              onChange={(event) => setText(event.target.value)}
              placeholder="Type a message"
              aria-label="Your message to Vijeta"
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" onPointerDown={() => stop.current()} aria-label="Send on WhatsApp" className={styles.send}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4.500l17 7.500-17 7.500 2-6 8-1.500-8-1.500z" />
              </svg>
            </button>
          </form>
        </WhatsAppLaptop>
      </div>
    </>
  );
}
