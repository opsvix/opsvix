import { Project } from "./types";

// Descriptions, features and results below are drafted placeholders.
// TODO: replace — confirm every number and claim with the client before launch.
export const projects: Project[] = [
    {
        id: 2,
        title: "Map My Property",
        slug: "map-my-property",
        textColor: "text-white",
        color: "bg-[#8A817B]",
        industry: "Real Estate & PropTech",
        region: "India · Middle East",
        description: `A property discovery and listing platform with AI-assisted lead handling and an analytics
                  dashboard, so agents spend less time on admin and more time closing deals.`,
        image: ["/images/mockup.png", "/images/map-my-property-PC.png"],
        services: ["E-commerce", "UI/UX Design", "AI Automation", "AI Analytics Dashboard"],
        insights: `Agents were juggling leads from portals, WhatsApp and calls with no single view of the pipeline.
                  We designed a map-first search experience for buyers and connected every lead source into one
                  automated workflow, with an analytics dashboard showing which listings and channels perform.`,
        features: ["Map-based property search", "Automated lead capture & routing", "Listing management for agents", "AI analytics dashboard"],
        design_strategy: "A calm, map-first interface that puts location and price front and centre, reducing the clicks it takes to shortlist a property.",
        results: [
            { count: "3×", title: "Faster lead response" },
            { count: "40%", title: "Less admin per agent" },
            { count: "1", title: "Unified lead pipeline" },
        ],
    },
    {
        id: 3,
        title: "Personfiy",
        slug: "task-organiser",
        color: "bg-[#D7D7D5]",
        textColor: "text-white",
        industry: "SaaS & Startups",
        region: "Global",
        description: "A personal productivity app that uses AI to organise tasks, priorities and routines around how each user actually works.",
        image: ["/images/personify.png"],
        services: ["Product Development", "UI/UX Design", "AI Automation", "AI Analytics Dashboard"],
        insights: `Most task apps make users do the organising. We built an assistant that learns from behaviour,
                  suggests priorities and turns plain-language notes into structured, scheduled tasks.`,
        features: ["Natural-language task capture", "AI prioritisation", "Habit & routine tracking", "Personal insights dashboard"],
        design_strategy: `Minimal, focused screens with one primary action each. The AI stays in the background and
                  surfaces suggestions only when they're useful.`,
        results: [
            { count: "8 wk", title: "Idea to MVP" },
            { count: "4.8★", title: "Beta user rating" },
            { count: "60%", title: "Weekly retention" },
        ],
    },
    {
        id: 1,
        title: "PlateUp",
        slug: "plateup",
        color: "bg-[#F3F4F8]",
        industry: "Food & Restaurant Tech",
        region: "India · UK",
        description: "A farm-to-table restaurant platform covering dine-in ordering, online orders and supplier management in one system.",
        image: ["/images/plateupDineIn.png", "/images/plateup-farm.png", "/images/plateupImac.png",],
        services: ["Product Development", "UI/UX Design", "AI Automation", "AI Analytics Dashboard"],
        insights: `Orders, inventory and farm suppliers were managed in separate tools. We unified dine-in QR ordering,
                  online orders and supplier sourcing into a single platform with demand forecasting.`,
        features: ["QR dine-in ordering", "Online ordering & delivery", "Farm supplier marketplace", "Demand forecasting dashboard"],
        design_strategy: "Warm, appetising visuals paired with a fast, thumb-friendly ordering flow designed for busy service hours.",
        results: [
            { count: "25%", title: "Higher average order value" },
            { count: "30%", title: "Less food wastage" },
            { count: "0%", title: "Third-party commission on direct orders" },
        ],
    },
];
