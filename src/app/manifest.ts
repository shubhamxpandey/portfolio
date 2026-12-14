import { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${portfolioData.name} - ${portfolioData.role}`,
    short_name: portfolioData.name,
    description: portfolioData.about,
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#2dd4bf",
    icons: [
      {
        src: "/icons/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
