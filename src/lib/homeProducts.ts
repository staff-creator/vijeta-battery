/**
 * The home range, from the client's own product sheet ("Final details").
 * Only facts marked ready there are listed. "Ask us" stands where the sheet
 * still has a gap; warranty and prices stay out until the client confirms them.
 * Photos come only from the client's "Vijeta product photos" folder.
 */
export type HomeModel = {
  id: string;
  name: string;
  /** Short line for menus and cards. */
  summary: string;
  pick: string;
  photo: HomePhoto;
};

/** Cut-outs sit on white; the rest are ordinary photos that fill their frame. */
export type HomePhoto = { src: string; alt: string; caption?: string; cutout: boolean };

export type HomeFamily = {
  slug: "inverter-batteries" | "home-inverters";
  name: string;
  intro: string;
  hero: HomePhoto;
  closeUps: HomePhoto[];
  chooseTitle: string;
  models: HomeModel[];
  specs: string[][];
  shared: string[];
  care: string[];
};

const cutout = (name: string, alt: string, caption?: string): HomePhoto => ({ src: `/products/${name}.webp`, alt, caption, cutout: true });
/** Straight, front-on cut-outs with a clear background, shared with the home page. */
const front = (name: string, alt: string): HomePhoto => ({ src: `/home/range/${name}.webp`, alt, cutout: true });
const full = (name: string, alt: string, caption?: string): HomePhoto => ({ ...cutout(name, alt, caption), cutout: false });

export const homeFamilies: HomeFamily[] = [
  {
    slug: "inverter-batteries",
    name: "Inverter batteries",
    intro: "Three 12 V tubular batteries for home UPS and inverters. Pick by how long the power must last and how much height you have.",
    hero: full("battery-150-short-outdoor", "A Vijeta 150 Ah short tubular battery outside the factory"),
    closeUps: [
      full("battery-150-tall-top", "Blue lid of the tall battery with six float indicators in a row, vent caps and red and black terminals", "Tall: six floats in one row"),
      cutout("battery-150-tall-side", "Side of the tall battery with its rope handle and L-type terminals", "Tall: rope handles"),
      cutout("battery-150-short-side", "Side of the short battery with its blue clip handle and six float indicators in two rows", "Short: clip handles, floats in two rows"),
    ],
    chooseTitle: "Which one do you need?",
    models: [
      { id: "150ah", name: "150 Ah tall", summary: "About 3 hours at 300 W", pick: "For a 700 to 1100 VA inverter. It works best with an 880 or 900 VA one.", photo: front("tall-150", "Vijeta 150 Ah tall tubular battery, front") },
      { id: "150ah-short", name: "150 Ah short", summary: "Same backup, less height", pick: "The same backup in a lower case, for places where height is limited.", photo: front("short-150", "Vijeta 150 Ah short tubular battery, front") },
      { id: "225ah", name: "225 Ah tall", summary: "About 5 hours at 300 W", pick: "For a 900 to 1500 VA inverter, or longer power cuts. It comes in the same case as the 150 Ah tall.", photo: front("tall-225", "Front of the Vijeta tall tubular battery, the case the 225 Ah comes in") },
    ],
    specs: [
      ["Backup at 300 W", "About 3 hours", "About 3 hours", "About 5 hours"],
      ["Inverter size", "700 to 1100 VA", "700 to 1100 VA", "900 to 1500 VA"],
      ["Size (L x W x H)", "510 x 190 x 470 mm", "Ask us", "510 x 190 x 470 mm"],
      ["Weight, filled", "55 kg", "Ask us", "65 kg"],
      ["Electrolyte", "20 L", "Ask us", "18 L"],
      ["Float indicators", "6, in one row", "6, in two rows", "6, in one row"],
      ["Handles", "Rope", "Blue side clips", "Rope"],
    ],
    shared: [
      "12 V tubular, lead acid",
      "Float indicators show the water level without opening the caps",
      "White PPCP container with a blue lid and vent caps",
      "L-type terminals",
    ],
    care: [
      "Keep it upright in a ventilated place",
      "Top up with distilled water only",
      "Charge it if it sits idle for more than 30 days",
      "It contains sulphuric acid, which can cause severe burns. Keep it away from fire, sparks and children",
    ],
  },
  {
    slug: "home-inverters",
    name: "Home inverters",
    intro: "Two home UPS inverters that keep lights, fans and small appliances on when the power goes. One can also charge from solar panels.",
    hero: front("inverter-880", "Front of the Vijeta 880 VA digital home UPS with its five status lights and on/off switch"),
    closeUps: [],
    chooseTitle: "Mains only, or solar too?",
    models: [
      { id: "880va", name: "Vijeta 880 VA", summary: "680 W, one battery", pick: "Runs on one 12 V, 150 Ah tubular battery. That gives about 3 hours at a 300 W load.", photo: front("inverter-880", "Front of the Vijeta 880 VA home UPS") },
      { id: "950q", name: "Micromax 950Q", summary: "760 W, solar or mains", pick: "A Microlyte solar home UPS by Micromax Energy, which we also supply. Panels and battery are not included.", photo: front("inverter-950q", "Micromax Microlyte 950Q solar home UPS, grey with an orange border") },
    ],
    specs: [
      ["Power", "880 VA / 680 W", "950 VA / 760 W"],
      ["Charges from", "Mains", "Solar or mains"],
      ["Battery", "One 12 V, 150 Ah tubular", "Ask us"],
      ["Charging current", "10 to 14 A", "11 or 14 A, you choose"],
      ["Output", "230 V, 3.8 A, 50 Hz", "220 V, single phase"],
      ["Waveform", "Ask us", "Trapezoidal, not pure sine"],
      ["Switches to battery in", "Less than 20 ms", "Less than 15 ms"],
      ["Protection", "Overload, short circuit, low battery, deep discharge, reverse polarity", "Overload, with auto reset"],
      ["Status lights", "5", "7"],
      ["Size", "260 x 310 x 150 mm", "305 x 300 x 150 mm"],
    ],
    shared: [],
    care: [
      "Connect the battery with the right polarity",
      "Keep it away from water and children",
      "Don't open the cover. There is a risk of electric shock",
    ],
  },
];

export const getHomeFamily = (slug: HomeFamily["slug"]) => homeFamilies.find((family) => family.slug === slug)!;
