"use client";

import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { SectionHead } from "./SectionHead";
import { WhatsAppLaptop, type Message } from "./WhatsAppLaptop";
import { whatsappLink } from "./whatsapp";
import styles from "./OrderChat.module.css";

const steps = [
  { title: "Message us", copy: "Say what it’s for. A photo of your old battery works too." },
  { title: "We match it", copy: "You get the right battery and its price on WhatsApp." },
  { title: "Pick it up", copy: "From your nearest dealer, or sent from the factory." },
];

/** An example conversation, labelled as one. The battery facts come from homeProducts.ts. */
const chat: (Message & { step: number })[] = [
  { mine: true, text: "Hi, I need a battery for my home inverter", time: "11:02", step: 0 },
  { mine: false, text: "Sure. How long are your power cuts?", time: "11:03", step: 0 },
  { mine: true, text: "Around 3 hours. Just fans, lights and wifi", time: "11:03", step: 0 },
  { mine: false, text: "This one will do. 150 Ah tall, about 3 hours at 300 W", time: "11:05", photo: true, step: 1 },
  { mine: true, text: "Nice. I’m in Ujjain", time: "11:05", step: 1 },
  { mine: false, text: "Sending you the price and your nearest dealer", time: "11:06", step: 2 },
];

export function OrderChat() {
  const laptop = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(chat.length);

  // Complete without JavaScript; types itself out once when it scrolls into view.
  useEffect(() => {
    const el = laptop.current;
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
        }, 1500);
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
  const typing = shown < chat.length && !chat[shown].mine;

  return (
    <>
      <SectionHead title="Order it on WhatsApp">No forms and no app. Just a message.</SectionHead>
      <div ref={laptop} className="mt-8 px-3 lg:mt-12 lg:px-8">
        <WhatsAppLaptop messages={chat.slice(0, shown)} typing={typing} />
        <p className="mt-3 text-center text-[0.9375rem] text-ink/75">Example chat</p>
      </div>
      <ol data-own-motion="" className={`container-x ${styles.steps}`}>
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
      <div className="container-x mt-6 text-center lg:mt-9">
        <a href={whatsappLink("Hi VIJETA, I need a battery for: ")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-[8px] bg-sun px-8 text-[1.1875rem] font-semibold text-night sweep sm:w-auto">
          <WhatsAppIcon className="h-7 w-7" />
          Start a chat
        </a>
      </div>
    </>
  );
}
