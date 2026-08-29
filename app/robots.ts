import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.koomhome.be";
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/compte", "/checkout", "/login"] },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
