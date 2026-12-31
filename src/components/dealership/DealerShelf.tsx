"use client";

import Image from "next/image";
import { useState } from "react";
import { whatsappLink } from "@/components/home/whatsapp";
import { gold } from "@/components/page/kit";
import styles from "./Dealership.module.css";

const shelves = [
  [
    { name: "Car batteries", image: "car-suv", width: 480, height: 244 },
    { name: "Tractor batteries", image: "tractor", width: 460, height: 371 },
    { name: "Rickshaw batteries", image: "rickshaw", width: 436, height: 391 },
    { name: "Truck batteries", image: "commercial", width: 480, height: 362 },
  ],
  [
    { name: "150 Ah tall", image: "tall-150", width: 1200, height: 1071 },
    { name: "150 Ah short", image: "short-150", width: 1200, height: 676 },
    { name: "225 Ah tall", image: "tall-225", width: 1200, height: 1071 },
    { name: "880 VA inverter", image: "inverter-880", width: 1100, height: 513 },
  ],
];

/** Two shop shelves. Tap what you want to stock and it goes into one WhatsApp message. */
export function DealerShelf() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (name: string) => setPicked((now) => (now.includes(name) ? now.filter((item) => item !== name) : [...now, name]));
  const message = picked.length
    ? `Hi Vijeta Batteries, I'd like to become a dealer and stock: ${picked.join(", ")}. My shop is in `
    : "Hi Vijeta Batteries, I'd like to become a dealer. My shop is in ";

  return (
    <div className={styles.shop}>
      {shelves.map((shelf) => (
        <ul key={shelf[0].name} data-own-motion="" className={styles.shelf}>
          {shelf.map((item) => (
            <li key={item.name}>
              <button type="button" aria-pressed={picked.includes(item.name)} onClick={() => toggle(item.name)}>
                <span className={styles.item}>
                  <Image src={`/home/range/${item.image}.webp`} alt="" width={item.width} height={item.height} sizes="(max-width: 1023px) 42vw, 18rem" />
                </span>
                <span className={styles.tag}>
                  {item.name}
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M10 4v12M4 10h12" />
                    <path d="M4 10.5l4 4 8-9" />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      ))}
      <div className={styles.send}>
        <p aria-live="polite">{picked.length ? `${picked.length} picked: ${picked.join(", ")}` : "Nothing picked yet"}</p>
        <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={gold}>
          {picked.length ? "Send my list on WhatsApp" : "Ask on WhatsApp"}
        </a>
      </div>
    </div>
  );
}
