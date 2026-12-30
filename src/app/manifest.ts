import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VIJETA Batteries",
    short_name: "VIJETA",
    description:
      "Batteries for cars, tractors, trucks, rickshaws, home inverters and industry, made in Indore.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f5f2",
    theme_color: "#0b2a6f",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
