import type { MetadataRoute } from "next";
import { ROUTES, SITE } from "@/lib/constants";

// Every public page, read off ROUTES so a new page can't be left out.
// No lastModified: a build date on every page would tell search engines
// everything changed on each deploy, which it doesn't.
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(ROUTES).map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    priority: path === "/" ? 1 : 0.7,
  }));
}
