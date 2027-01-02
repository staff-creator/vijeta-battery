export type IndustrialProduct = {
  slug: string;
  name: string;
  category: string;
  /** Vijeta's own photo. Leave out when there isn't one; the page shows the key facts instead. */
  image?: string;
  /** Cut-outs on white: the first sits beside the title, the rest get their own section. */
  cutouts?: { src: string; alt: string; caption: string }[];
  /** Real photos for "Up close", shown edge to edge. */
  photos?: { src: string; alt: string; caption: string; focus?: string }[];
  hoverImage?: string;
  detailImage?: string;
  intro: string;
  details?: string[];
  note?: string;
  applications: string[];
  features: string[];
  userBenefits?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  // Client-requested spotlight for the transparent SAN cell. All values below
  // are taken from the existing technical copy for this product — no new claims.
  badge?: string;
  featured?: boolean;
  atAGlance?: { label: string; value: string }[];
  materials?: { title: string; copy: string }[];
  quality?: string[];
};

export const industrialProducts: IndustrialProduct[] = [
  {
    slug: "tbs-san-cell",
    photos: [
      { src: "/products/san-lid.jpg", alt: "Lid of a Vijeta cell with the Vijeta name moulded in, a brass terminal and the vent plug", caption: "Our name is moulded into the lid", focus: "100% 50%" },
      { src: "/products/san-pair.jpg", alt: "Rows of clear 2 V Vijeta cells on the factory floor", caption: "2 V cells in our factory" },
    ],
    name: "SAN 100",
    category: "TBS / OPzS, transparent SAN",
    image: "/products/tbs-san-cell-real.jpg",
    hoverImage: "/products/tbs-san-cell-detail.jpg",
    cutouts: [
      { src: "/home/range/san-100.webp", alt: "Vijeta SAN 100 cell from the front, with MAX and MIN level marks on its label", caption: "Front" },
      { src: "/products/san-100-angle-cut.webp", alt: "Vijeta SAN 100 cell at an angle, its plates visible through the clear container", caption: "See the plates and the level from outside. MAX and MIN are marked on the label" },
      { src: "/products/san-100-terminals-cut.webp", alt: "Top of the SAN 100 with its blue negative and red positive terminals and the vent plug between them", caption: "Threaded brass terminals, red for positive and blue for negative" },
    ],
    intro:
      "2 V tubular cells in clear cases, for industry and solar. You can see the plates and acid level from outside.",
    note:
      "We make these cells in sizes equivalent to OPzS 100 to OPzS 1000 Ah. If you need more than 1000 Ah, contact us.",
    badge: "Best Seller",
    featured: true,
    atAGlance: [
      { label: "Container", value: "Clear SAN" },
      { label: "Capacity", value: "OPzS 100 to OPzS 1000 Ah" },
      { label: "Duty", value: "Standby and daily use" },
      { label: "Standard", value: "IS 1651:2019" },
      { label: "Warranty", value: "24 months" },
      { label: "Model, 100 Ah", value: "OPZS100P-2TBS100" },
    ],
    materials: [
      {
        title: "Tubular positive plates",
        copy: "Cast under high pressure, so they resist corrosion and last longer.",
      },
      {
        title: "Acid-resistant sleeves",
        copy: "Strong polyester sleeves hold the paste in place and protect the plates.",
      },
      {
        title: "Separators",
        copy: "They keep the plates apart and still let the acid move freely.",
      },
      {
        title: "Clear SAN case",
        copy: "You can check the acid level and the plates without opening the cell.",
      },
      {
        title: "Level indicator and vent plug",
        copy: "The indicator shows the acid level. The ceramic plug lets gas out.",
      },
    ],
    quality: [
      "Low self-discharge and rapid recharge",
      "High Ampere-hour and Watt-hour efficiencies",
      "Withstands high ambient temperatures",
      "Conforms to IS 1651:2019",
    ],
    details: [
      "They lose little charge when idle and recharge quickly. That suits both standby and frequent use.",
      "Six 2 V cells in series make a 12 V bank, 12 make 24 V and 24 make 48 V.",
    ],
    applications: ["Power plants", "Substations", "UPS systems", "Process industries", "Commercial and industrial", "Solar", "Railway signalling", "Telecommunication"],
    features: [
      "Transparent SAN container for clear visual monitoring",
      "Tubular positive plates cast on high-pressure HADI machines",
      "High tensile, acid-resistant polyester gauntlets",
      "High porosity envelope separators",
      "Electrolyte level indicator and micro porous ceramic vent plug",
      "Low maintenance with conforming IS 1651:2019 performance",
    ],
    table: {
      headers: [
        "Type / Designation",
        "C-10 Capacity upto 1.80 V/Cell (AH)",
        "Charging current, starting rate (A)",
        "Charging current, finishing rate (A)",
        "Total Min. Input during Initial Charging (AH)",
        "Weight ±5%, dry (Kg)",
        "Weight ±5%, with acid filled (Kg)",
        "App. Qty. of Acid 1.230 Sp. Gr. (Liters)",
        "Length ±5 (mm)",
        "Width ±5 (mm)",
        "Height ±5 (mm)",
      ],
      rows: [
        ["2 TBS 100", "100", "12", "6", "600", "9", "13.7", "3.8", "206", "103", "345/430"],
        ["3 TBS 120", "120", "14.4", "7.2", "720", "9.2", "13.7", "3.6", "206", "103", "345/430"],
        ["3 TBS 150", "150", "18", "9", "900", "11", "15", "3.3", "206", "103", "345/430"],
        ["4 TBS 200", "200", "24", "12", "1200", "13.2", "17", "3", "206", "103", "345/430"],
        ["5 TBS 250", "250", "30", "15", "1500", "14.5", "18.2", "3", "206", "103", "345/430"],
        ["7 TBS 300", "300", "36", "18", "1800", "18.3", "24.7", "5.3", "206", "145", "345/430"],
        ["6 TBS 400", "400", "48", "24", "2400", "22.1", "28.9", "5.9", "206", "124", "461/546"],
        ["6 TBS 500", "500", "60", "30", "3000", "27.1", "35.1", "6.5", "206", "145", "636/721"],
        ["7 TBS 535", "535", "64.2", "32.1", "3210", "31.5", "41", "8", "206", "145", "636/721"],
        ["7 TBS 600", "600", "72", "36", "3600", "31.5", "41.5", "8", "206", "145", "636/721"],
      ],
    },
  },
  {
    slug: "san-200",
    name: "SAN 200",
    category: "TBS / OPzS, transparent SAN",
    image: "/products/san-200-detail.jpg",
    hoverImage: "/products/san-200-hover.jpg",
    cutouts: [{ src: "/home/range/san-200.webp", alt: "Vijeta SAN 200 cell from the front, its plates visible through the clear case", caption: "Front" }],
    photos: [
      { src: "/products/san-200-top-v3.jpg", alt: "Top of the SAN 200 with its red positive and blue negative terminals", caption: "Threaded brass terminals, red for positive and blue for negative" },
      { src: "/our-work/finished-v3.jpg", alt: "Finished 2 V cells stacked in the Vijeta factory", caption: "Finished cells stacked in our factory" },
    ],
    detailImage: "/products/san-200-hover.jpg",
    intro:
      "A 200 Ah, 2 V tubular cell in a clear case, for sites where the backup has to last longer.",
    note:
      "This is the 4 TBS 200, equivalent to OPzS 200, at 200 Ah. For any other capacity, contact us.",
    atAGlance: [
      { label: "Container", value: "Clear SAN" },
      { label: "Capacity", value: "200 Ah (C10)" },
      { label: "Duty", value: "Standby and daily use" },
      { label: "Standard", value: "IS 1651:2013" },
    ],
    materials: [
      {
        title: "Tubular positive plates",
        copy: "Cast under high pressure, so they resist corrosion and last longer.",
      },
      {
        title: "Acid-resistant sleeves",
        copy: "Strong polyester sleeves hold the paste in place and protect the plates.",
      },
      {
        title: "Separators",
        copy: "They keep the plates apart and still let the acid move freely.",
      },
      {
        title: "Clear SAN case",
        copy: "You can check the acid level and the plates without opening the cell.",
      },
      {
        title: "Level indicator and vent plug",
        copy: "The indicator shows the acid level. The ceramic plug lets gas out.",
      },
    ],
    quality: [
      "Low self-discharge and rapid recharge",
      "High Ampere-hour and Watt-hour efficiencies",
      "Withstands high ambient temperatures",
      "Conforms to IS 1651:2013",
    ],
    details: [
      "Rated at 200 Ah on the 10-hour rate to 1.80 V per cell, it is built for standby and for frequent use. It loses little charge when idle and recharges quickly.",
      "Six 2 V cells in series make a 12 V bank, 12 make 24 V and 24 make 48 V.",
    ],
    applications: ["Power plants", "Substations", "UPS systems", "Process industries", "Commercial and industrial", "Solar", "Railway signalling", "Telecommunication"],
    features: [
      "Transparent SAN container for clear visual monitoring",
      "Tubular positive plates cast on high-pressure HADI machines",
      "High tensile, acid-resistant polyester gauntlets",
      "High porosity envelope separators",
      "Electrolyte level indicator and micro porous ceramic vent plug",
      "Low maintenance with conforming IS 1651:2013 performance",
    ],
    table: {
      headers: [
        "Type / Designation",
        "C-10 Capacity upto 1.80 V/Cell (AH)",
        "Charging current, starting rate (A)",
        "Charging current, finishing rate (A)",
        "Total Min. Input during Initial Charging (AH)",
        "Weight ±5%, dry (Kg)",
        "Weight ±5%, with acid filled (Kg)",
        "App. Qty. of Acid 1.230 Sp. Gr. (Liters)",
        "Length ±5 (mm)",
        "Width ±5 (mm)",
        "Height ±5 (mm)",
      ],
      rows: [
        ["4 TBS 200", "200", "24", "12", "1200", "13.2", "17", "3", "206", "103", "345/430"],
      ],
    },
  },
  {
    slug: "ndp-tubular",
    name: "NDP & HDP Tubular Range",
    category: "DP & HDP Tubular",
    intro:
      "Tubular batteries in PP or clear SAN containers, for industrial standby and cyclic use.",
    details: [
      "The tubular plates are cast in high-pressure HADI machines, so they resist corrosion and last longer. The batteries need little maintenance and stand up to rough use and hard conditions.",
      "They give equipment instant power, with low self-discharge, a good voltage profile and high energy (Wh) output. They recharge quickly, with high Ampere-hour and Watt-hour efficiency, and conform to IS 1651:2013.",
      "They suit cyclic use and are widely used in transmission and distribution, power, cement, steel, oil and gas, and petrochemicals.",
    ],
    applications: ["Power plants", "Substations", "UPS systems", "Process industries", "Commercial and industrial", "Solar", "Railway signalling", "Telecommunication"],
    features: [
      "PP or transparent SAN container",
      "Tubular positive plates",
      "Pasted negative plates",
      "High tensile, acid-resistant polyester gauntlets",
      "High porosity envelope separators",
      "Electrolyte level indicator",
      "Micro porous ceramic vent plug",
      "High discharge performance, conforming to IS:1651",
      "Low maintenance",
    ],
  },
  {
    slug: "hdp-tubular",
    name: "HDP Tubular Range",
    category: "DP & HDP Tubular",
    intro:
      "Heavy-duty tubular batteries for sites that charge and discharge often and need a quick recharge.",
    details: [
      "The tubular plates are cast under high pressure, so they resist corrosion and last longer in hard conditions. The batteries stand up to rough use and need little maintenance.",
      "They are widely used in transmission and distribution, power, cement, steel, oil and gas, and petrochemicals. They conform to IS 1651:2013.",
    ],
    applications: ["Power plants", "Substations", "UPS systems", "Process industries", "Commercial and industrial", "Solar", "Railway signalling", "Telecommunication"],
    features: [
      "PP or transparent SAN container",
      "Tubular positive plates cast on high-pressure HADI machines",
      "High tensile, acid-resistant polyester gauntlets",
      "High porosity envelope separators",
      "Electrolyte level indicator and ceramic vent plug",
      "Low maintenance, rapid recharge and long service life",
    ],
  },
  {
    slug: "opzs-tbs",
    name: "TBS / OPzS Range",
    category: "TBS / OPzS Stationary Cells",
    intro:
      "Tubular standby cells for sites that can't lose power.",
    details: [
      "The right standby battery depends on the load, how long it must run, how often it's used, the heat on site and your charger. Tell us these and we'll match the cells.",
      "You can measure the acid, voltage and temperature of each cell, so a problem shows up long before you need the backup.",
      "They conform to IS 1651:2013.",
    ],
    applications: ["Power plants", "Substations", "Oil and gas pipelines", "Switchgear operations", "UPS systems", "Non-conventional energy systems", "Railway signalling", "Telecommunications"],
    features: [
      "Positive tubular plates cast at 100 Bar in imported HADI machines",
      "Lead Antimony alloy spines for low water loss and less topping up",
      "In-house non-woven gauntlet from special imported cloth",
      "Imported micro porous separators for high temperature stability",
      "Plastic encapsulated moulded bolt-on terminals",
      "Ceramic vent plugs trap fumes and reduce top-up frequency",
      "Transparent SAN containers for clear visual monitoring",
      "Completely insulated inter-cell connectors",
    ],
    userBenefits: [
      "Withstands high ambient temperatures",
      "Service life of around 15 years in standby float applications",
      "Small footprint",
      "Insulated connectors protect operators from electric shocks",
      "Topping up only once a year",
      "Suitable for cyclic and standby duties",
      "Satisfactory operation up to 45°C electrolyte temperature",
      "Rapid charging",
    ],
  },
  {
    slug: "plante-range",
    name: "Plante Range",
    category: "Plante stationary cells",
    intro:
      "Plante cells for power plants, substations and core industries where standby power is critical.",
    details: [
      "With proper care, Plante batteries can last 20 years or more. They use 99.99% pure lead in the positive plate and low antimony lead alloy in the negative plate.",
      "They handle extreme temperatures and work within a narrow charge-discharge voltage window. The clear SAN container shows the electrolyte level, plate colour and separator condition, and the vent system makes specific gravity easy to measure.",
      "They conform to BS 6290: Part 2: 1999, IS 1652:2013 and IEC 60896.",
    ],
    applications: ["Power plants", "Substations", "Process industries", "UPS systems", "Commercial and industrial", "Emergency lighting", "Telecommunication"],
    features: [
      "Good high rate discharge performance",
      "Transparent containers for easy maintenance",
      "Expected service life greater than 20 years at 27°C",
      "No aging margin required as per IEEE 485:1997",
      "Topping up once in 12/18 months",
      "Capable of rapid charging",
      "Insulated inter-cell connectors",
      "Good voltage profile and energy (Wh) output",
      "Higher Ah and Wh efficiencies than tubular cells of similar capacity",
    ],
  },
];
