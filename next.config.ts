import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Next 16 blocks dev resources (including the HMR websocket) when the site
  // is opened via 127.0.0.1 or the LAN IP. Without this, the browser keeps
  // reconnecting/reloading and the preloader flashes on every navigation.
  allowedDevOrigins: ["127.0.0.1", "192.168.1.*"],
  turbopack: {
    root: path.resolve("."),
    rules: {
      // Only the Tailwind entry file. A wider rule also catches *.module.css and turns it into global CSS.
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // The old inverter and battery series were never Vijeta's own range.
  async redirects() {
    const to = (slugs: string[], destination: string) =>
      slugs.map((slug) => ({ source: `/products/${slug}`, destination, permanent: false }));
    return [
      // This branch only forwards the old light link to the current site.
      { source: "/:path*", destination: "https://dev.vijetabatteries.com/:path*?colour=light", permanent: false },
      // Typed as /colour=light instead of ?colour=light.
      { source: "/:word(colour|color)=:pick(light|dark)", destination: "/?colour=:pick", permanent: false },
      ...to(["sino", "electro", "omega", "sigma", "sinospark", "wattrix", "sine-wave-home-ups", "square-wave-home-ups"], "/products/home-inverters"),
      ...to(["regular", "smart", "citimax"], "/products/inverter-batteries"),
      ...to(["lithtec-combo", "lithtec-combo-series", "lithium-battery"], "/products"),
    ];
  },
  // Ensure proper MIME types and caching for video files on Vercel
  async headers() {
    return [
      // This branch only forwards the old light link to the current site.
      { source: "/:path*", destination: "https://dev.vijetabatteries.com/:path*?colour=light", permanent: false },
      {
        source: "/:path*.mp4",
        headers: [
          { key: "Content-Type", value: "video/mp4" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*.webm",
        headers: [
          { key: "Content-Type", value: "video/webm" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*.mov",
        headers: [
          { key: "Content-Type", value: "video/quicktime" },
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
