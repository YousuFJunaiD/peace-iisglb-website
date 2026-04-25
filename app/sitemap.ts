import type { MetadataRoute } from "next";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return navigation.main.map((item) => ({
    url: `${site.url}${item.href}`,
    lastModified: new Date(),
    changeFrequency: item.href === "/" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.8
  }));
}
