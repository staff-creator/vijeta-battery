/**
 * Heritage content layer.
 *
 * Every factual line here comes from the live vijetabattery.in site, the
 * existing project data, or the family's own brief. No founder name, licence
 * number, GeM seller ID, capacity figure or approval date is invented.
 * Where a tender needs a number we do not hold, the copy asks for the tender
 * line and promises a per-item confirmation instead of guessing.
 */

export const narrative =
  "In 1988 a family workshop in Madhya Pradesh began making accumulators and torches. In 2000 it moved into lead-acid batteries and chargers, and brought casting, pasting, assembly and testing under one roof at Vijeta Accumulators and New Technologies. Nearly four decades later the same family runs the plant, the same rule still applies, and the floor supplies power utilities, PSUs and departments across six states through open tenders.";

export const homeHero = {
  eyebrow: "Lead-acid battery manufacturers · Since 1988",
  headline: ["Powering India's", "essential services", "since 1988."],
  intro:
    "A family-run maker of inverter, automotive and industrial lead-acid batteries. For nearly four decades, departments and fleets across India have trusted the plant at Vijeta Accumulators and New Technologies to keep their power on.",
  primary: { label: "Send a tender enquiry", href: "/government-supply#tender-desk" },
  secondary: { label: "Explore products", href: "/products" },
  seal: "Est. 1988",
  trust: [
    "Family-run since 1988",
    "IS 1651 processes",
    "100% load-tested",
    "Gold 36 / Silver 24 months",
  ],
};

export type NumberStat = {
  value: number;
  suffix?: string;
  label: string;
  note: string;
  raw?: boolean;
};

export const numbers: NumberStat[] = [
  {
    value: 1988,
    suffix: "",
    label: "Year the workshop opened",
    note: "Accumulators and torches, before batteries.",
    raw: true,
  },
  {
    value: 100,
    suffix: "%",
    label: "Units load-tested",
    note: "Every battery, before it leaves the floor.",
  },
  {
    value: 6,
    suffix: "",
    label: "States supplied",
    note: "Through open tenders and institutional orders.",
  },
  {
    value: 36,
    suffix: " mo",
    label: "Gold series cover",
    note: "Silver carries 24 months.",
  },
];

export const legacyTeaser = {
  eyebrow: "Our story in thirty seconds",
  title: "It started with one workshop and one promise.",
  body: [
    "In 1988 the family opened a small unit in Madhya Pradesh with a simple rule: a battery must deliver exactly what its label promises, for as long as it promises.",
    "Nearly four decades later the next generation runs the plant. The machines are newer, the lab is bigger and the tenders are online, but the rule is still checked on every battery that leaves the floor.",
  ],
  timeline: [
    { year: "1988", label: "The workshop opens" },
    { year: "2000", label: "Lead-acid and chargers" },
    { year: "2010s", label: "Testing becomes the standard" },
    { year: "Today", label: "Six states, one rule" },
  ],
  link: { label: "Read the full story", href: "/about" },
};

export type Family = {
  tag: string;
  title: string;
  copy: string;
  href: string;
  meta: string;
};

export const families: Family[] = [
  {
    tag: "Home power",
    title: "Inverter & tubular",
    copy: "Tall tubular batteries for long power cuts and daily deep discharge. Built for homes, offices and institutions that cannot afford a dark hour.",
    href: "/products/inverter-batteries",
    meta: "Deep-cycle · low maintenance",
  },
  {
    tag: "Automotive",
    title: "Cars & SUVs",
    copy: "High-cranking starting power for petrol, diesel and CNG cars. Gold for heavier use, Silver for the everyday commute.",
    href: "/products",
    meta: "Gold 36 · Silver 24 months",
  },
  {
    tag: "Agriculture",
    title: "Tractor",
    copy: "High-torque cranking for cold dawns, long field hours and the vibration that comes with them.",
    href: "/products",
    meta: "Vibration-resistant build",
  },
  {
    tag: "Heavy duty",
    title: "Commercial & HCV",
    copy: "Trucks, buses and LCVs. Built for long hauls, rough roads and restart after restart.",
    href: "/products",
    meta: "Fleet and department supply",
  },
  {
    tag: "Industrial",
    title: "Stationary cells",
    copy: "Tubular cells and battery banks for substations, plants and critical standby power. OPzS, Plante and transparent SAN containers.",
    href: "/products/tbs-san-cell",
    meta: "IS 1651 processes",
  },
  {
    tag: "Storage",
    title: "Solar & off-grid",
    copy: "Deep-cycle storage for solar street lights, pumps and off-grid systems that cycle every day.",
    href: "/products",
    meta: "Daily charge-discharge",
  },
];

export const governmentTeaser = {
  eyebrow: "Government & institutional supply",
  title: "Built for tenders. Proven in the field.",
  body: "We supply through open tenders to state electricity boards, power utilities, PSUs, telecom operators and industrial plants. Batteries ship with test reports, warranty cards and the compliance documents your evaluation asks for.",
  points: [
    "Departments in six states supplied",
    "Central PSUs and state power utilities",
    "Test reports with every dispatched lot",
    "Buyback of old batteries where the tender allows",
  ],
  link: { label: "Government & tender supply", href: "#government" },
};

export const whyUs = [
  {
    title: "Family-owned since 1988",
    copy: "The people who own the plant are the people you speak to. No call centre in between.",
  },
  {
    title: "Made under one roof",
    copy: "Grid casting, paste mixing, assembly, formation and testing all happen at Vijeta Accumulators and New Technologies. Nothing is rebadged.",
  },
  {
    title: "Tender-ready paperwork",
    copy: "Test reports, warranty terms and past supply records are ready before the bid closes.",
  },
  {
    title: "Service after supply",
    copy: "Delivery, installation and warranty support through the dealer or directly with the plant.",
  },
];

export const plantTeaser = {
  eyebrow: "Inside the plant",
  title: "Made in our plant. Tested in our lab.",
  body: "Eight steps separate a lead ingot from a battery that carries our name. We control all eight, then test every unit before dispatch.",
  link: { label: "See the full process", href: "#plant" },
};

export const faqTeaser = {
  eyebrow: "Questions buyers ask",
  title: "The short answers, before you call.",
  items: [
    {
      q: "Do you supply through government tenders?",
      a: "Yes. A significant share of our business comes through open tenders with state electricity boards, power utilities and PSUs. Share the tender number and our desk will confirm fit and documentation.",
    },
    {
      q: "Which standards do your batteries meet?",
      a: "Industrial stationary cells are built to IS 1651, and our processes follow IS 1651 and ISO 9001. If your tender cites another standard, send the line item and we will confirm compliance and the matching test reports.",
    },
    {
      q: "What warranty do you offer?",
      a: "Gold series carries 36 months and Silver 24 months against manufacturing defects. Terms are printed on the warranty card and confirmed on the invoice.",
    },
    {
      q: "Do you buy back old batteries?",
      a: "Yes, where the tender allows it. Old units are collected at delivery and sent to authorised recyclers under the Battery Waste Management Rules.",
    },
  ],
  link: { label: "All questions", href: "/faq" },
};

export const closingCta = {
  eyebrow: "Tender or bulk requirement",
  title: "Send the specification. We will send the compliance.",
  body: "Share the tender number, the line items and the delivery location. Our desk confirms what we can meet and quotes against it, usually within one working day.",
  primary: { label: "Send a tender enquiry", href: "/contact" },
  secondary: { label: "WhatsApp the desk", href: "/contact" },
};

/* ------------------------------------------------------------------ */
/* The 1988 story                                                      */
/* ------------------------------------------------------------------ */

export type Chapter = {
  year: string;
  kicker: string;
  title: string;
  body: string;
  proof: string;
  image: string;
  alt: string;
};

export const chapters: Chapter[] = [
  {
    year: "1988",
    kicker: "Chapter one",
    title: "The first workshop",
    body: "The family opens a small manufacturing unit in Madhya Pradesh. The first products are accumulators and torches, assembled by hand and checked one by one before they leave.",
    proof: "The business begins with electrical products, not batteries.",
    image: "/about-factory.png",
    alt: "The VIJETA manufacturing unit at Vijeta Accumulators and New Technologies",
  },
  {
    year: "1988–1999",
    kicker: "Chapter two",
    title: "A name by word of mouth",
    body: "Accumulators and torches move through dealers who come back for the same reason: the product does what the label says. The unit grows across the district without a single advertisement.",
    proof: "Eleven years of electrical manufacturing before the first battery.",
    image: "/hero-battery.jpg",
    alt: "An early VIJETA battery on the workshop bench",
  },
  {
    year: "2000",
    kicker: "Chapter three",
    title: "Into lead-acid",
    body: "India's power demand is climbing and the workshop moves into lead-acid batteries and chargers. The first battery lines are set up beside the existing electrical work.",
    proof: "Batteries and chargers join the product line in 2000.",
    image: "/products-hero-final.jpg",
    alt: "Lead-acid batteries on the VIJETA line",
  },
  {
    year: "2000s",
    kicker: "Chapter four",
    title: "One roof at Vijeta Accumulators and New Technologies",
    body: "Grid casting, paste mixing, cell assembly, formation charging and load testing are brought under one roof at the Vijeta Accumulators and New Technologies plant. Control over every stage replaces bought-in parts.",
    proof: "Five production stages, one address.",
    image: "/about-factory.png",
    alt: "The Vijeta Accumulators and New Technologies plant floor",
  },
  {
    year: "2010s",
    kicker: "Chapter five",
    title: "Testing becomes the standard",
    body: "Every unit is formation-charged, load-tested and inspected before dispatch. IS 1651 and ISO 9001 processes turn quality from a promise into a test report.",
    proof: "100% of units load-tested before dispatch.",
    image: "/hero-battery.jpg",
    alt: "Battery testing at the VIJETA plant",
  },
  {
    year: "Today",
    kicker: "Chapter six",
    title: "The next generation, same rule",
    body: "The second generation runs the plant. The tenders are online, the lab is bigger and the range covers cars, tractors, fleets and substations. The founder's rule has not moved.",
    proof: "Departments in six states supplied through open tenders.",
    image: "/applications/commercial.jpeg",
    alt: "VIJETA batteries ready for dispatch",
  },
];

export const unchanged = [
  {
    index: "01",
    title: "Honest ratings",
    copy: "Rated capacity is tested, not assumed. If the label says a number, the test report carries the same number.",
  },
  {
    index: "02",
    title: "Owner accountability",
    copy: "The people who own the plant are the people you speak to. No layer of call centre between the buyer and the floor.",
  },
  {
    index: "03",
    title: "On-time supply",
    copy: "A tender deadline is treated as non-negotiable. The delivery period we write in the bid is the period we hold to.",
  },
  {
    index: "04",
    title: "Responsible lead",
    copy: "Old batteries are taken back through the dealer and sent to authorised recyclers under the Battery Waste Management Rules.",
  },
];

/* ------------------------------------------------------------------ */
/* About page                                                          */
/* ------------------------------------------------------------------ */

export const aboutHero = {
  eyebrow: "Since 1988 · Vijeta Accumulators and New Technologies",
  line1: "Since 1988,",
  line2: "one standard.",
  body: "A family workshop in Madhya Pradesh became a lead-acid battery plant at Vijeta Accumulators and New Technologies. Nearly four decades later the same family runs it, and every unit still leaves the floor load-tested.",
  primary: { label: "Read the story", href: "#story" },
  secondary: { label: "Our manufacturing", href: "#plant" },
  facts: [
    { label: "Established", value: "1988" },
    { label: "Plant", value: "Vijeta Accumulators and New Technologies" },
    { label: "Testing", value: "100% load-tested" },
  ],
};

export const aboutIntro = {
  eyebrow: "About VIJETA",
  titleLead: "We are not new to power.",
  titleAccent: "We have been building it since 1988.",
  paragraphs: [
    "VIJETA began in a small Madhya Pradesh workshop, making accumulators and torches for dealers who could return anything that failed. That return counter set the rule the company still runs on: a product must deliver exactly what its label says, for as long as it says.",
    "The range has since grown into lead-acid batteries for homes, cars, tractors, trucks, telecom sites and industry, with chargers alongside and government tenders served direct from the plant. Casting, pasting, assembly, formation and testing still happen under one roof at Vijeta Accumulators and New Technologies — and every unit is load-tested before dispatch.",
  ],
  closing: "Different products. Same rule since 1988.",
  facts: [
    { value: "1988", label: "First workshop" },
    { value: "8", label: "Stages under one roof" },
    { value: "100%", label: "Units load-tested" },
  ],
};

export const origin = {
  eyebrow: "The beginning",
  title: "It started with accumulators, torches, and a return counter.",
  paragraphs: [
    "In 1988 the family opened a small workshop in Madhya Pradesh. It made accumulators and torches by hand and sold them through dealers, who could return anything that failed.",
    "That taught us the rule we still work to: a product should do what its label says, for as long as it says.",
    "In 2000 we moved into lead-acid batteries and chargers. Casting, pasting, assembly, formation and testing came under one roof at Vijeta Accumulators and New Technologies, so we could control every stage ourselves.",
  ],
  pullQuote: "A battery is judged on the morning it must start.",
  pullNote: "The rule on our floor, since 1988.",
  caption: "The VIJETA Accumulators unit at Indore, Madhya Pradesh.",
  badge: "1988",
  badgeNote: "The year the workshop opened",
};

export const timelineIntro = {
  eyebrow: "1988 → 2026",
  title: "The road from a workshop to a battery plant.",
  body: "Ten points on the line — the product, the material, the selling and the testing, in the order they happened.",
};

export type Milestone = {
  year: string;
  label: string;
  title: string;
  body: string;
  logo: string;
};

export const milestones: Milestone[] = [
  {
    year: "1988",
    label: "The beginning",
    title: "Accumulators and torches",
    body: "A small workshop opens in Madhya Pradesh. Every piece is checked by hand.",
    logo: "/timelinelogo/1988.png",
  },
  {
    year: "1994",
    label: "Selling",
    title: "Selling through dealers",
    body: "Sales go through local dealers, who can send back anything that fails.",
    logo: "/timelinelogo/1994.png",
  },
  {
    year: "2000",
    label: "Lead-acid",
    title: "Batteries and chargers",
    body: "The workshop moves into lead-acid batteries and chargers. Casting, paste and assembly come under one roof.",
    logo: "/timelinelogo/2000.png",
  },
  {
    year: "2005",
    label: "Material",
    title: "Lead cast in-house",
    body: "Grid casting and paste mixing move in-house, so alloy, grid thickness and cure stay under one roof.",
    logo: "/timelinelogo/2005.png",
  },
  {
    year: "2010",
    label: "Technology",
    title: "Plates built for Indian roads",
    body: "Denser grids and higher-purity lead alloy give more cranking power in summer heat and on cold mornings.",
    logo: "/timelinelogo/2010.png",
  },
  {
    year: "2016",
    label: "Quality",
    title: "Every battery gets tested",
    body: "Every unit is load-tested before dispatch, under IS 1651 and ISO 9001 processes, and a test report goes in the box.",
    logo: "/timelinelogo/2016.png",
  },
  {
    year: "2019",
    label: "Range",
    title: "A wider range",
    body: "The same plant builds for cars, tractors, trucks, rickshaws, inverters and industrial backup.",
    logo: "/timelinelogo/2019.png",
  },
  {
    year: "2021",
    label: "Two series",
    title: "Gold and Silver",
    body: "The range splits into two series: Gold with 36 months of cover and Silver with 24.",
    logo: "/timelinelogo/2021.png",
  },
  {
    year: "2023",
    label: "Tenders",
    title: "Into government supply",
    body: "We supply state power utilities, transmission and generation companies and central PSUs through tenders.",
    logo: "/timelinelogo/2023.png",
  },
  {
    year: "2026",
    label: "Today",
    title: "The next generation",
    body: "The second generation runs the plant, and the range goes from car batteries to cells for substations.",
    logo: "/timelinelogo/2026.png",
  },
];

export const ownerNote = {
  eyebrow: "The family",
  title: "The name on the door is the name on the floor.",
  paragraphs: [
    "VIJETA is made by the family company Vijeta Accumulators and New Technologies, which has run this plant since 1988. The people who own the plant are the people a buyer can call.",
    "The second generation now works in the business the founder built. The machines are newer and the lab is bigger, but the same family signs off on every battery that carries its name.",
  ],
  quote: "We do not sell a battery we would not put on our own vehicle.",
  quoteNote: "The family behind VIJETA Batteries",
  owner: {
    name: "Ajay Kumar Jain",
    place: "Vijeta Accumulators and New Technologies",
    generation: "Second generation",
  },
};

export const whyIntro = {
  eyebrow: "Why VIJETA",
  title: "Four reasons buyers keep the file open.",
  body: "Most battery makers can quote a price. Fewer can show you the floor it was built on, the test report that cleared it, and the family that stands behind it.",
};

export const plantIntro = {
  title: "Our Manufacturing",
  link: { label: "Book a plant visit", href: "/contact" },
};

export const plantDetail = {
  eyebrow: "On the floor",
  title: "Nothing here is a black box.",
  paragraphs: [
    "The day starts with lead alloy and ends with a sealed battery on a test bench. Grids are cast in-house, oxide paste is mixed and applied to a controlled recipe, and plates are cured under set humidity and temperature before they are formed.",
    "That is why casting, pasting, assembly, formation and testing sit under one roof. If a plate is wrong, the floor knows before the case is sealed — and the report that travels with your battery was written at the same address it was built.",
  ],
  highlights: [
    { title: "Alloy to grid", copy: "Lead-calcium grids cast on site." },
    { title: "Paste under control", copy: "Oxide, water and acid measured per batch." },
    { title: "Formation decides life", copy: "First charge run under controlled current." },
    { title: "Tested before dispatch", copy: "Every unit, not just a sample." },
  ],
  videoNote: "Filmed on the VIJETA floor, Vijeta Accumulators and New Technologies.",
  link: { label: "Ask about a plant visit", href: "/contact" },
};

export const tenderIntro = {
  eyebrow: "Government & institutional supply",
  body: "From spec review to delivery and warranty. Here is how a government or institutional requirement runs through the plant.",
};

/** Client marks shown either side of the government section heading. */
export const governmentClientLogos = [
  {
    src: "/gov-client-prakash-vikas.webp",
    alt: "Prakash evam Vikas logo",
    width: 1043,
    height: 1020,
  },
  {
    src: "/gov-client-mpez.png",
    alt: "MPEZ — Madhya Pradesh Eastern Region Power Distribution logo",
    width: 337,
    height: 337,
  },
];

export const openingStory = {
  eyebrow: "A family business",
  title: "A family business, built one battery at a time.",
  intro:
    "Since 1988, VIJETA has made lead-acid batteries in Madhya Pradesh the way the founder taught: honest ratings, tested batches, and promises kept.",
  paragraphs: [
    "The first products were accumulators and torches. Small, unglamorous electrical goods sold through dealers who could return anything that failed. That return counter taught the family the rule it still runs on: a product must do what its label says, for as long as it says.",
    "In 2000 the workshop moved into lead-acid batteries and chargers. The plant at Vijeta Accumulators and New Technologies grew around that decision, with casting, pasting, assembly, formation and testing brought under one roof. Dealers noticed. Then institutions noticed. Then the departments did.",
    "Nearly four decades later the second generation runs the plant. The machines are newer, the lab is bigger and the tenders are online, but every battery is still tested before it leaves, and the family still answers the phone.",
  ],
  signature: "The family behind VIJETA Batteries",
  note: "Vijeta Accumulators and New Technologies · Indore, Madhya Pradesh",
};

/* ------------------------------------------------------------------ */
/* Manufacturing                                                       */
/* ------------------------------------------------------------------ */

export const plantStats: NumberStat[] = [
  { value: 1988, label: "Manufacturing since", note: "Same family, same plant town.", raw: true },
  { value: 8, label: "Production stages under one roof", note: "Casting through dispatch." },
  { value: 100, suffix: "%", label: "Units load-tested", note: "Before they leave the floor." },
  { value: 5, label: "Product families built", note: "Home, auto, tractor, fleet, industry." },
];

export const plantSteps = [
  {
    index: "01",
    title: "Grid casting",
    copy: "Lead is melted and cast into grids, the frame that carries power through the battery.",
  },
  {
    index: "02",
    title: "Paste mixing",
    copy: "Lead oxide is mixed with water and acid into a thick paste.",
  },
  {
    index: "03",
    title: "Pasting and curing",
    copy: "The paste is pressed onto the grids, then left to set in warm, damp air so it grips.",
  },
  {
    index: "04",
    title: "Formation",
    copy: "The plates get their first charge, slowly. This is the step that decides how long a battery lasts.",
  },
  {
    index: "05",
    title: "Assembly",
    copy: "Plates and separators are stacked, joined and sealed into the case.",
  },
  {
    index: "06",
    title: "Filling and charging",
    copy: "Acid goes in and the finished battery is charged.",
  },
  {
    index: "07",
    title: "Testing",
    copy: "Batteries are checked for capacity, voltage and leaks before they can leave.",
  },
  {
    index: "08",
    title: "Dispatch",
    copy: "They're labelled, packed and loaded onto the truck.",
  },
];

export const labTests = [
  "Load test on every unit",
  "Capacity check at the rated hour rate",
  "Voltage and specific gravity checks",
  "Leak and seal check on sealed batteries",
  "Dimensional check against the standard",
  "Batch test reports filed with dispatch",
];

export const responsible = [
  {
    title: "Clean air",
    copy: "Fume extraction over lead-handling areas, with scrubbers on the exhaust.",
  },
  {
    title: "Clean water",
    copy: "Process water is treated before discharge, and plate-wash water is returned to the line where it can be.",
  },
  {
    title: "Closed loop",
    copy: "Old batteries are bought back and sent to authorised recyclers under the Battery Waste Management Rules.",
  },
];

/* ------------------------------------------------------------------ */
/* Government & institutional supply                                   */
/* ------------------------------------------------------------------ */

export const tenderCapabilities = [
  {
    index: "01",
    title: "Documentation",
    copy: "Test reports, warranty terms, GST and PAN, past supply records and the declarations your tender asks for, assembled as one set.",
  },
  {
    index: "02",
    title: "Technical compliance",
    copy: "We read the line item, not just the headline. If a clause cannot be met, you hear it before evaluation, not after.",
  },
  {
    index: "03",
    title: "Batch testing",
    copy: "Your order is built and tested in our own plant. Reports travel with the lot, not weeks behind it.",
  },
  {
    index: "04",
    title: "Delivery & service",
    copy: "Delivery to site, installation and commissioning where the tender requires it, plus a named contact for warranty claims.",
  },
];

export const tenderSteps = [
  {
    index: "01",
    title: "We check the spec",
    copy: "Send the tender number or the specification. We'll tell you what we can meet, and what we can't.",
  },
  {
    index: "02",
    title: "We bid with the papers",
    copy: "Certificates, test reports and declarations all go in with the first bid.",
  },
  {
    index: "03",
    title: "We build and test",
    copy: "Your order is made and tested in our factory, with a report for every lot.",
  },
  {
    index: "04",
    title: "We deliver and install",
    copy: "It comes to your site, and we install it and switch it on if the tender asks for that.",
  },
  {
    index: "05",
    title: "Buyback and warranty",
    copy: "Where the tender allows it, we take back the old batteries for recycling. You get one person to call for warranty claims.",
  },
];

export const clientGroups = [
  {
    label: "Government & power",
    note: "State electricity boards, transmission and generation companies, and central PSUs.",
    names: [
      "Madhya Pradesh State Electricity Board",
      "MP Power Transmission Co. Ltd.",
      "MP Power Generating Co. Ltd.",
      "NTPC Ltd.",
      "Chhattisgarh State Power Distribution Co. Ltd.",
      "Chhattisgarh State Power Transmission Co. Ltd.",
      "POWERGRID Corporation Ltd.",
      "Bihar State Electricity Board",
      "Rajasthan State Electricity Board",
      "Gujarat Energy Transmission Corporation Ltd.",
      "Maharashtra State Electricity Board",
    ],
  },
  {
    label: "Industry & infrastructure",
    note: "Private power, EPC and process plants that run continuous operations.",
    names: [
      "Reliance Industries",
      "Tata Power",
      "Torrent Power",
      "Adani Power",
      "Reliance Power",
      "L&T Power",
      "Crompton Greaves",
      "Offshore Infrastructure",
      "Punj Lloyd",
      "Nilshikkha Infrastructure",
    ],
  },
  {
    label: "Telecom",
    note: "Operators and network builders with sites that cannot go dark.",
    names: ["Airtel", "BSNL", "Vodafone", "Idea"],
  },
];

export const documentKit = [
  { label: "Test reports by product line", access: "With the bid set" },
  { label: "Warranty terms and claim process", access: "With the bid set" },
  { label: "GST and PAN registration", access: "With the bid set" },
  { label: "Past supply orders", access: "On request, buyer names masked where required" },
  { label: "ISO 9001 and IS 1651 process records", access: "On request" },
  { label: "Non-blacklisting and other declarations", access: "As the tender requires" },
];

/* ------------------------------------------------------------------ */
/* Quality checking & dispatch                                         */
/* ------------------------------------------------------------------ */

export const qualityIntro = {
  headline: "Quality Checking",
  body: "From plate assembly to the final load test, every battery is checked before it is packed.",
};

export const qualityDetail = {
  eyebrow: "On the line",
  title: "Checked at every stage, not at the end.",
  body: "Checking starts before the case is sealed. Elements are inspected as they are stacked, units after filling, and every finished battery goes to the test bench before it is cleared for packing.",
  videoNote: "Assembly and checking on the VIJETA floor.",
  imageNote: "Plate and element assembly.",
  link: { label: "Ask about test reports", href: "/contact" },   
};

export const qualityChecks = [
  { title: "First charge", copy: "Voltage and current, while the plates charge." },
  { title: "Plate stack", copy: "Plates straight, joints strong, terminals in place." },
  { title: "Seal and fill", copy: "The lid, the vent and the acid level." },
  { title: "Final test", copy: "Load, capacity and leaks." },
];

export const dispatchIntro = {
  headline: "Dispatch & Packaging",
  body: "Tested, packed and documented before it leaves Vijeta Accumulators and New Technologies.",
};

export const dispatchPacking = {
  eyebrow: "Packing",
  title: "Packed for the road, not the shelf.",
  body: "Batteries are packed only after the test report is closed. Terminals are protected, cartons reinforced, and every box is marked for handling before it is stacked.",
  points: ["Terminal protection", "Reinforced cartons", "Batch-marked boxes"],
  imageNote: "Packed and stacked for dispatch, Vijeta Accumulators and New Technologies.",
};

export const dispatchDetail = {
  eyebrow: "Dispatch",
  title: "The report leaves with the battery.",
  body: "Each dispatch carries its batch test report and warranty terms. Delivery is scheduled against the order, and the site gets a named contact for receipt and claims.",
  points: ["Batch test report", "Warranty terms", "Packing list and invoice", "Named site contact"],
  link: { label: "Plan a dispatch", href: "/contact" },
  imageNote: "Marked and shrink-wrapped before loading.",
};

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type FaqCategory = {
  id: string;
  label: string;
  blurb: string;
};

export const faqCategories: FaqCategory[] = [
  { id: "products", label: "Choosing a battery", blurb: "Which one, what size and how much backup." },
  { id: "warranty", label: "Warranty and service", blurb: "How long, how to claim and what's left out." },
  { id: "orders", label: "Orders and dealership", blurb: "Prices, delivery, old batteries and selling Vijeta." },
  { id: "care", label: "Care and safety", blurb: "Water, where to keep it and when it's finished." },
  { id: "tenders", label: "Tenders and GeM", blurb: "What we can supply, and the papers that go with it." },
  { id: "about", label: "About Vijeta", blurb: "Who makes the battery, and where." },
];

export type FaqItem = {
  id: string;
  category: string;
  q: string;
  a: string;
};

export const faqItems: FaqItem[] = [
  { id: "fits-car", category: "products", q: "Which battery fits my car?", a: "Send us the make, model, fuel and year on WhatsApp. We'll confirm the right one and tell you where to buy it." },
  { id: "gold-silver", category: "products", q: "Gold or Silver?", a: "These are our two vehicle battery series. Gold comes with 36 months of warranty and suits heavier use. Silver has 24 months and costs less." },
  { id: "long-cuts", category: "products", q: "Which battery is best for long power cuts?", a: "A tall tubular battery for a home or office. At a 300 W load, the 150 Ah runs for about 3 hours and the 225 Ah for about 5. For a big site, we join 2 V cells together." },
  { id: "capacity", category: "products", q: "How do I work out the size I need?", a: "At a 300 W load, our 150 Ah battery runs for about 3 hours and the 225 Ah for about 5. Tell us what you want to run and for how long, and we'll tell you the size." },
  { id: "chemistry", category: "products", q: "What is the difference between tubular, flat-plate and sealed?", a: "Tubular lasts longest and handles long power cuts, but needs water top-ups. Flat-plate costs less and has a shorter life. Sealed (VRLA) needs no water and suits a UPS or office, but doesn't like heat." },
  { id: "ups", category: "products", q: "Which battery should we use for a UPS or server room?", a: "Usually a sealed (VRLA) battery, because there's no water to top up. Send the UPS rating and the backup time you need and we'll work out the size." },
  { id: "c10-c20", category: "products", q: "What does Ah at C10 or C20 mean?", a: "Ah is how much charge a battery holds. C10 means it was measured over 10 hours, C20 over 20. The same battery shows a higher number at C20, so compare two batteries at the same rate." },
  { id: "solar", category: "products", q: "Do you make solar batteries?", a: "Yes, for solar street lights, pumps and places with no grid. Send the panel size, what you'll run and how many hours you need each night." },
  { id: "custom", category: "products", q: "Can you make custom sizes?", a: "Yes, for tender or bulk quantities. Send the dimensions, capacity and terminals you need, and we'll tell you what can be built and how long it takes." },
  { id: "warranty", category: "warranty", q: "What warranty do you offer?", a: "Vehicle batteries have 36 months on Gold and 24 on Silver. The SAN 100 cell and our charger have 24. For inverters and inverter batteries, ask us before you buy." },
  { id: "claim", category: "warranty", q: "How do I claim the warranty?", a: "Take the battery, the invoice and the warranty card to the dealer you bought it from. They'll test it and start the claim. If you can't reach the dealer, call us." },
  { id: "not-covered", category: "warranty", q: "What is not covered by warranty?", a: "Normal wear, misuse, physical damage, tampering or broken seals, damage from a faulty charger or inverter, charging by someone unauthorised, and running the battery without water." },
  { id: "serial", category: "warranty", q: "Where do I find the serial number?", a: "On the label, on the top or side of the battery. Send it with the invoice number and we can trace the batch." },
  { id: "amc", category: "warranty", q: "Do you offer maintenance contracts?", a: "Yes, for battery banks and bigger sites we can quote for regular checks. Ask for it along with your order, so it's in the same price." },
  { id: "exchange", category: "orders", q: "Will you take my old battery?", a: "Yes. Your dealer handles the exchange, and it usually brings the price of the new one down. For tender orders, we collect old batteries at delivery where the tender allows it." },
  { id: "individuals", category: "orders", q: "Can I buy just one battery?", a: "Yes, from your nearest dealer. Call us and we'll point you to one. We supply dealers, fleets and institutions directly." },
  { id: "quote", category: "orders", q: "How do I get a price?", a: "Message us on WhatsApp or use the enquiry form. Tell us the product, how many and where it should go. We reply within one working day." },
  { id: "outside-mp", category: "orders", q: "Do you deliver outside Madhya Pradesh?", a: "Yes, anywhere in India." },
  { id: "delivery-time", category: "orders", q: "How soon can you deliver?", a: "It depends on the quantity and your city. Tell us your deadline and we'll say whether we can meet it." },
  { id: "moq", category: "orders", q: "Is there a minimum order?", a: "It depends on the product. Send us your list and we'll confirm. For tenders, we go by the tender quantity." },
  { id: "dealers", category: "orders", q: "Are you taking new dealers?", a: "Yes, in areas where we have room. Send your city, what you sell now and roughly how much a month." },
  { id: "dealer-support", category: "orders", q: "What support does a dealer get?", a: "Help planning stock, handling warranty claims and matching the battery to the vehicle. Our sales team talks prices and area with you directly." },
  { id: "top-up", category: "care", q: "How often should I top up a tubular battery?", a: "Check the level every one to three months. Use only distilled water, up to the maximum mark. Never add acid or tap water." },
  { id: "install", category: "care", q: "Where should I keep the battery?", a: "In a dry, airy place away from sun, heaters and flames. Never shut it in a cupboard, because it gives off gas while charging. For a closed office, choose a sealed battery." },
  { id: "disposal", category: "care", q: "What do I do with a dead battery?", a: "Don't throw it out with household waste, because lead and acid are harmful. Give it to your dealer or an authorised recycler." },
  { id: "tenders", category: "tenders", q: "Do you supply through government tenders?", a: "Yes, to state electricity boards, power companies and other public buyers. Send the tender number and we'll confirm what we can supply and the papers we'll send." },
  { id: "gem", category: "tenders", q: "Do you bid on GeM?", a: "Send us the GeM bid ID and we'll confirm whether we're taking part and which documents we'll submit." },
  { id: "standards", category: "tenders", q: "Which standards do your batteries meet?", a: "Our industrial cells are built to IS 1651. If your tender asks for another standard, send us the line and we'll tell you if we meet it." },
  { id: "exact-spec", category: "tenders", q: "Can you supply to our exact specification?", a: "Yes, if the quantity is enough for a production run. Send the specification, quantity and delivery place. If there's a clause we can't meet, we'll tell you before you decide." },
  { id: "documents", category: "tenders", q: "What documents do you submit with a bid?", a: "Test reports, warranty terms, GST and PAN, past supply orders and the declarations your tender asks for." },
  { id: "factory-address", category: "about", q: "Where is the factory?", a: "Plot No. 7-A, Industrial Estate, Near Chandan Nagar Police Station, Scheme Number 71, Indore, Madhya Pradesh 452002." },
  { id: "manufacture", category: "about", q: "Do you make the batteries yourselves?", a: "Yes. We cast the grids, mix the paste, put the cells together, charge them and test them in our own factory." },
  { id: "customers", category: "about", q: "Who buys from you?", a: "Drivers, farmers, transporters and homes buy through our dealers. We also supply electricity boards, power companies, telecom companies and factories directly." },
  { id: "plant-visit", category: "about", q: "Can I visit the factory before ordering?", a: "Yes. Call 94250 74551 first and we'll fix a time. Bulk buyers can also check their order before it leaves." },
];
