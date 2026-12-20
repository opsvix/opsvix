import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { projects } from "@/lib/data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://opsvix.com";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes = ["", "/services", "/portfolio", "/industries", "/process", "/about"];
    return [
        ...staticRoutes.map((r) => ({ url: `${siteUrl}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.8 })),
        ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
        ...projects.map((p) => ({ url: `${siteUrl}/portfolio/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.6 })),
    ];
}
