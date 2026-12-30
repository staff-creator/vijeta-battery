"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHead } from "./SectionHead";
import { whatsappLink } from "./whatsapp";
import styles from "./OrderChat.module.css";

const steps = [
  { title: "Message us", copy: "Say what it’s for. A photo of your old battery works too." },
  { title: "We match it", copy: "You get the right battery and its price on WhatsApp." },
  { title: "Pick it up", copy: "From your nearest dealer, or sent from the factory." },
];

/** An example conversation, labelled as one. It makes no promise about price or time. */
const chat: { mine: boolean; text: string; step: number }[] = [
  { mine: true, text: "Battery for my Swift diesel please", step: 0 },
  { mine: false, text: "Sure. Which year is the car, and which city are you in?", step: 1 },
  { mine: true, text: "2019, Ujjain", step: 1 },
  { mine: false, text: "Thanks. Sending you the battery that fits and its price", step: 1 },
  { mine: false, text: "And here’s your nearest dealer", step: 2 },
];

export function OrderChat() {
  const phone = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(chat.length);

  // Complete without JavaScript; types itself out once when it scrolls into view.
  useEffect(() => {
    const el = phone.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[entries.length - 1].isIntersecting) return;
        observer.disconnect();
        let next = 1;
        setShown(next);
        timer = window.setInterval(() => {
          next += 1;
          setShown(next);
          if (next >= chat.length) window.clearInterval(timer);
        }, 1300);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const step = chat[shown - 1].step;

  return (
    <>
      <SectionHead title="Order it on WhatsApp">No forms and no app. Just a message.</SectionHead>
      <div className={`container-x ${styles.grid}`}>
        <ol data-own-motion="" className={styles.steps}>
          {steps.map((item, at) => (
            <li key={item.title} data-on={at <= step}>
              <span aria-hidden="true">{at + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            </li>
          ))}
        </ol>
        <div>
          <div ref={phone} role="img" aria-label="An example WhatsApp chat about a car battery" className={styles.phone}>
            <p className={styles.top}>
              <WhatsAppIcon className="h-7 w-7" />
              Vijeta Batteries
            </p>
            <ul data-own-motion="" className={styles.chat}>
              {chat.map((message, at) => (
                <li key={message.text} data-mine={message.mine} data-on={at < shown}>
                  {message.text}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-2 text-center text-[0.9375rem] text-ink/75">Example chat</p>
        </div>
      </div>
      <div className="container-x mt-6 text-center">
        <a href={whatsappLink("Hi VIJETA, I need a battery for: ")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-[8px] bg-[#25d366] px-8 text-[1.1875rem] font-semibold text-ink sweep sm:w-auto">
          <WhatsAppIcon className="h-7 w-7" />
          Start a chat
        </a>
      </div>
    </>
  );
}
