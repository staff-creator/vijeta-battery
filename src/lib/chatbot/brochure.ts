/**
 * Facts from Vijeta's printed brochure (8 pages, October 2013,
 * calameo.com/read/002859310026aabcd4bfd), for the chatbot only.
 *
 * It is an older document, so the chat offers these as a guide and lets the team
 * confirm. Left out on purpose: its phone numbers, email and office address (all
 * replaced), ISO 9001:2008 and NSIC
 * papers that have since expired, and its client list.
 */

import type { ChatProduct } from "@/lib/chatbot/shared";

/** Ah is the 20-hour rate. Sizes are length x width x height in mm, give or take 2.5%. */
const vehicles: [model: string, size: string, fits: string][] = [
  ["VB-35", "35 Ah, 197 x 129 x 227", "Maruti 800, Alto, Omni, Gypsy, Wagon R, Baleno, Altura, Zen Estilo, Esteem petrol, Swift petrol, Hyundai Santro, Honda City, Toyota Corolla, Innova petrol, Tata Indica petrol, Indigo petrol, Marina, Matiz, Spark petrol, Mitsubishi Lancer petrol, Cedia petrol, Honda gensets"],
  ["VB-60", "60 Ah, 260 x 173 x 225", "Tata Indica diesel, Indigo diesel, Marina, Mitsubishi Pajero, Ambassador petrol, Contessa petrol, Premier Padmini diesel, Peugeot 309 diesel, Mahindra Champion"],
  ["VB-65", "65 Ah, 260 x 173 x 225", "Mahindra Scorpio, Bolero, Voyager, Pickup, Toyota Qualis, Innova"],
  ["VB-70", "70 Ah, 305 x 173 x 225", "Tata Sumo, Safari, Sierra, 407, Ambassador diesel, Contessa diesel, Tempo Traveller, Trax, Matador, DCM Toyota, Canter, Cabstar, Ashok Leyland Comet, Tusker, Taurus, Mitsubishi Pajero, Escorts 330, 335 and 345, and Eicher, Mahindra, TAFE, Sonalika, HMT and Swaraj tractors"],
  ["VB-85", "80 Ah, 305 x 173 x 225", "the same vehicles as VB-70, with more capacity"],
  ["VB-90", "88 Ah, 410 x 176 x 235", "Eicher and Mahindra tractors, all models, HMT 2511, 3511, 4511, 5911 and 2522, New Holland 3230 and 3630, Powertrac, John Deere, Sonalika, Escorts 325 to 475, AMW tippers"],
  ["VB-105", "100 Ah, 410 x 176 x 235", "Escorts 345 and 355, Powertrac 445 and 455, New Holland 5630, TAFE, Massey Ferguson 245, JCB 3D loaders, Tata 608 and 709, Swaraj Mazda, Ashok Leyland Stallion, Force trucks"],
  ["VB-120", "120 Ah, 512 x 178 x 238", "Ashok Leyland Hippo, Beaver, Viking and Cheetah, Tata excavators EX100 and EX200"],
  ["VB-135", "135 Ah, 511 x 216 x 260", "Tata 1510, 1313, 2515 and 1613, Ashok Leyland dumpers and Stag, Eicher heavy trucks, JCB, AMW 2518 and 2523"],
  ["VB-150", "150 Ah, 511 x 216 x 260", "Tata 1512 and 2515C, Ashok Leyland Cheetah, Cruiser and Panther, dumpers, BEML D50 dozers, L&T Poclain, Kirloskar and Cummins gensets"],
  ["VB-180 and VB-200", "180 and 200 Ah, 518 x 260 x 250", "Tata 1613, 3015, 3515 and 3613, excavators EX300 and EX500, BEML D80 dozers, Tatra 815, Volvo FH, large Kirloskar and Greaves gensets"],
  ["VB DIN 44", "44 Ah, 210 x 175 x 190", "Ford Ikon, Endeavour, Mondeo petrol, Fiat Palio, Siena and Uno petrol, Premier Padmini petrol, Peugeot 309 petrol"],
  ["VB DIN 55", "55 Ah, 246 x 175 x 190", "Daewoo Cielo and Nexia, Opel Corsa, Swing and Astra petrol, Fiat Uno diesel"],
  ["VB DIN 66", "66 Ah, 280 x 175 x 190", "Mercedes E220, E240, ML270 and S350L, Ford Escort"],
  ["VB DIN 88", "88 Ah, 355 x 175 x 190", "Mercedes E280 and E350"],
];

/** Model, Ah at C20, Ah at C10, size. */
const tubular: [model: string, c20: number, c10: number, size: string][] = [
  ["VJT-2000", 20, 16, "260 x 175 x 255"],
  ["VJT-4000", 40, 32, "305 x 175 x 258"],
  ["VJT-6000", 60, 48, "410 x 176 x 265"],
  ["VJT-7500", 75, 60, "410 x 176 x 265"],
  ["VJT-10000", 100, 80, "515 x 175 x 265"],
  ["VJT-13500", 130, 104, "515 x 220 x 280"],
  ["VJT-15000N", 150, 120, "515 x 220 x 280"],
  ["VJT-15000 tall", 150, 120, "505 x 190 x 455"],
  ["VJT-17000 tall", 180, 144, "505 x 190 x 455"],
  ["VJT-21000 tall", 210, 168, "505 x 190 x 455"],
];

const guide = "Guide size from our printed range list. Our team confirms it before you buy.";

/** Cards the chat can show for these, by model code. */
export const rangeCards: Record<string, ChatProduct> = Object.fromEntries([
  ...vehicles.flatMap(([models, text]) => {
    const [capacity, size] = text.split(" Ah, ");
    const names = models.split(" and ");
    return names.map((name, index): [string, ChatProduct] => {
      const ah = capacity.split(" and ")[index] ?? capacity;
      return [
        name,
        {
          name,
          line: `12 V, ${ah} Ah vehicle battery`,
          specs: [
            ["Capacity", `${ah} Ah`],
            ["Size (L x W x H)", `${size} mm`],
            ...(/DIN/.test(name) || Number(ah) > 88 ? [] : [["Terminals", "Either side, match your old one"]]),
            ["Warranty", "Gold 36 months, Silver 24"],
          ],
          note: guide,
        },
      ];
    });
  }),
  ...tubular.map(([name, c20, c10, size]): [string, ChatProduct] => [
    name,
    { name, line: `12 V, ${c20} Ah tubular battery`, specs: [["Capacity", `${c20} Ah at C20, ${c10} Ah at C10`], ["Size (L x W x H)", `${size} mm`]], note: guide },
  ]),
]);

/** Lines for Claude. Current products in ./knowledge win wherever the two differ. */
export const brochureFacts = [
  `12 V vehicle batteries from our printed range list. Model, size and what it is listed for: ${vehicles.map(([model, size, fits]) => `${model} (${size} mm): ${fits}`).join("; ")}.`,
  "Most vehicle sizes up to 88 Ah come with the terminals on either side, and in a maintenance-free (MF) version. The terminal side has to match the old battery.",
  `We make these 12 V tubular batteries for solar lights, small solar, UPS and standby use. When someone asks for one of these Ah sizes, we have it: give the model and size, and say our team will confirm stock. ${tubular.map(([model, c20, c10, size]) => `${model} is the ${c20} Ah one: 12 V tubular, ${c20} Ah at C20, ${c10} Ah at C10, ${size} mm`).join("; ")}. For a home inverter, suggest the current 150 Ah and 225 Ah models first.`,
  "We also make Plante, sealed VRLA and gel, deep cycle, traction and forklift, and generator batteries, and 4, 6, 8 and 10 V blocks to order. Our team confirms sizes for these.",
  "After a power cut or heavy use, recharge the battery straight away and for about 10 hours. Leaving it discharged damages it, and so does draining it fully.",
  "Keep the top of the battery and the terminals clean and dry, and put petroleum jelly on the terminals. Keep flames, sparks and cigarettes away and the room ventilated, because charging gives off gas that can explode.",
  "Wear goggles and gloves and use insulated tools when working on a battery. Don't connect batteries in parallel without asking our team.",
  "For a 12 V tubular battery on a UPS: charge at up to 14.4 V, then float at 13.5 to 13.8 V. Stop charging if the battery goes above 55 degrees C and carry on once it has cooled.",
  "A battery that is burned, physically damaged or overcharged is not covered by warranty.",
  "By law a used battery has to go back to the dealer or the manufacturer.",
];
