import type { MetadataRoute } from "next";
import { servicesData } from "@/lib/services";
import { projectsData } from "@/lib/projects";
import { articlesData } from "@/lib/articles";
import { citiesData } from "@/lib/locations";
import { PRICING_PATH } from "@/lib/pricing";
import { SITE, absoluteUrl } from "@/lib/site";

type Entry = {
  path: string;
  lastModified: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const latestArticleUpdate = articlesData
    .map((article) => article.updatedAt)
    .sort()
    .at(-1) ?? SITE.contentUpdated;

  const entries: Entry[] = [
    { path: "/", lastModified: SITE.contentUpdated, changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", lastModified: SITE.contentUpdated, changeFrequency: "monthly", priority: 0.8 },
    ...servicesData.map((service) => ({
      path: service.path,
      lastModified: service.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { path: PRICING_PATH, lastModified: SITE.contentUpdated, changeFrequency: "monthly", priority: 0.9 },
    ...citiesData.map((city) => ({
      path: city.path,
      lastModified: city.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/projects", lastModified: SITE.contentUpdated, changeFrequency: "monthly", priority: 0.8 },
    ...projectsData.map((project) => ({
      path: project.path,
      lastModified: project.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { path: "/about", lastModified: SITE.contentUpdated, changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", lastModified: SITE.contentUpdated, changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog", lastModified: latestArticleUpdate, changeFrequency: "weekly", priority: 0.8 },
    ...articlesData.map((article) => ({
      path: article.path,
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return entries.map((entry) => ({
    url: absoluteUrl(entry.path),
    lastModified: new Date(`${entry.lastModified}T00:00:00.000Z`),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
