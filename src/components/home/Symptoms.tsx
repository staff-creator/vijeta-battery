"use client";

import { useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";
import { SectionHead } from "./SectionHead";
import styles from "./Symptoms.module.css";
import { whatsappLink } from "./whatsapp";

const symptoms = [
  {
    label: "Slow to start",
    means: "The battery may be getting weak. Loose or dirty terminals can cause the same thing.",
    first: "Clean the terminals with a dry brush and tighten them, then try again.",
    ask: "My vehicle is slow to start. Do I need a new battery?",
  },
  {
    label: "Dim headlights",
    means: "The battery is low, or it isn’t being charged properly while you drive.",
    first: "Get the charging checked before you buy. A bad alternator will drain a new battery too.",
    ask: "My headlights are dim. Is it the battery?",
  },
  {
    label: "Backup ends early",
    means: "The water may be low, or the inverter battery is getting old.",
    first: "Check the water level and top up with distilled water only. Then give it a full charge.",
    ask: "My inverter backup ends too early. Do I need a new battery?",
  },
  {
    label: "Swollen or leaking",
    means: "It isn’t safe to use any more. The liquid inside is acid.",
    first: "Stop using it, don’t touch the liquid, and keep children and flames away. Then call us.",
    ask: "",
  },
];

export function Symptoms() {
  const [active, setActive] = useState(0);
  const item = symptoms[active];

  return (
    <>
      <SectionHead title="Is your battery dying?">Tap what it&rsquo;s doing. It might not need replacing.</SectionHead>
      <div className={`container-x ${styles.grid}`}>
        <div role="group" aria-label="What is the battery doing?" className={styles.picks}>
          {symptoms.map((symptom, at) => (
            <button key={symptom.label} type="button" aria-pressed={at === active} onClick={() => setActive(at)}>
              {symptom.label}
            </button>
          ))}
        </div>
        <div aria-live="polite" className={styles.answer}>
          <div key={item.label} className={styles.words}>
            <h3>What it usually means</h3>
            <p>{item.means}</p>
            <h3>Do this first</h3>
            <p>{item.first}</p>
          </div>
          {item.ask ? (
            <a href={whatsappLink(`Hi Vijeta Batteries. ${item.ask}`)} target="_blank" rel="noopener noreferrer" className={`sweep ${styles.action}`}>
              <WhatsAppIcon className="h-7 w-7" />
              Still not right? Ask us
            </a>
          ) : (
            <a href={`tel:${site.phonePrimary}`} className={`sweep ${styles.action}`}>
              <PhoneIcon className="h-6 w-6" />
              Call 94250 74551
            </a>
          )}
        </div>
      </div>
    </>
  );
}
