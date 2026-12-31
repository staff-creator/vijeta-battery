import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/components/home/whatsapp";
import { blue, body, button, h2, textLink } from "@/components/page/kit";
import { site } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.pin}`,
)}`;

type Props = { id?: string; title: string; intro: string; defaultType?: string; heading?: "h1" | "h2" };

export function Contact({ id = "contact", title, intro, defaultType, heading: Heading = "h2" }: Props) {
  return (
    <section id={id} className="section-y bg-mist">
      <div className="container-x grid gap-9 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-7">
        <div>
          <Heading className={Heading === "h1" ? "max-w-[12ch] text-[clamp(2.75rem,5.6vw,5rem)] leading-[0.94]" : `${h2} max-w-[12ch]`}>
            {title}
          </Heading>
          <p className={`mt-4 max-w-[32rem] ${body}`}>{intro}</p>
          <a href={`tel:${site.phonePrimary}`} className={`${blue} mt-7 w-full gap-3 !text-[1.375rem] sm:w-fit`}>
            <PhoneIcon className="h-5 w-5" />
            Call 94250 74551
          </a>
          <a
            href={defaultType === "Dealership" ? whatsappLink("Hi Vijeta Batteries, I'd like to become a dealer. My shop is in ") : site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button} mt-3 w-full gap-3 bg-fill !text-[1.25rem] text-white sm:w-fit`}
          >
            <WhatsAppIcon className="h-6 w-6" />
            Message on WhatsApp
          </a>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <EnquiryForm defaultType={defaultType} />
        </div>
          <dl className="text-[1.0625rem] leading-relaxed lg:row-start-2">
            {site.phones.slice(1).map((phone) => (
              <div key={phone.tel} className="flex flex-wrap items-center justify-between gap-x-4 border-t border-ink/15 py-1.5">
                <dt className="text-ink/75">{phone.note}</dt>
                <dd>
                  <a href={`tel:${phone.tel}`} className={textLink}>
                    {phone.label}
                  </a>
                </dd>
              </div>
            ))}
            <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-ink/15 py-1.5">
              <dt className="text-ink/75">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className={`${textLink} break-all`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="border-t border-ink/15 py-4">
              <dt className="text-ink/75">Address</dt>
              <dd>
                <address className="mt-1 not-italic">
                  {site.address.line1}, {site.address.line2}, {site.address.city} (M.P.) {site.address.pin}
                </address>
                <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={`${textLink} text-royal`}>
                  Get directions
                </a>
              </dd>
            </div>
          </dl>
      </div>
    </section>
  );
}
