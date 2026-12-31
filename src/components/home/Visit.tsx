import { PhoneIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";
import styles from "./Visit.module.css";
import { VisitClip } from "./VisitClip";

const place = `${site.legalName}, ${site.address.city}`;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

/** Edge to edge: the real factory behind, the invitation in the middle. */
export function Visit() {
  return (
    <section data-theme="dark" className={styles.visit}>
      <VisitClip />
      <div className={`container-x ${styles.words}`}>
        <h2 className="text-[clamp(2.375rem,5vw,4.25rem)] leading-[0.98]">Come and see it for yourself</h2>
        <p className="mx-auto mt-4 max-w-[34rem] text-balance text-[1.125rem] leading-snug lg:text-[1.375rem]">
          We&rsquo;re near Chandan Nagar Police Station in Indore. Call before you come and someone will show you around.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-7">
          <a href={`tel:${site.phonePrimary}`} className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-[8px] bg-sun px-8 text-[1.25rem] font-semibold text-night sweep sm:w-auto">
            <PhoneIcon className="h-5 w-5" />
            Call 94250 74551
          </a>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center text-[1.125rem] font-semibold underline underline-offset-4">
            Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
