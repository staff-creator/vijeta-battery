import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";

/** Call and WhatsApp, always under the thumb. Phones only; replaces the floating buttons there. */
export function PhoneBar() {
  return (
    <div
      data-phone-bar
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:hidden"
    >
      <a
        href={`tel:${site.phonePrimary}`}
        className="flex min-h-12 items-center justify-center gap-2 rounded-[8px] border-2 border-royal text-[1.0625rem] font-semibold text-royal active:bg-mist"
      >
        <PhoneIcon className="h-5 w-5" />
        Call
      </a>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-[8px] bg-royal text-[1.0625rem] font-semibold text-white active:bg-royal-deep"
      >
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </a>
    </div>
  );
}
