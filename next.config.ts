import type { NextConfig } from "next";
import path from "node:path";

// The dev-light branch builds the light version of the same site; every other branch is dark.
const theme = process.env.NEXT_PUBLIC_THEME ?? (process.env.VERCEL_GIT_COMMIT_REF === "dev-light" ? "light" : "dark");

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_THEME: theme },
  // Lets both versions run side by side on one computer.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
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
      ...to(["sino", "electro", "omega", "sigma", "sinospark", "wattrix", "sine-wave-home-ups", "square-wave-home-ups"], "/products/home-inverters"),
      ...to(["regular", "smart", "citimax"], "/products/inverter-batteries"),
      ...to(["lithtec-combo", "lithtec-combo-series", "lithium-battery"], "/products"),
    ];
  },
  // Ensure proper MIME types and caching for video files on Vercel
  async headers() {
    return [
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
