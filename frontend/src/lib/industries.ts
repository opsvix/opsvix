import { Industry } from "./types";

// Drafted placeholder copy. Review before launch.
export const industries: Industry[] = [
    {
        slug: "saas-startups",
        title: "SaaS & Startups",
        summary: "Venture-backed and bootstrapped founders who need a senior product team without the hiring overhead.",
        challenges: ["Shipping an MVP fast without cutting corners", "Scaling architecture after product-market fit", "Adding AI features investors ask about"],
        solutions: ["MVP sprints with weekly demos", "Scalable multi-tenant architecture", "Production-ready AI copilots"],
        services: ["product-engineering", "ai-systems", "cloud-devops"],
        image: "/images/personify.png",
    },
    {
        slug: "real-estate-proptech",
        title: "Real Estate & PropTech",
        summary: "Agencies, developers and property platforms digitising listings, leads and deals.",
        challenges: ["Leads lost across portals and inboxes", "Manual listing and document work", "No clear view of pipeline performance"],
        solutions: ["Lead capture & CRM automation", "AI document extraction", "Sales & inventory dashboards"],
        services: ["ai-automation", "data-analytics", "product-engineering"],
        image: "/images/map-my-property-PC.png",
    },
    {
        slug: "hospitality-travel",
        title: "Hospitality & Travel",
        summary: "Hotels, resorts and travel operators turning one-off guests into repeat customers.",
        challenges: ["Dependence on OTA commissions", "Fragmented guest communication", "Seasonal demand swings"],
        solutions: ["Direct-booking websites & brand", "Automated guest messaging", "Demand & revenue dashboards"],
        services: ["ui-ux-design", "ai-automation", "data-analytics"],
        image: "/images/4.jpg",
    },
    {
        slug: "food-restaurant",
        title: "Food & Restaurant Tech",
        summary: "Restaurants, cloud kitchens and farm-to-table brands running on ordering and operations software.",
        challenges: ["Third-party delivery fees", "Inventory and wastage tracking", "Disconnected dine-in and online orders"],
        solutions: ["Own-brand ordering apps", "Inventory & supplier automation", "Unified POS & analytics"],
        services: ["product-engineering", "ai-automation", "ui-ux-design"],
        image: "/images/plateupDineIn.png",
    },
    {
        slug: "ecommerce-retail",
        title: "E-commerce & Retail",
        summary: "D2C brands and retailers selling across markets, currencies and channels.",
        challenges: ["Low conversion on mobile", "Manual catalogue and order operations", "Personalisation at scale"],
        solutions: ["Headless storefronts", "Order & catalogue automation", "AI product recommendations"],
        services: ["product-engineering", "ai-systems", "ui-ux-design"],
        image: "/images/2.jpg",
    },
    {
        slug: "healthcare-wellness",
        title: "Healthcare & Wellness",
        summary: "Clinics, wellness brands and health-tech startups that need privacy-first digital products.",
        challenges: ["Strict privacy and compliance needs", "Appointment no-shows", "Paper-heavy patient workflows"],
        solutions: ["Privacy-by-design architecture", "Automated booking & reminders", "Secure patient portals"],
        services: ["product-engineering", "ai-automation", "cloud-devops"],
        image: "/images/7.jpg",
    },
];
