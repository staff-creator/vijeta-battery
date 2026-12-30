import { site } from "@/lib/site";

export const whatsappBase = site.whatsapp.split("?")[0];

export const whatsappLink = (message: string) => `${whatsappBase}?text=${encodeURIComponent(message)}`;
