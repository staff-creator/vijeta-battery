import Image from "next/image";
import { Contact } from "@/components/site/Contact";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & enquiries",
  description:
    "Send a VIJETA enquiry and we will come back with the right battery, the right series and the nearest authorised dealer.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main" className="pt-[76px]">
      <Contact
        heading="h1"
        title="Talk to the factory"
        intro="Tell us the vehicle, home or site and we'll come back with the right battery and your nearest dealer. A call or WhatsApp is quickest."
      />
      <div className="relative h-[clamp(20rem,60vw,38rem)] overflow-hidden">
        <Image
          src="/origin-indore-unit.jpg"
          alt="Ajay Kumar Jain outside the Vijeta factory gate in Indore"
          fill
          sizes="100vw"
          className="object-cover object-[20%_45%]"
        />
      </div>
    </main>
  );
}
