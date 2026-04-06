import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Backlink Generator",
    short_name: "Backlink Generator",
    description: "Agency-grade backlink opportunity discovery and outreach orchestration.",
    start_url: "/",
    display: "standalone",
    background_color: "#07111b",
    theme_color: "#07111b",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
