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

/** The opening screen: a plain hello and a few things people come for. */
export const welcome = "Hi, welcome to Vijeta Batteries. How can I help you today?";
export const starters = ["Help me choose a battery", "Warranty", "Find a dealer", "Talk to your team"];

/** Choices offered once someone says they want a battery. */
export const uses: string[] = [
  "Car or SUV",
  "Tractor",
  "Auto rickshaw",
  "Truck or bus",
  "Home backup",
  "Industry or solar",
];
