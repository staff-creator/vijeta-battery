"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import autoRickshaw from "../../../public/finder/auto-rickshaw.webp";
import car from "../../../public/finder/car-suv.webp";
import truck from "../../../public/finder/commercial.webp";
import homeBattery from "../../../public/finder/home-battery.webp";
import sanCell from "../../../public/finder/san-cell.webp";
import tractor from "../../../public/finder/tractor.webp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";
import { whatsappLink } from "./whatsapp";

type Need = {
  id: string;
  label: string;
  image: StaticImageData;
  question: string;
  example: string;
};

const needs: Need[] = [
  { id: "car", label: "Car", image: car, question: "Which car is it?", example: "Maruti Swift, diesel, 2019" },
  { id: "tractor", label: "Tractor", image: tractor, question: "Which tractor is it?", example: "Mahindra 575" },
  { id: "auto", label: "Auto rickshaw", image: autoRickshaw, question: "Which auto is it?", example: "Bajaj RE, CNG" },
  { id: "truck", label: "Truck or bus", image: truck, question: "Which vehicle is it?", example: "Tata Ace, 2020" },
  { id: "home", label: "Home inverter", image: homeBattery, question: "What should it run?", example: "4 fans, 6 lights, TV" },
  { id: "industry", label: "Industry", image: sanCell, question: "What is it for?", example: "Substation bank, 200 Ah" },
];

const cities = ["Indore", "Bhopal", "Ujjain", "Jabalpur", "Gwalior"];
const inputClass =
  "h-14 w-full rounded-[8px] border-2 border-ink/25 bg-white px-4 text-[1.125rem] text-ink placeholder:text-ink/55 focus:border-royal focus:outline-none";
const goldButton =
  "flex min-h-14 w-full items-center justify-center gap-2.5 rounded-[8px] bg-sun px-5 text-[1.125rem] font-semibold text-ink transition-colors hover:bg-[#d6b05c] active:bg-[#b98f3c]";

/**
 * The battery from the VIJETA logo, scaled up into the page's main control.
 * Each answer charges one of its four cells; the last one opens WhatsApp.
 */
export function BatteryFinder() {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<Need | null>(null);
  const [detail, setDetail] = useState("");
  const [city, setCity] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  const submitDetail = (event: FormEvent) => {
    event.preventDefault();
    go(2);
  };
  const submitCity = (event: FormEvent) => {
    event.preventDefault();
    go(3);
  };

  const lines = [
    `Battery for: ${need?.label ?? ""}`,
    detail.trim() ? `Details: ${detail.trim()}` : "Details: not sure, please help",
    city.trim() ? `City: ${city.trim()}` : "",
  ].filter(Boolean);
  const message = `Hi VIJETA, I need a battery.\n${lines.join("\n")}`;

  const title = [
    "What is it for?",
    need?.question ?? "",
    "Which city are you in?",
    "Ready to send",
  ][step];

  return (
    <div className="relative mx-auto w-full max-w-[36rem] pt-4 lg:pt-5">
      <span aria-hidden="true" className="absolute left-1/2 top-0 h-6 w-[34%] -translate-x-1/2 rounded-t-[10px] bg-royal" />
      <div className="relative flex min-h-[26.5rem] flex-col rounded-[1.5rem] border-[6px] border-royal bg-white p-3.5 text-ink sm:p-6 lg:min-h-[31rem]">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <h3
            ref={heading}
            tabIndex={-1}
            className="font-display text-[1.75rem] font-bold leading-none outline-none sm:text-[2rem]"
          >
            {title}
          </h3>
          {step > 0 && (
            <button
              type="button"
              onClick={() => go(step - 1)}
              className="-mr-2 min-h-11 shrink-0 px-2 text-[1rem] font-semibold text-royal underline underline-offset-4"
            >
              Back
            </button>
          )}
        </div>

        <div key={step} className={`mt-3 flex flex-1 flex-col ${step > 0 ? "finder-step" : ""}`}>
          {step === 0 && (
            <ul className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
              {needs.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (item.id !== need?.id) setDetail("");
                      setNeed(item);
                      go(1);
                    }}
                    className="flex h-full min-h-[6.25rem] w-full flex-col items-center justify-end gap-1.5 rounded-[8px] bg-mist px-2 pb-2 pt-2.5 text-[1rem] font-semibold transition-colors hover:bg-[#d5e2ff] active:bg-[#bfd3ff] sm:min-h-[10rem]"
                  >
                    <span className="relative block h-[3.75rem] w-full sm:h-[6.5rem]">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        loading="eager"
                        sizes="(max-width: 640px) 40vw, 170px"
                        className="object-contain"
                      />
                    </span>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {step === 1 && need && (
            <form onSubmit={submitDetail} className="flex flex-1 flex-col gap-3">
              <span className="relative mx-auto block h-28 w-full sm:h-40">
                <Image src={need.image} alt="" fill sizes="320px" className="object-contain" />
              </span>
              <label htmlFor="finder-detail" className="text-[1rem] text-ink/75">
                For example: {need.example}
              </label>
              <input
                id="finder-detail"
                value={detail}
                onChange={(event) => setDetail(event.target.value)}
                maxLength={120}
                autoComplete="off"
                enterKeyHint="next"
                className={inputClass}
              />
              <button type="submit" className={`${goldButton} mt-auto`}>
                {detail.trim() ? "Next" : "Not sure, skip this"}
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={submitCity} className="flex flex-1 flex-col gap-3">
              <label htmlFor="finder-city" className="text-[1rem] text-ink/75">
                So we can point you to the nearest dealer
              </label>
              <input
                id="finder-city"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                maxLength={60}
                autoComplete="address-level2"
                enterKeyHint="next"
                className={inputClass}
              />
              <div className="flex flex-wrap gap-2">
                {cities.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setCity(name);
                      go(3);
                    }}
                    className="min-h-11 rounded-[8px] bg-mist px-4 text-[1rem] font-semibold hover:bg-[#d5e2ff] active:bg-[#bfd3ff]"
                  >
                    {name}
                  </button>
                ))}
              </div>
              <button type="submit" className={`${goldButton} mt-auto`}>
                {city.trim() ? "Next" : "Skip this"}
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="flex flex-1 flex-col gap-3">
              <p className="text-[1rem] text-ink/75">
                This opens WhatsApp with your message written. We reply with the right battery and your nearest dealer.
              </p>
              <p className="whitespace-pre-line break-words rounded-[8px] bg-mist p-4 text-[1.0625rem] leading-relaxed">
                {message}
              </p>
              <div className="mt-auto grid gap-2">
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={goldButton}>
                  <WhatsAppIcon className="h-6 w-6" />
                  Send on WhatsApp
                </a>
                <a
                  href={`tel:${site.phonePrimary}`}
                  className="flex min-h-12 items-center justify-center text-[1rem] font-semibold text-royal underline underline-offset-4"
                >
                  Call instead
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 grid grid-cols-4 gap-1.5" role="img" aria-label={`Step ${step + 1} of 4`}>
          {[0, 1, 2, 3].map((cell) => (
            <span key={cell} className="relative h-4 overflow-hidden rounded-[4px] bg-ink/12">
              <span
                className={`finder-cell finder-cell-${cell} ${
                  cell < step || step === 3 ? "is-full" : cell === step ? "is-charging" : ""
                }`}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
