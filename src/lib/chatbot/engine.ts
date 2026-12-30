/**
 * No-key answer engine.
 *
 * Works like a counter conversation: the visitor's earlier messages are replayed
 * to work out what they are talking about (car, 150 Ah, their city...), then the
 * new message is matched against rules, most specific first. Replies only use
 * ./knowledge, so nothing here can make up a price, a dealer or a specification.
 */
import { facts, products, sanSizes, type FactId, type ProductId } from "@/lib/chatbot/knowledge";
import { uses, type ChatLink, type ChatResult } from "@/lib/chatbot/shared";
import { site } from "@/lib/site";

type Subject = "car" | "tractor" | "rickshaw" | "erickshaw" | "truck" | "battery" | "inverter" | "industrial" | "charger" | "bike";
type Topic = "price" | "warranty" | "series" | "backup" | "size";
type Asked = "vehicle" | "load" | "dealerCity" | "dealershipCity" | "requirement" | "product";

type State = {
  subject?: Subject;
  model?: ProductId;
  topic?: Topic;
  asked?: Asked;
  load?: number;
  /** They have already told us the make and model. */
  vehicleKnown?: boolean;
  /** Size of an industrial cell, in Ah. */
  ah?: number;
};

/* ---------- Reading the message ---------- */

const SAME: Record<string, string> = {
  batery: "battery", battry: "battery", batry: "battery", bateri: "battery", baittery: "battery", batteries: "battery", batteri: "battery", "बैटरी": "battery", "बैट्री": "battery",
  invertor: "inverter", inverters: "inverter", invetor: "inverter", "इन्वर्टर": "inverter", "इनवर्टर": "inverter",
  guarantee: "warranty", garantee: "warranty", gaurantee: "warranty", guaranty: "warranty", garenti: "warranty", garanti: "warranty", waranty: "warranty", warrenty: "warranty", warrnty: "warranty", "वारंटी": "warranty", "गारंटी": "warranty",
  cost: "price", rate: "price", rates: "price", prices: "price", daam: "price", dam: "price", kimat: "price", keemat: "price", qeemat: "price", mrp: "price", quotation: "price", quote: "price", bhav: "price", discount: "price", sasta: "price", cheap: "price", cheapest: "price", "कीमत": "price", "दाम": "price", "रेट": "price",
  gadi: "gaadi", gaddi: "gaadi", vehicle: "gaadi", vahan: "gaadi", "गाड़ी": "gaadi", cars: "car", kar: "car", "कार": "car",
  tractors: "tractor", tracter: "tractor", "ट्रैक्टर": "tractor", trucks: "truck", trk: "truck", lorry: "truck", buses: "bus", "ट्रक": "truck",
  ricksha: "rickshaw", riksha: "rickshaw", rikshaw: "rickshaw", riksa: "rickshaw", erickshaw: "e rickshaw", eriksha: "e rickshaw", "रिक्शा": "rickshaw", "ऑटो": "auto",
  bikes: "bike", motorcycle: "bike", motorbike: "bike", scooter: "bike", scooty: "bike",
  dealers: "dealer", dukaan: "dukan", "डीलर": "dealer", chargers: "charger", "चार्जर": "charger",
  ghanta: "ghante", ghanton: "ghante", ghnte: "ghante", hrs: "hours", hr: "hours", hour: "hours", "घंटे": "ghante", "घंटा": "ghante",
  watts: "w", watt: "w", wat: "w", "वाट": "w", volts: "v", volt: "v", kva: "kva",
  mein: "me", mai: "me", "में": "me", kon: "kaun", konsi: "kaunsi", kounsi: "kaunsi", konsa: "kaunsa", "कौनसी": "kaunsi", "कितने": "kitne", "कितना": "kitna", "चाहिए": "chahiye", chaiye: "chahiye", chahie: "chahiye", "चलेगी": "chalegi",
  weigh: "weight", heavy: "weight", vajan: "weight", wajan: "weight", wazan: "weight", dimension: "size", dimensions: "size", diffrence: "difference", diff: "difference", fark: "difference", farak: "difference", differance: "difference",
  pani: "paani", "पानी": "paani", "नमस्ते": "namaste", "धन्यवाद": "thanks", thankyou: "thanks", thnx: "thanks", thx: "thanks", shukriya: "thanks", dhanyavad: "thanks", dhanyavaad: "thanks",
  plz: "please", pls: "please", watsapp: "whatsapp", whatsap: "whatsapp", no: "no", nahin: "nahi", "नहीं": "nahi", exchage: "exchange", pics: "photo", pic: "photo", picture: "photo", image: "photo", images: "photo", photos: "photo",
};

/** Words worth fixing a one-letter slip for, and look-alikes that must be left alone. */
const KNOWN = ["battery", "inverter", "warranty", "price", "tractor", "truck", "rickshaw", "dealer", "dealership", "charger", "silver", "backup", "solar", "invoice", "address", "contact", "delivery", "exchange", "tubular", "industrial", "difference", "complaint", "whatsapp", "distributor", "substation", "telecom", "tender", "certificate", "distilled", "manual"];
const LEAVE = new Set(["prime", "track", "trick", "charge", "charged", "charges", "charging", "tended", "invoices", "contacts", "sliver", "pricey", "manuals"]);

function slip(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.slice(i) === b.slice(i)) return true;
  if (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)) return true;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}

function read(message: string) {
  const words =
    message
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[’']/g, "")
      .replace(/(\d),(\d{3})/g, "$1$2")
      .replace(/(\d)([a-z])/g, "$1 $2")
      .replace(/([a-z]{3,})(\d)/g, "$1 $2")
      .match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
  const fixed = words.map((word) => {
    if (Object.hasOwn(SAME, word)) return SAME[word];
    if (word.length < 5 || LEAVE.has(word)) return word;
    return KNOWN.find((known) => slip(word, known)) ?? word;
  });
  return ` ${fixed.join(" ")} `;
}

type Say = { text: string; count: number; has: (phrases: string) => boolean };

function parse(message: string): Say {
  const text = read(message);
  return {
    text,
    count: text.trim() ? text.trim().split(" ").length : 0,
    has: (phrases) => new RegExp(` (?:${phrases})(?= )`, "u").test(text),
  };
}

const CARS =
  "swift|dzire|baleno|alto|celerio|ignis|ciaz|ertiga|brezza|wagonr|wagon r|eeco|omni|vitara|creta|venue|verna|i10|i20|santro|eon|xcent|aura|nexon|punch|harrier|safari|tiago|tigor|altroz|innova|fortuner|glanza|etios|scorpio|bolero|thar|xuv|xuv 300|xuv 500|xuv 700|kwid|duster|triber|amaze|jazz|honda city|seltos|sonet|carens|vento|polo|rapid|ecosport|figo|endeavour|maruti|hyundai|kia|toyota|renault|skoda|volkswagen|nissan|indica|indigo";
const TRACTORS = "swaraj|sonalika|john deere|massey|massey ferguson|farmtrac|powertrac|kubota|new holland|eicher tractor";
const TRUCKS = "tata ace|chota hathi|ashok leyland|leyland|bharatbenz|tempo traveller|dumper|tipper|jcb|407";
const BIKES = "activa|pulsar|splendor|jupiter|royal enfield|ktm|apache|passion|dio|two wheeler|2 wheeler";

function subjectOf(say: Say): Subject | undefined {
  const { has } = say;
  if (has("charger|battery charger|charging machine")) return "charger";
  if (has("e rickshaw|electric rickshaw|toto|e auto|battery rickshaw")) return "erickshaw";
  if (has("rickshaw|auto|autorickshaw|three wheeler|3 wheeler|piaggio|bajaj re")) return "rickshaw";
  if (has(`bike|${BIKES}`)) return "bike";
  if (has(`tractor|khet|harvester|${TRACTORS}`)) return "tractor";
  if (has(`truck|bus|lcv|hcv|commercial vehicle|${TRUCKS}`)) return "truck";
  if (has(`car|suv|sedan|hatchback|gaadi|jeep|${CARS}`)) return "car";
  if (has("san|opzs|tbs|plante|ndp|hdp|industrial|industry|substation|telecom|tower|power plant|stationary|railway|2 v|cell|cells|sub station")) return "industrial";
  if (has("inverter|home ups|880|950|micromax|micro max") && !has("battery|tubular|150 ah|225 ah")) return "inverter";
  if (has("tubular|inverter|home backup|power cut|power cuts|150 ah|225 ah|ghar|home|light jati|bijli|225|150")) return "battery";
  return undefined;
}

function modelOf(say: Say, subject?: Subject): ProductId | undefined {
  const { has } = say;
  if (has("225|225 ah")) return "225ah";
  if (has("150|150 ah")) return has("short|small|chota|choti") ? "150ah-short" : "150ah";
  if (has("880|880 va")) return "880va";
  if (has("950|micromax|micro max")) return "950q";
  if (subject === "battery" && has("short")) return "150ah-short";
  if (subject === "battery" && has("tall")) return "150ah";
  if (subject === "charger") return "charger";
  return undefined;
}

/* ---------- Building replies ---------- */

const wa = (label = "Send this on WhatsApp"): ChatLink => ({ label, href: site.whatsapp });
const call: ChatLink = { label: "Call us", href: `tel:${site.phonePrimary}` };
const page = (label: string, href: string): ChatLink => ({ label, href });

const reply = (text: string, links: ChatLink[] = [], chips: string[] = [], ids: ProductId[] = []): ChatResult => ({
  reply: text,
  ...(links.length && { links }),
  ...(chips.length && { chips }),
  ...(ids.length && { products: ids.map((id) => products[id]) }),
});
const say = (id: FactId, links?: ChatLink[], chips?: string[], ids?: ProductId[]) => reply(facts[id], links, chips, ids);

const vehicleNames = { car: "car", tractor: "tractor", rickshaw: "auto rickshaw", truck: "truck or bus" } as const;
type Vehicle = keyof typeof vehicleNames;
const isVehicle = (subject?: Subject): subject is Vehicle => !!subject && subject in vehicleNames;

const useChips = uses.map((use) => use.label);
const loadChips = ["200 W", "300 W", "500 W", "I don't know my load"];

/** The product sheet confirms hours at 300 W only. For any other load, say longer or shorter and never a number. */
const hoursAt300 = { "150ah": 3, "150ah-short": 3, "225ah": 5 } as const;
type HomeBattery = keyof typeof hoursAt300;
const isHomeBattery = (id?: ProductId): id is HomeBattery => !!id && id in hoursAt300;

function askVehicle(state: State, vehicle: Vehicle, lead = ""): ChatResult {
  state.asked = "vehicle";
  const what = vehicle === "car" ? "Which car is it? Tell me the make, model, year and fuel." : `Which ${vehicleNames[vehicle]} is it? Tell me the make, model and year.`;
  return reply(`${lead}${what}`, [], ["Gold or Silver?", "Find a dealer near me"]);
}

function vehicleReady(vehicle: Vehicle, text: string): ChatResult {
  const missing = [!/ (?:19|20)\d\d /.test(text) && "year", vehicle === "car" && !/ (?:petrol|diesel|cng|electric) /.test(text) && "fuel type"].filter(Boolean);
  const more = missing.length ? ` Add the ${missing.join(" and ")} there too.` : "";
  return reply(`Good, that's what our team needs. Send it on WhatsApp and they'll confirm the exact battery and your nearest dealer.${more}`, [wa()], ["Gold or Silver?", "Find a dealer near me"]);
}

function loadAnswer(state: State, watts: number, hours?: number): ChatResult {
  state.subject = state.subject === "inverter" ? "inverter" : "battery";
  state.topic = "backup";
  state.load = watts;
  if (watts > 1000 || watts < 20) {
    return watts < 20
      ? reply("What's the total load in watts? It's printed on each appliance, so add up the ones you want to keep on.", [], loadChips)
      : reply(`${watts} W is more than the home inverters on this site can run. Our team can size a bigger set-up for you.`, [wa()]);
  }
  const inverter = watts <= 680 ? " Our 880 VA inverter with the 150 Ah can run that load." : watts <= 760 ? " For the inverter, that needs the Micromax 950Q (760 W)." : " It's above both home inverters we list (680 W and 760 W), so check the inverter with our team.";
  const ask = [wa("Send my load on WhatsApp")];
  if (hours) {
    // At 300 W or less, the confirmed hours are a safe minimum.
    const id = watts > 300 || hours > 5 ? null : hours <= 3 ? "150ah" : "225ah";
    if (!id) return reply(`Our confirmed figures are for 300 W: about 3 hours on the 150 Ah and about 5 on the 225 Ah. For ${watts} W over ${hours} hours, send it to our team and they'll size it properly.${inverter}`, ask, [], ["150ah", "225ah"]);
    state.model = id;
    return reply(`For ${watts} W over ${hours} hours, take the ${products[id].name}. It gives about ${hoursAt300[id]} hours at 300 W.${id === "225ah" ? " It suits a 900 to 1500 VA inverter." : inverter}`, [wa("Ask the price on WhatsApp")], [], [id]);
  }
  const compare = watts === 300 ? "" : ` At ${watts} W they last ${watts > 300 ? "less" : "longer"}, and our team can work out how long.`;
  return reply(
    `At 300 W, the 150 Ah gives about 3 hours and the 225 Ah about 5.${compare}${inverter}`,
    compare ? ask : [wa("Ask the price on WhatsApp")],
    ["Tall or short?", "What about warranty?"],
    ["150ah", "225ah"],
  );
}

function modelAnswer(state: State, id: ProductId): ChatResult {
  state.model = id;
  const ask = [wa("Ask the price on WhatsApp")];
  if (isHomeBattery(id)) {
    state.subject = "battery";
    const load = state.load && state.load !== 300 ? ` At your ${state.load} W it lasts ${state.load > 300 ? "less" : "longer"}.` : "";
    const text = {
      "150ah": "The 150 Ah tall gives about 3 hours at 300 W and suits a 700 to 1100 VA inverter. It weighs 55 kg filled.",
      "150ah-short": "The 150 Ah short gives the same 3 hours at 300 W in a lower case, for places where height is limited.",
      "225ah": "The 225 Ah tall gives about 5 hours at 300 W and suits a 900 to 1500 VA inverter. It's the same case size as the 150 Ah tall and weighs 65 kg filled.",
    }[id];
    return reply(text + load, ask, id === "225ah" ? ["What about warranty?"] : ["And the bigger one?", "What about warranty?"], [id]);
  }
  if (id === "880va" || id === "950q") {
    state.subject = "inverter";
    return id === "880va"
      ? reply("The Vijeta 880 VA carries up to 680 W on one 12 V, 150 Ah battery. That's about 3 hours at 300 W. It charges from the mains.", ask, ["And the bigger one?", "Which battery goes with it?"], [id])
      : reply("The Micromax 950Q carries up to 760 W and charges from solar panels or mains. Panels and battery are separate.", ask, ["Is it pure sine wave?", "Which battery goes with it?"], [id]);
  }
  if (id === "charger") return say("charger", [wa("Ask about chargers")], ["Will it charge a 12 V battery?"], ["charger"]);
  state.subject = "industrial";
  return cellAnswer(state, id === "san100" ? 100 : 200);
}

function cellAnswer(state: State, ah: number): ChatResult {
  state.subject = "industrial";
  state.ah = ah;
  state.model = ah === 100 ? "san100" : ah === 200 ? "san200" : undefined;
  const ids: ProductId[] = state.model ? [state.model] : [];
  const cell = sanSizes.find((row) => row.ah === ah);
  if (cell) {
    return reply(`The ${ah} Ah cell is 2 V in a clear SAN case, ${cell.weight} kg filled and ${cell.size}. Six in series make 12 V, 24 make 48 V.`, [page("Full size chart", "/products/tbs-san-cell"), wa("Ask the price on WhatsApp")], ["And the bigger one?", "What about warranty?"], ids);
  }
  return ah > 1000
    ? reply("Our SAN cells go up to 1000 Ah. For anything bigger, send the requirement to our team.", [wa()])
    : reply(`Our 2 V SAN cells run from 100 to 1000 Ah. ${ah} Ah isn't in the size chart, so ask our team to confirm it or the nearest size.`, [page("Full size chart", "/products/tbs-san-cell"), wa()]);
}

function price(state: State): ChatResult {
  state.topic = "price";
  const item = state.subject === "charger" ? "the charger" : state.model ? `the ${products[state.model].name}` : state.subject === "battery" ? "our inverter batteries" : state.subject === "inverter" ? "our inverters" : state.subject === "erickshaw" ? "e-rickshaw batteries" : undefined;
  if (item) return reply(`${facts.price} Ask on WhatsApp and our team will send today's price for ${item}.`, [wa("Ask the price on WhatsApp"), call]);
  if (isVehicle(state.subject)) {
    state.asked = "vehicle";
    return reply(`${facts.price} Send the make, model and year on WhatsApp and our team will tell you the battery and today's price.`, [wa("Ask the price on WhatsApp"), call]);
  }
  if (state.subject === "industrial") return reply(`${facts.price} Send the Ah, the quantity and the city, and our team will quote.`, [wa("Ask the price on WhatsApp"), call]);
  state.asked = "product";
  return reply(`${facts.price} Our team will tell you on WhatsApp. Which battery do you need?`, [wa("Ask the price on WhatsApp")], useChips);
}

function warranty(state: State): ChatResult {
  state.topic = "warranty";
  if (state.subject === "battery" || state.subject === "inverter") return say("homeWarranty", [wa("Ask on WhatsApp")]);
  if (state.subject === "charger") return say("chargerWarranty");
  if (state.subject === "erickshaw") return reply("It depends on the brand, so ask our team before you buy.", [wa("Ask on WhatsApp")]);
  if (state.subject === "industrial")
    return state.model === "san100"
      ? reply("The SAN 100 has 24 months of warranty.", [page("SAN 100 details", "/products/tbs-san-cell")])
      : reply("The SAN 100 has 24 months. For other sizes, ask our team to confirm it in the quote.", [wa("Ask on WhatsApp")]);
  if (isVehicle(state.subject)) return say("vehicleWarranty", [], ["Gold or Silver?", "Claim my warranty"]);
  state.asked = "product";
  return say("allWarranty", [], ["Claim my warranty", "What isn't covered?"]);
}

function series(state: State): ChatResult {
  state.topic = "series";
  if (state.subject === "battery" || state.subject === "inverter") return say("seriesHome", [], [], ["150ah", "150ah-short", "225ah"]);
  if (isVehicle(state.subject) && state.subject !== "car") {
    if (state.vehicleKnown) return reply("For heavier work take Gold, with 36 months of warranty. Silver has 24 and costs less.", [wa("Ask the price on WhatsApp")]);
    return askVehicle(state, state.subject, `For heavier work take Gold, with 36 months of warranty. Silver has 24. `);
  }
  return say("goldSilver", [], ["Which battery fits my car?", "Find a dealer near me"]);
}

function size(state: State, message: Say): ChatResult {
  state.topic = "size";
  const short = "I don't have the short battery's exact size and weight here. Our team can measure it for you.";
  if (state.model === "150ah-short") return reply(short, [wa("Ask on WhatsApp")]);
  if (state.model === "150ah") return reply("The 150 Ah tall is 510 x 190 x 470 mm and weighs 55 kg filled.");
  if (state.model === "225ah") return reply("The 225 Ah is 510 x 190 x 470 mm and weighs 65 kg filled.");
  if (state.model === "880va") return reply("The Vijeta 880 VA is 260 x 310 x 150 mm.");
  if (state.model === "950q") return reply("The Micromax 950Q is 305 x 300 x 150 mm.");
  if (state.subject === "inverter") return reply("The Vijeta 880 VA is 260 x 310 x 150 mm, and the Micromax 950Q is 305 x 300 x 150 mm.");
  if (state.subject === "charger") return reply("It weighs 22 kg. The cabinet is 410 x 450 x 310 mm or 400 x 555 x 310 mm.");
  if (state.subject === "erickshaw") return reply("The 12 V, 100 Ah e-rickshaw battery is 410 x 175 x 270 mm.");
  const cell = sanSizes.find((row) => row.ah === state.ah);
  if (state.subject === "industrial") {
    return cell ? reply(`The ${cell.ah} Ah cell weighs ${cell.weight} kg filled and is ${cell.size}.`) : reply("It depends on the Ah. Every size from 100 to 600 Ah is in our chart.", [page("Full size chart", "/products/tbs-san-cell")]);
  }
  if (isVehicle(state.subject)) return askVehicle(state, state.subject, "It depends on the vehicle. ");
  if (state.subject === "battery" || message.has("tall|short|weight")) {
    return reply("The tall battery is 510 x 190 x 470 mm. Filled, the 150 Ah weighs 55 kg and the 225 Ah weighs 65 kg. For the short one, ask our team.", [], [], ["150ah", "225ah"]);
  }
  state.asked = "product";
  return reply("Which battery do you want the size of?", [], useChips);
}

function backup(state: State): ChatResult {
  state.topic = "backup";
  state.asked = "load";
  if (isHomeBattery(state.model)) return reply(`The ${products[state.model].name} gives about ${hoursAt300[state.model]} hours at 300 W. How many watts will you run?`, [], loadChips, [state.model]);
  return reply("At a 300 W load, about 3 hours on our 150 Ah battery and about 5 on the 225 Ah. How many watts will you run?", [], loadChips, ["150ah", "225ah"]);
}

function bigger(state: State, up: boolean): ChatResult | undefined {
  if (state.subject === "industrial") {
    const from = state.ah ?? (up ? 100 : 200);
    const next = up ? sanSizes.find((row) => row.ah >= (from < 200 ? 200 : from + 100)) : sanSizes.findLast((row) => row.ah < from);
    if (next) return cellAnswer(state, next.ah);
    return up ? cellAnswer(state, 1001) : reply("100 Ah is the smallest cell we list.");
  }
  if (state.subject === "inverter") return up || state.model === "950q" ? modelAnswer(state, up ? "950q" : "880va") : reply("The 880 VA is the smaller of the two we list.");
  if (state.subject === "battery") {
    if (up && state.model === "225ah") return reply("225 Ah is the biggest home battery we list. For more backup, our team can size a bank with more batteries.", [wa()]);
    return modelAnswer(state, up ? "225ah" : state.model === "225ah" ? "150ah" : "150ah-short");
  }
  return undefined;
}

function about(state: State, subject: Subject): ChatResult {
  switch (subject) {
    case "bike":
      return say("bike", [], ["Car or SUV", "Auto rickshaw"]);
    case "erickshaw":
      state.asked = "requirement";
      return say("eRickshaw", [wa("Ask brand and price")]);
    case "rickshaw":
      return askVehicle(state, "rickshaw", "Yes, we make compact batteries for auto rickshaws, and supply 100 Ah ones for e-rickshaws. ");
    case "car":
    case "tractor":
    case "truck":
      return askVehicle(state, subject);
    case "charger":
      return modelAnswer(state, "charger");
    case "inverter":
      return state.model ? modelAnswer(state, state.model) : reply("We have two. The Vijeta 880 VA runs up to 680 W and charges from the mains. The Micromax 950Q runs up to 760 W and also takes solar panels. Will you use solar?", [], ["Mains only", "I have solar panels", "I need a battery too"], ["880va", "950q"]);
    case "battery":
      if (state.model) return modelAnswer(state, state.model);
      state.asked = "load";
      return reply("Three tubular batteries fit a home inverter. How many watts do you want to keep running?", [], loadChips, ["150ah", "150ah-short", "225ah"]);
    case "industrial":
      state.asked = "requirement";
      return reply("For industry we make 2 V tubular cells in clear cases, from 100 to 1000 Ah. What bank voltage and Ah do you need?", [], ["100 Ah", "200 Ah", "300 Ah", "We have a tender"], ["san100", "san200"]);
  }
}

/* ---------- The conversation ---------- */

const CITIES = "indore|bhopal|ujjain|dewas|jabalpur|gwalior|ratlam|raipur|bilaspur|nagpur|pune|mumbai|delhi|jaipur|kota|ahmedabad|surat|vadodara|patna|khandwa|khargone|dhar|mandsaur|neemuch|sagar|satna|rewa|bhilai|durg|udaipur|lucknow";

function respond(message: string, state: State): ChatResult {
  const m = parse(message);
  const { has, text, count } = m;
  const asked = state.asked;
  const topic = state.topic;
  state.asked = undefined;

  // Emergencies first.
  if (has("acid|tezab|electrolyte|battery water") && has("skin|hand|hands|eye|eyes|haath|aankh|body|face|clothes|burn|burnt|burning|jal|fell|swallowed|drank"))
    return say("acidContact", [call]);

  // Pleasantries.
  if (count <= 4) {
    if (has("thanks|thank you|thank u|badhiya|great|good|nice|perfect")) return reply("You're welcome. Anything else?");
    if (has("bye|goodbye|see you|alvida|thats all|nothing else|end chat")) return reply("Thanks for stopping by. This chat stays here while you're on the site.");
    if (has("how are you|how r u|kaise ho|kaise hain|kya haal")) return reply("All good here, thanks. What do you need a battery for?", [], useChips);
    if (has("hi|hii|hello|hey|namaste|namaskar|hlo|good morning|good evening|good afternoon|start") && !subjectOf(m) && !has("price|warranty|dealer|battery")) return reply("Hello. What do you need a battery for?", [], useChips);
    if (has("sorry|maaf") && count <= 2) return reply("No problem. What do you need?", [], useChips);
  }
  if (count <= 2 && /^ (?:ok|okay|k|hmm|accha|acha|achha|thik|theek|fine|sure|yes|haan|han|ji|no|nahi|nope)(?: (?:ok|hai|ji|thanks|fine))? $/.test(text)) {
    if (/ (?:no|nahi|nope) /.test(text)) return reply("No problem. If something comes up, ask here or on WhatsApp.");
    state.asked = asked;
    if (asked === "vehicle") return reply("Which make, model and year is it?");
    if (asked === "load") return reply("How many watts do you want to run? Add up the watts printed on each appliance.", [], loadChips);
    if (asked === "dealerCity" || asked === "dealershipCity") return reply("Which city are you in?");
    return reply("What else can I help with?", [], ["Find a dealer near me", "Claim my warranty", "Whom do I contact?"]);
  }

  // Who is this?
  if (has("robot|bot|are you ai|are you human|are you real|real person|your name|who are you|kaun ho|aap kaun|tum kaun|who am i talking to")) return say("assistant", [wa("Message a person"), call]);
  if (has("useless|stupid|idiot|pagal|bakwas|bekar|nonsense|not helpful|wrong answer|galat|samajh nahi|dont understand|not understanding|bewakoof|chutiya|fuck"))
    return reply(`Sorry, that wasn't much help. Our team will sort it out on ${site.phonePrimaryLabel}.`, [wa("Message a person"), call]);
  if (has("what can you do|what do you do|how can you help|kya kar sakte ho|help|help me|madad") && count <= 5) return reply("I can help you choose a battery or inverter, work out backup time, explain the warranty or reach a dealer. Where shall we start?", [], useChips);

  // What are they talking about?
  const subject = subjectOf(m);
  const model = modelOf(m, subject ?? state.subject);
  // "2 V" or "300 Ah" said about an industrial bank stays about the bank.
  const ahMatch = text.match(/ (\d{2,4}) ah /);
  const cellMatch = text.match(/ (?:san|opzs|tbs) (\d{3,4}) /);
  const ah = ahMatch || cellMatch ? Number((ahMatch ?? cellMatch)?.[1]) : undefined;
  const stayIndustrial = state.subject === "industrial" && ah !== undefined && (!subject || subject === "battery") && !has("inverter|home|tubular");
  const changed = !stayIndustrial && !!subject && subject !== state.subject;
  if (changed) {
    state.vehicleKnown = false;
    state.subject = subject;
    state.model = model;
    state.ah = undefined;
  } else if (model && !stayIndustrial) {
    state.model = model;
  }
  if (has("san 100")) state.model = "san100";
  if (has("san 200")) state.model = "san200";

  if (subject === "bike" || (has("bike") && !subject)) return say("bike", [], ["Car or SUV", "Auto rickshaw"]);
  if (has("lithium|lifepo|li ion|lithium ion")) return say("lithium", [], [], ["150ah", "225ah"]);
  if (has("joke|weather|mausam|cricket|movie|song|news|prime minister|president|modi|recipe|homework|poem|ipl|score|stock market|bitcoin|love you|girlfriend")) {
    return say("offTopic", [], useChips);
  }

  // Trouble with a battery they have.
  const dealerTrouble = has("dealer|shop|dukan|claim") && has("not listening|refuse|refused|refusing|refuses|reject|rejected|denied|not helping|not responding|nahi sun|nahi sun raha|mana|mana kar|mana kar raha|ignoring|not giving|nahi de raha|cheat|cheated|fraud");
  if (dealerTrouble) return say("dealerProblem", [wa("Send it on WhatsApp"), call]);
  if (has("leak|leaking|leakage|overheating|overheat|too hot|very hot|garam|burning smell|swollen|bulge|bulging|phool|phool gayi|smoke|burst|phat|fire|aag")) return say("leak", [call, wa("Send a photo")]);
  if (has("dead|died|dying|dies|not working|not charging|nahi chal|nahi chal rahi|charge nahi|kharab|faulty|defective|defect|complaint|complain|shikayat|problem|band ho gayi|band ho|drain|draining|drains|beep|beeping|beeps|error|alarm|low backup|less backup|backup kam|kam chal|not starting|start nahi|not holding|isnt holding|doesnt hold|issue") && !has("cover|covered|covers")) {
    if (state.subject === "inverter" || state.subject === "charger") return say("repair", [call, wa("Tell our team")]);
    const home = state.subject === "battery";
    const check = home ? "First check that the terminals are clean and tight and the water is up to the mark." : "First check that the terminals are clean and tight.";
    return reply(`Sorry about that. ${check} If it's still under warranty, take it with the invoice and warranty card to the dealer you bought it from, and they'll test it.`, [wa("Tell our team"), call], ["The dealer isn't helping", "I lost my bill", "What isn't covered?"]);
  }
  if (has("dealer isnt helping|isnt helping|dealer nahi")) return say("dealerProblem", [wa("Send it on WhatsApp"), call]);

  if (has("repair|service centre|service center|servicing|technician|mechanic")) return say("repair", [call, wa("Tell our team")]);
  if (has("bought|purchased|kharidi thi|kharida tha") && has("help|madad|question")) return reply("Of course. What's the trouble with it?", [], ["It isn't holding charge", "Claim my warranty", "I lost my bill"]);

  // Warranty paperwork.
  if (has("bill|invoice|receipt|warranty card") && has("lost|lose|no|nahi|without|missing|kho|gum|bina|dont have")) return say("lostBill", [wa("Send the serial number")]);
  if (has("not covered|isnt covered|isn t covered|not cover|doesnt cover|exclusions|void|excluded")) return say("notCovered", [page("Warranty page", "/warranty")]);
  if (has("serial|serial number|serial no|batch number")) return say("serial");
  if (has("claim|claims|replacement|replace under")) return say("claim", [page("How to claim", "/warranty")], ["I lost my bill", "What isn't covered?"]);
  if (has("covered|cover|covers") && !has("cover size")) return reply(`Manufacturing defects, for the full warranty term. ${facts.notCovered.replace(" Manufacturing defects are covered.", "")}`, [page("Warranty page", "/warranty")]);

  // Trade.
  if (has("dealership|dealer ship|distributor|distributorship|franchise|agency|dealer margin|dealer support|sell your|sell vijeta|dealer ban|dealer banna|dealer banana|dealer kaise|new dealer") || (has("dealer") && has("become|be a|banna|banana|apply|join"))) {
    state.asked = "dealershipCity";
    return say("dealership", [page("Dealer enquiry form", "/dealership#enquiry")]);
  }
  if (has("gem|gem portal")) return say("gem", [wa()]);
  if (has("tender|tenders|government|govt|sarkari|department|psu|bid")) return say("tenders", [wa()]);
  if (has("minimum order|moq|minimum quantity")) return say("minimum", [wa()]);
  if (has("custom|customised|customized|special size")) return say("custom", [wa()]);
  if (has("amc|maintenance contract|service contract")) return say("amc", [wa()]);
  if (state.subject !== "industrial" && !has("w|ah|fan|fans|light|lights|v") && has("bulk|fleet|wholesale|\\d+ (?:pcs|pieces|piece|units|nos|trucks?|bus|cars?|battery|tractor)")) return say("bulk", [wa(), call]);

  // Buying.
  if (has("exchange|buyback|buy back|old battery|purani|purani battery|take back|scrap")) return has("dispose|disposal|throw|recycle") ? say("disposal") : say("exchange");
  if (has("dispose|disposal|throw|recycle|recycling")) return say("disposal");
  if (!has("warranty") && has("delivery|deliver|ship|shipping|courier|kab milega|kitne din|how many days|dispatch|transport")) return say("delivery", [wa("Ask on WhatsApp")]);
  if (has("online|cod|cash on delivery|amazon|flipkart|add to cart")) return say("online", [wa("Message our team")], ["Find a dealer near me"]);
  if (has("emi|payment|upi|credit|installment|gst")) return say("payment", [wa("Ask on WhatsApp"), call]);
  if (has("cheaper|sasti|less expensive")) return reply("For vehicles, Silver costs less than Gold. For anything else, our team will send both prices on WhatsApp.", [wa("Ask the price on WhatsApp")], ["Gold or Silver?"]);
  if (has("price|how much is|how much are|how much does it|how much for|kitne ki|kitne ka|kitna ka|kitna lagega|kitne me|kitna paisa|kitne paise|kitne rupaye|paisa|offer|rupees|rs")) return price(state);
  if (!has("for shop|for my shop|for a shop|for the shop|shop ke liye") && has("dealer|dealers|shop|store|showroom|dukan|near me|nearest|nearby|where to buy|where can i buy|kahan milega|kahan milegi|kahan se|kaha milegi|kaha milega|retailer")) {
    if (new RegExp(` (?:${CITIES}) `).test(text) || / (?:in|near|at) (?!me |my )\p{L}{3,}/u.test(text)) return reply("We don't publish a dealer list. Send this to our team and they'll reply with your nearest dealer's address.", [wa(), call]);
    state.asked = "dealerCity";
    return say("dealerNear");
  }

  // Reaching us.
  if (has("visit|plant visit|factory visit|see the factory|see your factory|factory tour")) return say("visit", [{ label: "Call the factory", href: `tel:${site.phones[1].tel}` }]);
  if (has("job|jobs|vacancy|hiring|career|naukri|internship")) return say("jobs", [call]);
  if (has("email|e mail|email id|mail id|gmail")) return say("email", [{ label: "Send an email", href: `mailto:${site.email}` }]);
  if (has("open on|opening hours|timing|timings|sunday|office hours|closing time|open today|khula|kab khulta")) return say("hours", [call]);
  if (has("call me|call back|callback|call me back")) return say("callback", [page("Contact page", "/contact"), call]);
  if (has("contact|phone|phone number|mobile number|number|whatsapp|call|talk to|speak to|baat|baat karni|helpline|customer care|sampark|toll free|human|agent")) return say("contact", [wa("Open WhatsApp"), call]);
  if (has("address|location|where are you|where is your|where is the factory|kahan hai|kaha hai|pata kya|pata batao|pata do|directions|map|located|head office")) return say("address", [page("Contact page", "/contact")]);

  // Care.
  if (has("acid|tezab") && has("add|put|fill|pour|dal|dalna|daal|daalna|dale|top up|mix|use")) return say("acidTopUp");
  if (has("paani|distilled|top up|topup|topping|water|dm water") && !has("inverter water")) return say("topUp");
  if (has("care|maintain|maintenance|tips|last longer|long life|battery life|sambhal")) return say("care", [page("More answers", "/faq")]);
  if (has("indoor|indoors|install|installation|where to keep|where should i keep|kahan rakhe|ventilation|cupboard|bedroom|safe")) return say("install");

  // The company.
  if (has("iso|isi|bis|certified|certificate|certification|standard|standards|1651|test report|test reports")) return say("standards", [page("How we test", "/technology")]);
  if (has("exide|amaron|luminous|okaya|livguard") && has("have|sell|stock|milegi|milta|rakhte|available")) return say("otherBrand", [wa("Ask on WhatsApp")]);
  if (has("exide|amaron|luminous|okaya|livguard|sf sonic|better than|why vijeta|why should i buy|other brands")) return say("versus", [], ["Gold or Silver?"]);
  if (has("owner|malik|founder|ceo|director|proprietor")) return say("owner", [page("About us", "/about")]);
  if (has("manufacture|manufacturer|manufacturing|make yourself|make batteries yourselves|make battery yourself|make battery yourselves|made in|where are they made|who makes|kahan banti|factory|how do you make|made")) return say("making", [page("How it's made", "/technology")]);
  if (has("since when|history|how old|established|kab se|how long have you|about company|about vijeta|about you|about us|company")) return say("history", [page("About us", "/about")]);
  if (has("clients|customers|who uses|who buys")) return say("clients");

  // Chargers and waveforms.
  if (state.subject === "charger") {
    if (has("auto|automatic|cut off|cutoff|auto cut|switch off|shut off|turn off|band|manual|overcharge|overcharging|stop|stops|full|overnight|raat bhar")) return say("chargerManual", [], ["Will it charge a 12 V battery?"], ["charger"]);
    if (has("12 v|24 v|48 v|6 v|12|24|car|gaadi|inverter|tractor|truck|bike|home|lithium")) return say("chargerWrong", [wa("Ask about chargers")]);
  }
  if (has("sine|sine wave|pure sine|square wave|waveform|trapezoidal")) {
    state.subject = "inverter";
    return reply("The Micromax 950Q isn't pure sine wave, it's trapezoidal. For the Vijeta 880 VA, please ask our team.", [wa("Ask on WhatsApp")]);
  }
  if (has("c10|c20|c 10|c 20|what is ah|ah means|ah matlab|ah kya")) return say("rate");
  if (has("vrla|smf|sealed|flat plate|maintenance free") && !has("server|office")) return say("tubular");
  if (has("tubular") && has("what|kya|difference|vs|better|why")) return say("tubular", [], [], ["150ah", "225ah"]);

  // Comparing and following up.
  if (has("tall|short") && has("difference|vs|or|compare|better|which|ya|between|kaunsa|kaunsi")) {
    state.subject = "battery";
    state.model = undefined;
    return say("heightChoice", [], ["What about warranty?"], ["150ah", "150ah-short"]);
  }
  if (has("150|150 ah") && has("225|225 ah")) return say("homeChoice", [wa("Ask the price on WhatsApp")], ["How long at 500 W?"], ["150ah", "225ah"]);
  if (has("gold|silver|series")) return series(state);
  if (has("warranty")) return warranty(state);
  if (has("photo|dikhao|dikha do|show me")) {
    if (state.subject === "inverter") return reply("Here are both.", [], [], ["880va", "950q"]);
    if (state.subject === "industrial") return reply("Here are the SAN cells.", [], [], ["san100", "san200"]);
    if (state.subject === "charger") return reply("Here it is.", [], [], ["charger"]);
    return reply("Here are our home batteries. Everything else is on the products page.", [page("All products", "/products")], [], ["150ah", "150ah-short", "225ah"]);
  }
  if (has("size|weight|height|lambai|how big|how tall|kg|mm") && !has("w")) return size(state, m);
  if (!ah && has("bigger|biggest|larger|big one|badi|bada|badi wali|bade|next size|higher")) {
    const next = bigger(state, true);
    if (next) return next;
    if (count <= 6) return reply("Bigger than which one? Tell me what it's for and I'll show you.", [], useChips);
  }
  if (!ah && has("smaller|smallest|small one|choti|chota|choti wali|lower one")) {
    const next = bigger(state, false);
    if (next) return next;
  }

  // Industry.
  if (has("server|server room|data center|data centre|office ups|ups") && !has("home ups|home")) {
    state.subject = "industrial";
    state.asked = "requirement";
    return say("serverUps", [wa()]);
  }
  if (state.subject === "industrial" && ah) return cellAnswer(state, ah);
  if (has("san 100")) return cellAnswer(state, 100);
  if (has("san 200")) return cellAnswer(state, 200);
  if (has("solar") && has("industry|industrial")) return about(state, "industrial");
  if (ah && ah >= 300 && !isVehicle(state.subject)) return cellAnswer(state, ah);
  if (has("solar|panel|panels")) {
    if (state.subject === "inverter") return reply("The Micromax 950Q does. It charges from solar panels or mains, and you buy the panels and battery separately. The Vijeta 880 VA charges from the mains only.", [wa("Ask the price on WhatsApp")], ["Which battery goes with it?"], ["950q"]);
    return say("solar", [], ["It's for my home", "A bigger site"], ["950q"]);
  }
  if (has("bigger site")) return about(state, "industrial");
  if (has("mains only|only mains")) return modelAnswer(state, "880va");

  // Backup time and load.
  if (/ (?:light|bijli|power|current) (?:\S+ )?(?:jati|jaati|chali|gayi|cut|cuts|nahi)/.test(text)) {
    state.subject = "battery";
    return reply("Then you need home backup. Do you need the battery, the inverter or both?", [], ["Inverter battery", "Inverter", "Both"]);
  }
  if (has("saal|years|year|lifespan|life") && has("chalegi|chalega|last|lasts|life|lifespan")) return state.subject === "industrial" ? reply("Our OPzS cells give around 15 years in standby use.", [page("OPzS cells", "/products/opzs-tbs")]) : say("life", [], ["What about warranty?"]);
  const va = text.match(/ (\d{3,4}) va /);
  if (va && !["880", "950"].includes(va[1]) && has("battery")) {
    const rating = Number(va[1]);
    if (rating < 700 || rating > 1500) return reply(`Our inverter batteries are matched to 700 to 1500 VA. For ${rating} VA, ask our team.`, [wa()]);
    state.subject = "battery";
    state.asked = "load";
    const fits: ProductId[] = rating < 900 ? ["150ah", "150ah-short"] : rating <= 1100 ? ["150ah", "225ah"] : ["225ah"];
    return reply(rating < 900 ? `A 150 Ah suits ${rating} VA, in the tall or short case. It gives about 3 hours at 300 W.` : rating <= 1100 ? `Both the 150 Ah and the 225 Ah suit ${rating} VA. At 300 W that's about 3 hours or about 5. How many watts will you run?` : `The 225 Ah suits ${rating} VA. It gives about 5 hours at 300 W. How many watts will you run?`, [wa("Ask the price on WhatsApp")], rating < 900 ? ["Tall or short?"] : loadChips, fits);
  }
  const watts = text.match(/ (\d{2,5}) w /);
  const kilowatts = text.match(/ (\d{1,2}) kw /);
  const hoursMatch = text.match(/ (\d{1,2}) (?:hours|ghante|h) /);
  const hours = hoursMatch ? Number(hoursMatch[1]) : undefined;
  const bareNumber = asked === "load" && !ah ? text.match(/^ (?:about |around )?(\d{2,5}) $/) : null;
  const load = watts ?? bareNumber;
  if (load || kilowatts) {
    const value = load ? Number(load[1]) : Number(kilowatts?.[1]) * 1000;
    if (!isVehicle(state.subject) && state.subject !== "industrial") return loadAnswer(state, value, hours);
  }
  if (hours && state.load && (state.subject === "battery" || state.subject === "inverter")) return loadAnswer(state, state.load, hours);
  if (has("dont know my load|dont know|pata nahi|not sure") && asked === "vehicle") return say("unknownVehicle", [wa("Send a photo")]);
  if (has("dont know my load|dont know|pata nahi|not sure") && (asked === "load" || has("load"))) {
    state.asked = "load";
    return reply("No problem. Send our team a list of what you want to keep on, like fans, lights and TV, and they'll work it out. As a guide, 300 W runs about 3 hours on the 150 Ah and 5 on the 225 Ah.", [wa("Send my list")], [], ["150ah", "225ah"]);
  }
  if (has("fan|fans|light|lights|bulb|tv|fridge|cooler|wifi|pankha|ac chalega|appliances|load")) {
    state.subject ??= "battery";
    state.asked = "load";
    return reply("What's that in watts? It's printed on each appliance, so add them up. As a guide, 300 W runs about 3 hours on our 150 Ah battery and about 5 on the 225 Ah.", [wa("Send my list")], loadChips);
  }
  if (has("ghante|hours|backup|kitni der|how long|chalegi|chalega|run") && !isVehicle(state.subject) && !has("home backup")) {
    if (state.subject === "industrial") {
      state.asked = "requirement";
      return reply("It depends on the load and the size of the bank. Send the load, the bank voltage and the hours you need, and our team will size it.", [wa()]);
    }
    if (state.subject === "erickshaw") return reply("That depends on the vehicle and the load it carries. Our team can tell you what to expect.", [wa("Ask on WhatsApp")]);
    state.subject ??= "battery";
    return backup(state);
  }

  // Home set-ups.
  if (has("home backup") || (/^ (?:its )?(?:for )?(?:my )?(?:home|ghar)(?: ke liye)? $/.test(text))) {
    state.subject = "battery";
    return reply("Do you need the battery, the inverter or both?", [], ["Inverter battery", "Inverter", "Both"]);
  }
  if (/^ both $/.test(text) || (state.subject === "inverter" && !changed && has("battery")) || has("inverter with battery|inverter and battery|inverter aur battery|inverter battery set|combo")) {
    state.subject = "battery";
    state.model = undefined;
    state.asked = "load";
    return reply("The usual home set is our 880 VA inverter with one 150 Ah battery. It runs up to 680 W, and lasts about 3 hours at 300 W. How many watts will you run?", [wa("Ask the price on WhatsApp")], loadChips, ["880va", "150ah"]);
  }

  // Something came up earlier, now about another product: "and for a tractor?"
  if ((changed || model) && topic && (asked === "product" || has("what about|how about|and|for|aur"))) {
    if (topic === "price") return price(state);
    if (topic === "warranty") return warranty(state);
    if (topic === "series" && isVehicle(state.subject)) return series(state);
    if (topic === "size") return size(state, m);
  }

  // Answers to what we just asked.
  const named = has(`${CARS}|${TRACTORS}|${TRUCKS}`);
  if (isVehicle(state.subject) && (named || (asked === "vehicle" && !changed && !has("battery|chahiye")))) {
    state.vehicleKnown = true;
    return vehicleReady(state.subject, text);
  }

  // A size on its own.
  if (ah && !model && state.subject !== "erickshaw") {
    if (state.subject === "battery" || state.subject === "inverter") return reply(`Our inverter batteries come in 150 Ah and 225 Ah, not ${ah}. The 150 gives about 3 hours at 300 W, the 225 about 5.`, [], ["How long at 500 W?"], ["150ah", "225ah"]);
    return reply(`What's the ${ah} Ah battery for?`, [], ["Home backup", "E-rickshaw", "Industry or solar"]);
  }

  if (subject && !stayIndustrial) return about(state, subject);
  if (model) return modelAnswer(state, model);

  if (!subject && asked === "dealerCity") return reply("Thanks. Send this to our team and they'll reply with the nearest dealer's address.", [wa(), call]);
  if (!subject && asked === "dealershipCity") return reply("Thanks. Tell us what you sell now and roughly how much a month, and our team will talk territory and stock.", [wa(), page("Dealer enquiry form", "/dealership#enquiry")]);
  if (!subject && asked === "requirement") return reply("Good. Send this to our team and they'll come back with the right size and a quote.", [wa(), call]);

  if (has("products|product|range|catalogue|catalog|what do you sell|what do you make|kya milta|list")) return reply("Batteries for cars, tractors, rickshaws and trucks, inverters and inverter batteries for homes, 2 V cells for industry, and a charger. Which one are you after?", [page("All products", "/products")], useChips);
  if (has("battery for|ke liye battery") && !has("battery for (?:me|my|a|the|us) *")) return reply("I don't have that one listed. Our team can tell you whether we make it. Send the voltage, the Ah and what it runs.", [wa(), call]);
  if (has("battery|kaunsi|kaunsa|buy|need|want|chahiye|lena hai|suggest|recommend|kharidna")) return reply("Sure. What is it for?", [], useChips);

  return reply("I'm not sure about that one. Our team will know, and your question goes along with the message. Or pick something I can help with.", [wa("Ask on WhatsApp"), call], ["Choose a battery", "Claim my warranty", "Find a dealer near me"]);
}

export type ChatTurn = { role: "user" | "assistant"; content: string };

export function answer(message: string, history: ChatTurn[] = []): ChatResult {
  const state: State = {};
  for (const turn of history) if (turn.role === "user") respond(turn.content, state);
  return respond(message, state);
}
