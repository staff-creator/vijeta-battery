import Image from "next/image";
import Link from "next/link";
import { FooterWordmark } from "@/components/site/FooterWordmark";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.pin}`,
)}`;

const links = [
  { label: "Products", href: "/products" },
  { label: "Our work", href: "/our-work" },
  { label: "About", href: "/about" },
  { label: "Technology", href: "/technology" },
  { label: "Warranty", href: "/warranty" },
  { label: "Dealership", href: "/dealership" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/** One line of essentials, then the VIJETA film. */
export function Footer() {
  return (
    <footer className={`${styles.footer} relative overflow-hidden bg-foot text-white`}>
      <div data-theme="light" className="border-t border-line bg-paper">
      <div className={`container-x ${styles.line}`}>
        <Link href="/" aria-label="VIJETA Batteries, home" className={styles.logo}>
          <Image src="/brand/vijeta-logo-2026.png" alt="VIJETA" width={960} height={473} />
        </Link>
        <nav aria-label="Footer" className={styles.links}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className={styles.reach}>
          <a href={`tel:${site.phonePrimary}`} className={styles.link}>
            {site.phonePrimaryLabel.replace("+91 ", "")}
          </a>
          <a href={`mailto:${site.email}`} className={styles.link}>
            Email
          </a>
          <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={styles.link}>
            Directions
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Message Vijeta on WhatsApp" className={styles.whatsapp}>
            <WhatsAppIcon className="h-7 w-7" />
          </a>
        </div>
      </div>
      </div>
      <div className="mx-auto max-w-[1500px]">
        <FooterWordmark />
      </div>
      <p className="container-x pb-5 text-center text-[0.9375rem] leading-snug text-white/75">© {site.legalName}, Indore</p>
    </footer>
  );
}
