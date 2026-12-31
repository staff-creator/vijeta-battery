import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VIJETA Batteries",
    short_name: "VIJETA",
    description:
      "Batteries for cars, tractors, trucks, rickshaws, home inverters and industry, made in Indore.",
    start_url: "/",
    display: "standalone",
    background_color: "#081a44",
    theme_color: "#081a44",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
