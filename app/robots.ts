import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { routes } from "@/lib/routes";
import { SITE_INDEXABLE } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const utility = Object.values(routes)
    .filter((route) => route.utility)
    .map((route) => route.path);

  if (!SITE_INDEXABLE) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: utility,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

export const dynamic = "force-static";
