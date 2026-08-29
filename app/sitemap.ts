import type { MetadataRoute } from "next";
import { catalog } from "./catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.koomhome.be";
  const staticPages = ["", "/collections", "/a-propos", "/contact", "/carte-cadeau"];
  return [
    ...staticPages.map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency: path === "" ? "weekly" as const : "monthly" as const, priority: path === "" ? 1 : .7 })),
    ...catalog.map((product) => ({ url: `${baseUrl}/produit/${product.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: .85 })),
  ];
}
