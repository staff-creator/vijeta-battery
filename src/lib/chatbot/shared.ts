/** What the browser and the server both need. Keep it small: the panel ships it. */
export type ChatLink = { label: string; href: string };

export type ChatProduct = {
  name: string;
  line: string;
  href: string;
  photo: string;
  /** Cut-outs sit on the tile; ordinary photos fill it. */
  cutout: boolean;
};

export type ChatResult = {
  reply: string;
  links?: ChatLink[];
  products?: ChatProduct[];
  /** Quick replies. Tapping one sends exactly this text. */
  chips?: string[];
};

export const greeting = "Hello. What do you need a battery for?";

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
