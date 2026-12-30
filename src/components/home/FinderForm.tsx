"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import autoRickshaw from "../../../public/finder/auto-rickshaw.webp";
import car from "../../../public/finder/car-suv.webp";
import truck from "../../../public/finder/commercial.webp";
import homeBattery from "../../../public/finder/tall-battery.webp";
import sanCell from "../../../public/finder/san-cell.webp";
import tractor from "../../../public/finder/tractor.webp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";
import { suggestHome, suggestIndustry, type HomePick, type Hours, type Room, type Suggestion } from "./finderPicks";
import { whatsappBase, whatsappLink } from "./whatsapp";

type Need = {
  id: string;
  label: string;
  image: StaticImageData;
  question: string;
  example?: string;
  /** Opening line of the WhatsApp message. */
  ask: string;
  /** Name for the typed answer in the message. */
  detail: string;
};

const needs: Need[] = [
  { id: "car", label: "Car", image: car, question: "Which car is it?", example: "Maruti Swift, diesel, 2019", ask: "I need a battery for a car.", detail: "Car" },
  { id: "tractor", label: "Tractor", image: tractor, question: "Which tractor is it?", example: "Mahindra 575", ask: "I need a battery for a tractor.", detail: "Tractor" },
  { id: "auto", label: "Auto rickshaw", image: autoRickshaw, question: "Which auto is it?", example: "Bajaj RE, CNG", ask: "I need a battery for an auto rickshaw.", detail: "Auto" },
  { id: "truck", label: "Truck or bus", image: truck, question: "Which vehicle is it?", example: "Tata Ace, 2020", ask: "I need a battery for a truck or bus.", detail: "Vehicle" },
  { id: "home", label: "Home inverter", image: homeBattery, question: "What do you need?", ask: "I need a battery for my home inverter.", detail: "" },
  { id: "industry", label: "Industry", image: sanCell, question: "What will it power?", example: "Substation bank, 200 Ah", ask: "I have an industrial enquiry.", detail: "For" },
];

const hourChoices: [Hours, string][] = [["3", "3 hours"], ["5", "5 hours"], ["unsure", "Not sure"]];
const roomChoices: [Room, string][] = [["yes", "Yes"], ["no", "No"], ["unsure", "Not sure"]];

/** One size for the tile and the question, so the picture is already there when the question opens. */
const imageSizes = "(max-width: 640px) 40vw, 320px";
const inputClass =
  "h-14 w-full rounded-[8px] border-2 border-ink/55 bg-white px-4 text-[1.125rem] text-ink placeholder:text-ink/65 focus:border-royal focus:outline-none";
const goldButton =
  "flex min-h-14 w-full items-center justify-center gap-2.5 rounded-[8px] bg-sun px-5 text-[1.125rem] font-semibold text-ink sweep";

const OTHER = "other";

/**
 * The battery from the VIJETA logo, scaled up into the page's main control.
 * Its four cells charge as the answers come in: need, details, state, city.
 */
export function FinderForm({ picks, states }: { picks: HomePick[]; states: string[] }) {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<Need | null>(null);
  const [detail, setDetail] = useState("");
  const [hours, setHours] = useState<Hours>("");
  const [room, setRoom] = useState<Room>("");
  const [places, setPlaces] = useState<Record<string, string[]> | null>(null);
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [typing, setTyping] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const send = useRef<HTMLAnchorElement>(null);
  const moved = useRef(false);

  // The new question takes focus, and comes into view if the tap was far below it.
  useEffect(() => {
    const title = heading.current;
    if (!moved.current || !title) return;
    title.focus({ preventScroll: true });
    const { top } = title.getBoundingClientRect();
    if (top < 88 || top > window.innerHeight * 0.6) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      title.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    }
  }, [step]);

  // If this list never arrives, the city field falls back to a text box.
  const loadPlaces = () => {
    if (!places) import("./indiaCities.json").then((list) => setPlaces(list.default)).catch(() => {});
  };

  const go = (next: number) => {
    moved.current = true;
    if (next === 2) loadPlaces();
    setStep(next);
  };

  const submitDetail = (event: FormEvent) => {
    event.preventDefault();
    go(2);
  };
  // Enter in the city field moves to the Send button instead of sending unasked.
  const submitCity = (event: FormEvent) => {
    event.preventDefault();
    send.current?.focus();
  };

  const isHome = need?.id === "home";
  const isIndustry = need?.id === "industry";
  const typed = detail.trim();
  const suggestion = isHome ? suggestHome(picks, hours, room) : isIndustry ? suggestIndustry(typed) : null;
  const answered = isHome ? Boolean(hours || room) : Boolean(typed);
  const place = [city.trim(), state].filter(Boolean).join(", ");

  const answers = isHome
    ? [
        hours && `Backup: ${hours === "unsure" ? "not sure" : `about ${hours} hours`}`,
        room && `Room for a 47 cm tall battery: ${room === "unsure" ? "not sure" : room}`,
      ].filter(Boolean)
    : typed
      ? [`${need?.detail}: ${typed}`]
      : [];
  const message = [
    `Hi VIJETA, ${need?.ask}`,
    ...(answers.length ? answers : ["I’m not sure of the details, please help."]),
    suggestion?.href && `Your site suggested: ${suggestion.title}`,
    place && `I’m in: ${place}`,
    "Which one is right, and who is my nearest dealer?",
  ]
    .filter(Boolean)
    .join("\n");

  const title = ["What is it for?", need?.question ?? "", "Where are you?"][step];
  const charged = step < 2 ? step : 2 + (place ? 1 : 0) + (city.trim() ? 1 : 0);
  const cities = places?.[state] ?? [];
  const pickCity = !typing && (!state || cities.length > 0);

  return (
    <div className="relative w-full pt-4 lg:pt-5">
      <span aria-hidden="true" className="absolute left-1/2 top-0 h-6 w-[34%] -translate-x-1/2 rounded-t-[10px] bg-royal lg:w-[22%]" />
      <div className="relative flex min-h-[32rem] flex-col rounded-[1.5rem] border-[6px] border-royal bg-white p-3.5 text-ink sm:p-6 lg:min-h-[27rem]">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <h3
            ref={heading}
            tabIndex={-1}
            aria-describedby="finder-progress"
            className="scroll-mt-32 font-display text-[1.75rem] font-bold leading-none outline-none sm:text-[2rem]"
          >
            {title}
          </h3>
          {step > 0 && (
            <button
              type="button"
              onClick={() => go(step - 1)}
              className="-mr-2 min-h-11 min-w-11 shrink-0 px-2 text-[1rem] font-semibold text-royal underline underline-offset-4"
            >
              Back
            </button>
          )}
        </div>

        <div key={step} className={`mt-3 flex flex-1 flex-col ${step > 0 ? "finder-step" : ""}`}>
          {step === 0 && (
            // A real form: tapped before the JavaScript is ready, a tile still opens WhatsApp with its first line written.
            <form action={whatsappBase} target="_blank" className="flex flex-1 flex-col">
              <ul data-tiles="" className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
                {needs.map((item) => (
                  <li key={item.id}>
                    <button
                      type="submit"
                      name="text"
                      value={`Hi VIJETA, ${item.ask}`}
                      onClick={(event) => {
                        event.preventDefault();
                        if (item.id !== need?.id) setDetail("");
                        setNeed(item);
                        go(1);
                      }}
                      className="flex h-full min-h-[6.25rem] w-full flex-col items-center justify-end gap-1.5 overflow-hidden rounded-[8px] bg-mist px-2 pb-2 pt-2.5 text-[1rem] font-semibold transition-colors hover:bg-tile active:bg-royal/25 sm:min-h-[10rem] lg:justify-center lg:gap-4 lg:text-[1.125rem]"
                    >
                      <span className="ride relative block h-[3.75rem] w-full sm:h-[6.5rem] lg:h-[8.5rem]">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          loading="eager"
                          fetchPriority="low"
                          sizes={imageSizes}
                          className="object-contain"
                        />
                      </span>
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </form>
          )}

          {step === 1 && need && (
            <form
              onSubmit={submitDetail}
              className="flex flex-1 flex-col gap-3 lg:grid lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-x-12"
            >
              <span className={`relative mx-auto w-full sm:h-40 lg:block lg:h-56 ${isHome ? "hidden" : isIndustry ? "block h-20" : "block h-28"}`}>
                <Image
                  key={suggestion?.photo ?? need.id}
                  src={suggestion?.photo ?? need.image}
                  alt=""
                  fill
                  sizes={imageSizes}
                  className="object-contain"
                />
              </span>
              <div className="flex flex-1 flex-col gap-3">
                {isHome ? (
                  <div className="grid gap-3 lg:grid-cols-2 lg:gap-6">
                    <Choice legend="How long should it last?" name="finder-hours" options={hourChoices} value={hours} onPick={setHours} />
                    <Choice legend="Is there 47 cm of height for it?" name="finder-room" options={roomChoices} value={room} onPick={setRoom} />
                  </div>
                ) : (
                  <>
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
                  </>
                )}
                {(isHome || isIndustry) && (
                  <Suggested
                    item={suggestion}
                    hint={isHome ? "Answer both and we’ll name the battery." : "Add the Ah if you know it. Need a charger? Type that."}
                  />
                )}
                <button type="submit" className={`${goldButton} mt-auto`}>
                  {answered ? "Next" : "Not sure, skip this"}
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={submitCity} className="flex flex-1 flex-col gap-3">
              <p className="text-[1rem] text-ink/75">For your nearest dealer. You can skip it.</p>
              <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
                <div>
                  <label htmlFor="finder-state" className="mb-1.5 block text-[1rem] font-semibold">
                    State
                  </label>
                  <select
                    id="finder-state"
                    value={state}
                    onChange={(event) => {
                      loadPlaces();
                      setState(event.target.value);
                      setCity("");
                      setTyping(false);
                    }}
                    className={inputClass}
                  >
                    <option value="">Choose your state</option>
                    {states.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="finder-city" className="mb-1.5 block text-[1rem] font-semibold">
                    City or town
                  </label>
                  {pickCity ? (
                    <select
                      id="finder-city"
                      value={city}
                      disabled={!state}
                      onChange={(event) => {
                        const other = event.target.value === OTHER;
                        setTyping(other);
                        setCity(other ? "" : event.target.value);
                      }}
                      className={inputClass}
                    >
                      <option value="">{state ? "Choose your city" : "Choose your state first"}</option>
                      {cities.map((name) => (
                        <option key={name}>{name}</option>
                      ))}
                      <option value={OTHER}>My town isn&rsquo;t listed</option>
                    </select>
                  ) : (
                    <input
                      id="finder-city"
                      autoFocus={typing}
                      value={city}
                      onChange={(event) => setCity(event.target.value)}
                      placeholder="Type your town"
                      maxLength={60}
                      autoComplete="off"
                      autoCapitalize="words"
                      spellCheck={false}
                      enterKeyHint="done"
                      className={inputClass}
                    />
                  )}
                </div>
              </div>
              <div className="mt-auto grid gap-1">
                <a ref={send} href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={goldButton}>
                  <WhatsAppIcon className="h-6 w-6" />
                  Send on WhatsApp
                </a>
                <p className="mt-1 text-center text-[1rem] text-ink/75">Your answers are written for you.</p>
                <a
                  href={`tel:${site.phonePrimary}`}
                  className="flex min-h-11 items-center justify-center text-[1rem] font-semibold text-royal underline underline-offset-4"
                >
                  Call instead
                </a>
              </div>
            </form>
          )}
        </div>

        <div id="finder-progress" className="mt-4 grid grid-cols-4 gap-1.5" role="img" aria-label={`Step ${step + 1} of 3`}>
          {[0, 1, 2, 3].map((cell) => (
            <span key={cell} className="relative h-4 overflow-hidden rounded-[4px] bg-ink/12">
              <span className={`finder-cell finder-cell-${cell} ${cell < charged ? "is-full" : cell === charged ? "is-charging" : ""}`} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Choice<T extends string>({
  legend,
  name,
  options,
  value,
  onPick,
}: {
  legend: string;
  name: string;
  options: [T, string][];
  value: T;
  onPick: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-[1rem] font-semibold">{legend}</legend>
      <div className="grid grid-cols-3 gap-2">
        {options.map(([id, label]) => (
          <label
            key={id}
            className="relative flex min-h-12 cursor-pointer items-center justify-center rounded-[8px] border-2 border-ink/55 text-[1rem] font-semibold transition-colors hover:border-royal has-checked:border-royal has-checked:bg-royal has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-royal"
          >
            <input type="radio" name={name} checked={value === id} onChange={() => onPick(id)} className="absolute inset-0 cursor-pointer opacity-0" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Always on the page, so a screen reader hears the suggestion change. */
function Suggested({ item, hint }: { item: Suggestion | null; hint: string }) {
  return (
    <div role="status" className="flex min-h-[6.5rem] items-center gap-3 rounded-[12px] bg-mist px-4 py-2 text-[1rem] leading-snug">
      {item?.photo && (
        <span className="relative block h-16 w-12 shrink-0 lg:hidden">
          <Image key={item.photo} src={item.photo} alt="" fill sizes="48px" className="object-contain mix-blend-multiply" />
        </span>
      )}
      {item ? (
        <>
          <span className="block flex-1">
            <strong className="block font-display text-[1.25rem] font-bold leading-tight">{item.title}</strong>
            {item.line}
          </span>
          {item.href && (
            <Link
              href={item.href}
              aria-label={`See it: ${item.title}`}
              className="-mr-2 flex min-h-11 min-w-11 shrink-0 items-center px-2 font-semibold text-royal underline underline-offset-4"
            >
              See it
            </Link>
          )}
        </>
      ) : (
        <span className="text-ink/75">{hint}</span>
      )}
    </div>
  );
}
