import type { MetadataRoute } from "next";
import { programmes, resources } from "@/lib/content";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/courses",
    "/teachers",
    "/timetables",
    "/fees",
    "/resources",
    "/achievements",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const programmeRoutes = programmes.map((programme) => ({
    url: `${baseUrl}/courses/${programme.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const resourceRoutes = resources.guides.map((guide) => ({
    url: `${baseUrl}/resources/${guide.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...programmeRoutes, ...resourceRoutes];
}
