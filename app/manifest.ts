import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Koom Home",
    short_name: "Koom Home",
    description: "Le beau vous repose.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f0e8",
    theme_color: "#392c24",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
