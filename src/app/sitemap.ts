import type { MetadataRoute } from "next";
import { homeFamilies } from "@/lib/homeProducts";
import { industrialProducts } from "@/lib/industrialProducts";

const base = "https://vijetabatteries.com";
const lastModified = new Date("2026-11-18");

export default function sitemap(): MetadataRoute.Sitemap {
  const productPages: MetadataRoute.Sitemap = [
    ...[...homeFamilies, ...industrialProducts].map((item) => `${base}/products/${item.slug}`),
    `${base}/chargers`,
  ].map((url) => ({ url, lastModified, changeFrequency: "monthly" as const, priority: 0.8 }));

  return [
    { url: base, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/our-work`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${base}/products`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...productPages,
    { url: `${base}/technology`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/warranty`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/dealership`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/faq`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/contact`, lastModified, changeFrequency: "yearly", priority: 0.9 },
  ];
}
