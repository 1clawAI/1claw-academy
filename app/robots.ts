import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // Crawlers read robots.txt only at a site's root (1claw.co/robots.txt,
    // which lists this sitemap too); kept here for direct visitors.
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
