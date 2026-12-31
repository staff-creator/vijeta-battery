import Image from "next/image";
import { Contact } from "@/components/site/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact the factory",
  description:
    "Call, WhatsApp or write to the Vijeta battery factory in Indore. Tell us the vehicle, home or site and we will suggest a battery and your nearest dealer.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main" className="pt-[var(--nav-h)]">
      <Contact
        heading="h1"
        title="Talk to the factory"
        intro="Tell us the vehicle, home or site and we'll come back with the right battery and your nearest dealer. A call or WhatsApp is quickest."
      />
      <div data-still className="relative h-[clamp(20rem,58vw,50rem)] overflow-hidden">
        <Image
          src="/origin-indore-unit.jpg"
          alt="Ajay Kumar Jain outside the Vijeta factory gate in Indore"
          fill
          sizes="100vw"
          className="object-cover object-[0%_62%]"
        />
      </div>
    </main>
  );
}
