/** What the browser and the server both need. Keep it small: the panel ships it. */
export type ChatLink = { label: string; href: string };

export type ChatProduct = {
  name: string;
  line: string;
  /** Left out when the product has no page of its own. */
  href?: string;
  photo?: string;
  /** Cut-outs sit on the tile; ordinary photos fill it. */
  cutout?: boolean;
  /** Shown in the chat itself, label then value. */
  specs?: string[][];
  note?: string;
};

export type ChatResult = {
  reply: string;
  links?: ChatLink[];
  products?: ChatProduct[];
  /** Quick replies. Tapping one sends exactly this text. */
  chips?: string[];
};

export const greeting = "Hello. What do you need a battery for?";

/** The opening screen. */
export const welcome = "Hi, I'm Vijeta's AI assistant. Tell me your vehicle, your inverter or how many watts you run, and I'll bring up the battery with its size, backup and warranty.";
export const starters = ["Battery for my Bolero", "Compare 150 Ah and 225 Ah", "I run 300 W at home", "Gold or Silver?"];

/** First choices, asked again whenever someone just says "I need a battery". */
export const uses = [
  { label: "Car or SUV", photo: "/finder/car-suv.webp" },
  { label: "Tractor", photo: "/finder/tractor.webp" },
  { label: "Auto rickshaw", photo: "/finder/auto-rickshaw.webp" },
  { label: "Truck or bus", photo: "/finder/commercial.webp" },
  { label: "Home backup", photo: "/finder/tall-battery.webp" },
  { label: "Industry or solar", photo: "/finder/san-cell.webp" },
] as const;

export const otherQuestions = ["Claim my warranty", "Find a dealer near me", "Become a dealer"];
