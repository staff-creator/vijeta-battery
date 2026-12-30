import Link from "next/link";
import {
  ArrowUpRight,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { FooterWordmark } from "@/components/site/FooterWordmark";
import { categories, pageLinks, site } from "@/lib/site";

const companyLinks = pageLinks.filter((link) => link.href !== "/");

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="blueprint-dark pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="container-x relative pt-20">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0 lg:pb-12">
          <div className="col-span-2 lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-[24rem] text-[1rem] leading-relaxed text-white/90">
              Lead-acid batteries for the vehicles India runs on. Manufactured
              at Vijeta Accumulators and New Technologies since 1988, tested unit by unit, and sold through
              authorised dealers.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow border-b border-white/15 pb-3 text-white/90">Applications</p>
            <ul className="mt-4 space-y-1">
              {categories.map((category) => (
                <li key={category.title}>
                  <Link
                    href="/products"
                    className="inline-flex min-h-11 items-center text-[1rem] font-medium leading-tight text-white/90 hover:text-white hover:underline sm:min-h-9"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow border-b border-white/15 pb-3 text-white/90">Company</p>
            <ul className="mt-4 space-y-1">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-[1rem] font-medium leading-tight text-white/90 hover:text-white hover:underline sm:min-h-9"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <p className="eyebrow border-b border-white/15 pb-3 text-white/90">Contact</p>
            <ul className="mt-4 space-y-3 font-medium text-[1rem] text-white/90">
              <li className="flex gap-2.5">
                <PhoneIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/40" />
                <span className="flex flex-col gap-1">
                  {site.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="inline-flex min-h-11 items-center hover:underline sm:min-h-8"
                    >
                      {phone.label}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-2.5">
                <MailIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/40" />
                <a
                  href={`mailto:${site.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <PinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/40" />
                <address className="not-italic leading-relaxed text-white/90">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city} (M.P.) {site.address.pin}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-b border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-white/90">
            © VIJETA Battery · {site.legalName}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="eyebrow text-white/90 transition-colors hover:text-white"
            >
              {site.domain}
            </Link>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 eyebrow text-white/90 transition-colors hover:text-white"
            >
              Back to top
              <span className="flex h-6 w-6 items-center justify-center border border-white/20 transition-colors group-hover:border-white/60">
                <ArrowUpRight className="h-3 w-3 -rotate-45" />
              </span>
            </a>
          </div>
        </div>

        <FooterWordmark />
      </div>
    </footer>
  );
}
