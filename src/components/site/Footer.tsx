import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

const { address } = site;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${address.line1}, ${address.line2}, ${address.city}, ${address.state} ${address.pin}`,
)}`;

const columns = [
  {
    title: "Products",
    links: [
      { label: "Vehicle batteries", href: "/products#vehicles" },
      { label: "Inverter batteries", href: "/products/inverter-batteries" },
      { label: "Home inverters", href: "/products/home-inverters" },
      { label: "Industrial cells", href: "/products#industry" },
      { label: "Chargers", href: "/chargers" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our work", href: "/our-work" },
      { label: "Technology", href: "/technology" },
      { label: "Dealership", href: "/dealership" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Find my battery", href: "/#finder" },
      { label: "Warranty", href: "/warranty" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer data-theme="light" className={`${styles.footer} border-t border-line bg-band`}>
      <div className={`container-x ${styles.grid}`}>
        <div className={styles.brand}>
          <Link href="/" aria-label="VIJETA Batteries, home" className={styles.logo}>
            <Image src="/brand/vijeta-logo-2026.png" alt="VIJETA" width={960} height={473} />
          </Link>
          <p>Batteries, inverters and chargers, made in Indore since {site.since}.</p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className={column.title === "Help" ? styles.help : undefined}>
            <h2 className={styles.title}>{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className={styles.contact}>
          <h2 className={styles.title}>Talk to us</h2>
          <ul className={styles.ways}>
            <li>
              <a href={`tel:${site.phonePrimary}`} className={styles.link}>
                {site.phonePrimaryLabel}
              </a>
            </li>
            <li>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className={styles.link}>
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={styles.link}>
                {site.email}
              </a>
            </li>
          </ul>
          <address className={styles.address}>
            {address.line1}, {address.line2}, {address.city}, {address.state} {address.pin}
          </address>
          <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={`${styles.link} ${styles.map}`}>
            Get directions
          </a>
        </div>
      </div>
      <div className="container-x">
        <p className={styles.legal}>© {site.legalName}, Indore</p>
      </div>
    </footer>
  );
}
