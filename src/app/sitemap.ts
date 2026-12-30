import type { MetadataRoute } from "next";
import { getProjectEntries, getResearchEntries } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hrithik-portfolio-gold-gamma.vercel.app";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/cv`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/playground`, changeFrequency: "weekly", priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getProjectEntries().map((item) => ({
    url: `${baseUrl}/projects/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const researchRoutes: MetadataRoute.Sitemap = getResearchEntries().map((item) => ({
    url: `${baseUrl}/research/${item.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes, ...researchRoutes];
}
