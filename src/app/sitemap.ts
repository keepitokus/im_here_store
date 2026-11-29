import type { MetadataRoute } from "next";
import { PRODUCT_SLUGS } from "@/lib/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL || "http://127.0.0.1:43123";
  const now = new Date();
  const staticRoutes = ["", "/catalog", "/demo", "/support", "/legal/offer", "/legal/privacy", "/legal/terms"];
  const pages = [
    ...staticRoutes.map((path) => ({
      url: `${base}${path || "/"}`,
      lastModified: now,
    })),
    ...PRODUCT_SLUGS.flatMap((slug) => [
      { url: `${base}/demo/about/${slug}`, lastModified: now },
      { url: `${base}/demo/demo-book/${slug}`, lastModified: now },
    ]),
  ];
  return pages;
}
