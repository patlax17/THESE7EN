import { MetadataRoute } from "next";
import eventsData from "@/content/events.json";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://se7enbk.com";
    const now = new Date();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: baseUrl, lastModified: now, changeFrequency: "daily", priority: 1 },
        { url: `${baseUrl}/events`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
        { url: `${baseUrl}/living-room-series`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
        { url: `${baseUrl}/private-events`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: `${baseUrl}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
        { url: `${baseUrl}/visit`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
        { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    ];

    const eventRoutes: MetadataRoute.Sitemap = eventsData.map((event) => ({
        url: `${baseUrl}/events/${event.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
    }));

    return [...staticRoutes, ...eventRoutes];
}
