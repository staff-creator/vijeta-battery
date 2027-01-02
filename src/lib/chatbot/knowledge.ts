/**
 * Every fact the chat may state. The matching engine quotes these directly and
 * Claude in ./llm is limited to them, so correct a fact here once.
 * Numbers come from site.ts, homeProducts.ts, industrialProducts.ts, heritage.ts
 * and the chargers page.
 */
import { homeFamilies } from "@/lib/homeProducts";
import { industrialProducts } from "@/lib/industrialProducts";
import { site } from "@/lib/site";
import type { ChatProduct } from "@/lib/chatbot/shared";

const phone = site.phonePrimaryLabel;

export const facts = {
  assistant: `I'm the AI assistant on this website, and I answer from Vijeta's own product sheets. To talk to a person, call or WhatsApp ${phone}.`,
  contact: `Call or WhatsApp ${phone}. That's our sales team.`,
  email: `Write to ${site.email}. For a quicker answer, call or WhatsApp ${phone}.`,
  address: `${site.address.line1}, near Chandan Nagar Police Station, ${"Scheme Number 71"}, ${site.address.city}, ${site.address.state} ${site.address.pin}.`,
  hours: `I don't have our opening hours here. Please call ${phone} before you come.`,
  visit: `Yes, you can visit the factory. Call ${phone} first and we'll fix a time.`,
  callback: `I can't book a call from here. Leave your number on the contact page and our team will ring you, or call ${phone} now.`,
  jobs: `I don't have any openings listed here. Please call ${phone} and ask.`,
  bike: "We don't make bike or scooter batteries, so a local two-wheeler shop is your best bet. We do make them for cars, tractors, auto rickshaws and trucks.",
  lithium: "No, we don't list lithium batteries. Ours are lead acid. For home backup, look at our tubular batteries.",
  eRickshaw: "Yes, we supply 12 V, 100 Ah e-rickshaw batteries, 410 x 175 x 270 mm. Four in series make a 48 V set. Our team will tell you the brands and the price.",
  acidContact: `Rinse it with plenty of clean water right now and get medical help. If it's in the eyes, go straight away. Battery acid can cause severe burns.`,
  leak: `Stop using it and keep children and flames away. The liquid inside is sulphuric acid, so don't touch any that leaks. Call us on ${phone}.`,
  goldSilver: "Gold has 36 months of warranty and suits heavier use. Silver has 24 months, costs less and suits everyday driving. Both are made on the same line and tested the same way.",
  vehicleWarranty: "Vehicle batteries: 36 months on Gold, 24 months on Silver. Both cover manufacturing defects.",
  allWarranty: "Vehicle batteries have 36 months on Gold and 24 on Silver. The SAN 100 cell and our charger have 24 months. For inverters and inverter batteries, please check with our team before you buy.",
  homeWarranty: "I don't have a confirmed warranty period for our inverters and inverter batteries. Please get it from our team before you buy.",
  claim: "Take the battery, the invoice and the warranty card to the dealer you bought it from. They test it and start the claim, and our team handles it from there.",
  notCovered: "Not covered: normal wear, misuse, physical damage, broken seals, a faulty charger or inverter, charging by someone unauthorised, or running the battery without water. Manufacturing defects are covered.",
  lostBill: "The invoice is the proof a claim rests on, so ask the dealer you bought from for a copy first. If they can't help, send us the serial number from the battery label.",
  serial: "It's on the label, on the top or side of the battery. Send it with your invoice number and our team can trace the batch.",
  repair: `I don't have repair details here. Call ${phone}, tell us the model and what it's doing, and our team will guide you.`,
  unknownVehicle: "No problem. Send our team a photo of the old battery's label, or of the vehicle, and they'll work it out.",
  life: "I don't have a fixed number of years for that. It depends on the load and the care. Keep the terminals tight, top up with distilled water only, and don't leave it uncharged for over 30 days.",
  seriesHome: "Gold and Silver are for vehicle batteries. Our inverter batteries come in 150 Ah tall, 150 Ah short and 225 Ah tall.",
  otherBrand: "I don't have that brand listed. We make our own Vijeta batteries. If you need that one in particular, ask our team.",
  homeChoice: "Both are 12 V tubular in the same tall case. The 150 Ah gives about 3 hours at 300 W and suits a 700 to 1100 VA inverter. The 225 Ah gives about 5 hours and suits 900 to 1500 VA.",
  dealerProblem: `Sorry, that shouldn't happen. Call or WhatsApp us directly on ${phone} with the invoice and the serial number from the battery label, and we'll guide you from there.`,
  dealerNear: "We don't publish a dealer list, but our team will give you the nearest one. Which city are you in?",
  dealership: "Yes, we're adding dealers across central India. You get stock planning, warranty support and direct contact with the factory. Which city is your shop in?",
  bulk: "Yes, we supply fleets, workshops and bulk orders. Send the product, quantity and delivery city, and our team will quote. They reply within one working day.",
  minimum: "There's no fixed minimum. It depends on the product, so send us what you need and we'll confirm.",
  tenders: "Yes, we supply state electricity boards, power utilities and PSUs through open tenders. Send the tender number or specification and we'll confirm what we can meet, with test reports.",
  gem: "Send us the GeM bid ID and we'll confirm whether we're taking part and which documents we'll submit.",
  exchange: "Yes, your dealer takes the old battery and it usually brings the price of the new one down. Ask them for today's exchange value.",
  delivery: "We deliver anywhere in India. The time depends on the quantity and the place, so ask our team for a date before you order.",
  online: "There's no online checkout here. Buy from an authorised dealer, or message our team and they'll guide you.",
  payment: "I don't have payment or EMI details here. Our team or your dealer can tell you.",
  acidTopUp: "No. Never add acid to a battery in use. Top up with distilled water only, up to the maximum mark.",
  topUp: "Check the level every one to three months and top up with distilled water only, up to the maximum mark. Our inverter batteries have floats that show the level without opening the caps.",
  care: "Keep the terminals clean and tight, and don't leave it uncharged for more than 30 days. On a tubular battery, check the water every one to three months.",
  install: "Keep it upright in a dry, ventilated place, away from sun, heaters and flames. Don't shut it in a cupboard, because it gives off hydrogen while charging.",
  disposal: "Don't put it in household waste. Return it to your dealer, to us or to an authorised recycler.",
  standards: "Our processes follow IS 1651 and ISO 9001. The SAN 100 cell conforms to IS 1651:2019. If you need a certificate or test report, ask our team.",
  making: "Yes. We cast the grids, mix the paste, assemble, charge and test in our own factory in Indore. Every battery is load-tested before it leaves.",
  history: "We started in 1987 with accumulators and torches, and moved into lead-acid batteries and chargers in 2000.",
  owner: "Ajay Kumar Jain. You can read more on our About page.",
  clients: "State electricity boards and power companies such as NTPC and Reliance Power, plus telecom names such as Airtel and BSNL.",
  versus: "You'd expect us to say Vijeta. Compare the warranty in months, and the Ah at the same rate, C10 or C20. Every battery we make is load-tested before it leaves, and Gold has 36 months of cover.",
  rate: "It's the capacity measured over a 10-hour (C10) or 20-hour (C20) discharge. The same battery shows a higher Ah at C20, so compare two batteries at the same rate.",
  tubular: "Tubular handles deep discharge and lasts longest, but needs water top-ups. Flat plate costs less and has a shorter life. Sealed (VRLA) needs no water but is more sensitive to heat.",
  serverUps: "For a server room or office UPS, a sealed (VRLA) battery is usually right, as there's no water to top up. Send the UPS rating and the backup time you need, and our team will size it.",
  solar: "Yes, we make deep-cycle batteries for solar street lights, pumps and off-grid systems. For a home, the Micromax 950Q inverter charges from solar panels or mains. Is yours a home or a bigger site?",
  custom: "Yes, for bulk or tender quantities. Send the dimensions, capacity and terminal type, and we'll confirm what can be built.",
  amc: "Yes, for battery banks and institutional sites we can quote regular checks and reports. Ask for it along with your order.",
  charger: "We make single phase chargers, in two types, and 3 phase ones. The one on our site is 30 V, 10 A, for 15-cell lead acid banks. It's manual: you set the voltage from 18 to 42 V, and it does not switch off by itself.",
  chargerManual: "It's a manual charger, so it does not switch off by itself. Watch the meters and turn it off when the battery is full.",
  chargerWrong: "Not with our 30 V charger. It's only for 15-cell lead acid banks, about 30 V. Don't use it on 12 V, 24 V or lithium batteries. For another voltage, ask our team.",
  chargerWarranty: "The charger has a 24-month warranty.",
  heightChoice: "The 150 Ah tall and short give the same backup, about 3 hours at 300 W. Take the short one if height is limited. The tall is 470 mm high and has rope handles; the short has side clips.",
  offTopic: "That one's outside my counter. I only know batteries, inverters and chargers. Can I help with any of those?",
  price: "I can't give prices here because they change.",
} as const;

export type FactId = keyof typeof facts;

const home = Object.fromEntries(homeFamilies.flatMap((family) => family.models.map((model) => [model.id, { family, model }])));

/** Transparent cut-outs, so they sit cleanly on the tile. */
const range = (name: string) => `/home/range/${name}.webp`;

/** One line on who each one suits. */
const bestFor: Record<string, string> = {
  "150ah": "Shorter power cuts",
  "150ah-short": "Places with less height",
  "225ah": "Longer power cuts",
  "880va": "Lights, fans and small appliances",
  "950q": "Homes that also want solar",
};

/** The rows worth showing in a chat; the product page has the rest. */
const cardRows = ["Backup at 300 W", "Inverter size", "Size (L x W x H)", "Power", "Charges from", "Battery", "Switches to battery in", "Size"];

function homeCard(id: string, photo: string): ChatProduct {
  const { family, model } = home[id];
  const column = family.models.indexOf(model) + 1;
  const specs = family.specs.filter((row) => cardRows.includes(row[0]) && row[column] !== "Ask us").map((row) => [row[0], row[column]]);
  return { name: model.name, line: family.slug === "inverter-batteries" ? "12 V tubular" : model.summary, href: `/products/${family.slug}#${id}`, photo: range(photo), cutout: true, specs: [["Best for", bestFor[id]], ...specs] };
}

/** The full SAN size chart: type, Ah, ... filled weight, ... length, width, height. */
export const sanSizes = (industrialProducts.find((product) => product.slug === "tbs-san-cell")?.table?.rows ?? []).map((row) => ({
  type: row[0],
  ah: Number(row[1]),
  weight: row[6],
  size: `${row[8]} x ${row[9]} x ${row[10].split("/")[1]} mm`,
}));

/** A cell's rows, read from the size chart. */
function sanSpecs(ah: string, warranty?: string) {
  const cell = sanSizes.find((item) => item.ah === Number(ah));
  return [["Voltage", "2 V per cell"], ["Capacity", `${ah} Ah`], ...(cell ? [["Size (L x W x H)", cell.size], ["Weight, filled", `${cell.weight} kg`]] : []), ["Case", "Clear, so you can see the acid level"], ...(warranty ? [["Warranty", warranty]] : [])];
}

export const products = {
  "150ah": homeCard("150ah", "tall-150"),
  "150ah-short": homeCard("150ah-short", "short-150"),
  "225ah": homeCard("225ah", "tall-225"),
  "880va": homeCard("880va", "inverter-880"),
  "950q": homeCard("950q", "inverter-950q"),
  san100: { name: "SAN 100", line: "2 V, 100 Ah, clear case", href: "/products/tbs-san-cell", photo: range("san-100"), cutout: true, specs: sanSpecs("100", "24 months") },
  san200: { name: "SAN 200", line: "2 V, 200 Ah, clear case", href: "/products/san-200", photo: range("san-200"), cutout: true, specs: sanSpecs("200") },
  charger: { name: "Battery charger", line: "30 V, 10 A, manual", href: "/chargers", photo: range("charger-full"), cutout: true, specs: [["Best for", "15-cell lead acid banks, about 30 V"], ["Output", "18 to 42 V DC, 10 A"], ["Switch-off", "By hand, it does not stop by itself"], ["Warranty", "24 months"]] },
} satisfies Record<string, ChatProduct>;

/** The other sizes in the chart. They share a page and have no photo of their own. */
export const cellCards: Record<string, ChatProduct> = Object.fromEntries(
  sanSizes
    .filter((cell) => cell.ah !== 100 && cell.ah !== 200)
    .map((cell) => [`san${cell.ah}`, { name: `SAN ${cell.ah}`, line: `2 V, ${cell.ah} Ah, clear case`, href: "/products/tbs-san-cell", specs: sanSpecs(String(cell.ah)) }]),
);

const HINGLISH = /\b(?:hai|hain|ho|gaya|gayi|gya|gyi|raha|rahi|rha|rhi|mein|mera|meri|mere|kya|kaise|karu|karun|kare|karna|se|ko|ka|ki|nikal|aankh|haath|hath|paani|jal|chahiye|chaiye|batao|bataiye|bata|kitn[aei]|kaun|kaunsi|konsi|kaunsa|konsa|liye|wali|wala|aap|hum|nahi|aur|kab|kahan|kyu|kyun|namaste|milega|milegi|chalega|chalegi|lena|lagegi|sakte|sakta)\b/i;

/** A reminder sent with each message, so an answer never drifts half into English. Null when it is plain from the message. */
export function languageOf(message: string) {
  if (/[\u0900-\u097F]/.test(message)) return "The latest message is in Devanagari (Hindi or Marathi). Write every sentence of the reply and the quick replies in that same language and script.";
  if (/[^\u0000-\u024F\u2000-\u2BFF\u{1F000}-\u{1FAFF}]/u.test(message)) return "Write every sentence of the reply and the quick replies in the language and script of the latest message.";
  if (HINGLISH.test(message)) return "The latest message is in Hinglish. Write every sentence of the reply and the quick replies in Hinglish, in English letters. No full English sentences, even for warranty or product facts. Say \"hum\" and \"hamari team\".";
  if (/\b(?:the|for|is|are|what|how|which|do|does|you|your|my|i|can|need|please|with|have)\b/i.test(message)) return "The latest message is in English. Write the reply and the quick replies in English, even if earlier messages were not.";
  return null;
}

/** The fixed safety answer in the visitor's own words, or null when this isn't one. */
export function safetyIn(message: string, reply: string) {
  const which = reply === facts.acidContact ? "acid" : reply === facts.leak ? "leak" : null;
  if (!which) return null;
  if (/[\u0900-\u097F]/.test(message))
    return which === "acid"
      ? "अभी तुरंत खूब सारे साफ पानी से धोएं और डॉक्टर को दिखाएं। अगर आंख में गया है तो फौरन अस्पताल जाएं। बैटरी का एसिड बुरी तरह जला सकता है।"
      : `इसे इस्तेमाल करना बंद करें और बच्चों व आग को दूर रखें। अंदर सल्फ्यूरिक एसिड है, इसलिए लीक हुआ पानी न छुएं। हमें ${phone} पर कॉल करें।`;
  if (HINGLISH.test(message))
    return which === "acid"
      ? "Abhi turant khoob saare saaf paani se dhoiye aur doctor ko dikhaiye. Agar aankh mein gaya hai to fauran hospital jaiye. Battery ka acid buri tarah jala sakta hai."
      : `Ise use karna band kijiye aur bachchon aur aag ko door rakhiye. Andar sulphuric acid hai, isliye leak hua paani mat chhuiye. Humein ${phone} par call kijiye.`;
  return reply;
}

export type ProductId = keyof typeof products;

/** Everything above as plain lines, for Claude. */
export const knowledgeText = [
  ...Object.entries(facts).map(([id, text]) => `[${id}] ${text}`),
  ...homeFamilies.map(
    (family) =>
      `[${family.slug}] ${family.models.map((model) => `${model.name}: ${model.summary}. ${model.pick}`).join(" ")} Specs (${family.models.map((model) => model.name).join(" / ")}): ${family.specs.map((row) => `${row[0]}: ${row.slice(1).join(" / ")}`).join("; ")}`,
  ),
  `[san-cells] 2 V tubular cells in clear SAN containers, 100 to 1000 Ah. ${sanSizes.map((cell) => `${cell.ah} Ah: ${cell.weight} kg filled, ${cell.size}`).join("; ")}`,
].join("\n");
