import { site } from "@/lib/site";

const base = site.whatsapp.split("?")[0];

export const whatsappLink = (message: string) => `${base}?text=${encodeURIComponent(message)}`;
