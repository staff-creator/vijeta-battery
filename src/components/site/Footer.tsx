import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { CopyNumber } from "@/components/site/CopyNumber";
import { FooterWordmark } from "@/components/site/FooterWordmark";
import { site } from "@/lib/site";
import styles from "./Footer.module.css";

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.pin}`,
)}`;

const groups = [
  {
    title: "Batteries",
    links: [
      { label: "Vehicle batteries", href: "/products#vehicles" },
      { label: "Gold and Silver series", href: "/products#series" },
      { label: "Inverter batteries", href: "/products/inverter-batteries" },
      { label: "Home inverters", href: "/products/home-inverters" },
      { label: "Industrial cells", href: "/products/tbs-san-cell" },
      { label: "Chargers", href: "/chargers" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Find my battery", href: "/#finder" },
      { label: "Warranty and claims", href: "/warranty" },
      { label: "Common questions", href: "/faq" },
      { label: "Send an enquiry", href: "/contact" },
    ],
  },
  {
    title: "Vijeta",
    links: [
      { label: "About us", href: "/about" },
      { label: "Inside the factory", href: "/our-work" },
      { label: "How a cell works", href: "/technology" },
      { label: "Become a dealer", href: "/dealership" },
    ],
  },
];

const groupTitle = "font-display text-[1.375rem] font-bold leading-tight";
const button =
  "inline-flex min-h-14 items-center justify-center gap-2.5 rounded-[8px] px-7 text-[1.125rem] font-semibold";

export function Footer() {
  const [primary, ...others] = site.phones;

  return (
    <footer className={`${styles.footer} relative overflow-hidden bg-foot text-white`}>
      <div className="container-x pt-14 lg:pt-20">
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-[1fr_21rem]">
          <div>
            <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] leading-none">Talk to the factory</h2>
            <a href={`tel:${primary.tel}`} aria-label={`Call ${primary.label}`} className={`${styles.number} mt-3 lg:mt-4`}>
              {primary.label.replace("+91 ", "")}
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 lg:mt-8">
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} sweep w-full bg-leaf text-ink sm:w-auto`}
                style={{ "--sweep": "#fff", "--sweep-text": "var(--color-ink)" } as React.CSSProperties}
              >
                <WhatsAppIcon className="h-6 w-6" />
                Message on WhatsApp
              </a>
              <CopyNumber
                number={primary.tel}
                className="hidden min-h-11 min-w-[9.5rem] text-left text-[1.0625rem] font-semibold underline underline-offset-4 sm:inline-block"
              />
            </div>
          </div>

          <div className="text-[1.0625rem] leading-relaxed">
            <h3 className={groupTitle}>Visit or write</h3>
            <address className="mt-3 max-w-[22rem] not-italic text-white/85">
              {site.address.line1}, {site.address.line2}, {site.address.city} (M.P.) {site.address.pin}
            </address>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
            >
              Get directions
            </a>
            <dl className="mt-3">
              {others.map((phone) => (
                <div key={phone.tel} className="flex flex-wrap items-center gap-x-3">
                  <dt className="min-w-[8rem] text-white/75">{phone.note}</dt>
                  <dd>
                    <a href={`tel:${phone.tel}`} className={styles.link}>
                      {phone.label.replace("+91 ", "")}
                    </a>
                  </dd>
                </div>
              ))}
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className={styles.link}>
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 border-t border-white/20 pt-9 lg:mt-16 lg:grid-cols-[2fr_1fr_1fr] lg:gap-x-12 lg:pt-12">
          {groups.map((group, index) => (
            <div key={group.title} className={index ? "" : "col-span-2 lg:col-span-1"}>
              <h3 className={groupTitle}>{group.title}</h3>
              <ul className={`mt-2 ${index ? "" : "grid grid-cols-2 gap-x-5 lg:gap-x-12"}`}>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={`${styles.link} text-[1.0625rem] leading-tight text-white/85`}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-[1500px] lg:mt-10">
        <FooterWordmark />
      </div>

      <p className="container-x pb-6 pt-2 text-center text-[1rem] leading-snug text-white/75 sm:pb-10">© {site.legalName}</p>
    </footer>
  );
}
