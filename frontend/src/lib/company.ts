import {
    EngagementModel,
    FaqItem,
    ProcessStep,
    Region,
    Stat,
    TeamMember,
    Testimonial,
    Value,
} from "./types";

export const CONTACT_EMAIL = "hello@opsvix.com"; // TODO: replace with the real inbox

export const stats: Stat[] = [
    { count: "35+", title: "Organisations served" },
    { count: "4", title: "Regions & time zones covered" }, // TODO: replace
    { count: "60+", title: "Products & automations shipped" }, // TODO: replace
    { count: "95%", title: "Client retention" }, // TODO: replace
];

export const regions: Region[] = [
    {
        name: "North America",
        countries: "United States · Canada",
        timezone: "EST / PST",
        overlap: "3–4 hrs daily overlap (US morning)",
        currency: "USD · CAD",
    },
    {
        name: "UK & Europe",
        countries: "United Kingdom · Ireland · Germany · Netherlands",
        timezone: "GMT / CET",
        overlap: "5–6 hrs daily overlap",
        currency: "GBP · EUR",
    },
    {
        name: "Middle East",
        countries: "UAE · Saudi Arabia · Qatar · Oman",
        timezone: "GST / AST",
        overlap: "Full working-day overlap",
        currency: "AED · SAR",
    },
    {
        name: "Australia & NZ",
        countries: "Australia · New Zealand",
        timezone: "AEST / NZST",
        overlap: "4–5 hrs daily overlap (AU afternoon)",
        currency: "AUD · NZD",
    },
];

export const processSteps: ProcessStep[] = [
    {
        title: "Discovery Call",
        duration: "Day 1",
        description: "A 30-minute call to understand your goals, users, constraints and timeline. No sales pitch.",
    },
    {
        title: "Proposal & Scope",
        duration: "Within 3 days",
        description: "A written proposal with scope, team, milestones and a fixed or capped estimate, signed under NDA.",
    },
    {
        title: "Discovery Sprint",
        duration: "1–2 weeks",
        description: "Workshops, user flows, architecture and a clickable prototype, so everyone agrees before we build.",
    },
    {
        title: "Build in Sprints",
        duration: "2-week cycles",
        description: "Weekly demos, a shared board and staging links. You see progress every week, not at the end.",
    },
    {
        title: "Launch",
        duration: "Go-live",
        description: "QA, performance and security checks, deployment, analytics and handover documentation.",
    },
    {
        title: "Grow & Support",
        duration: "Ongoing",
        description: "Monitoring, iteration and a retainer or dedicated team as your product and business grow.",
    },
];

export const engagementModels: EngagementModel[] = [
    {
        title: "Discovery Sprint",
        bestFor: "Validating an idea",
        description: "A short, fixed-price engagement to de-risk a new product or AI initiative.",
        points: ["Workshops & research", "Clickable prototype", "Architecture & estimate"],
        commitment: "1–2 weeks",
        billing: "Fixed price",
    },
    {
        title: "Fixed-Scope Project",
        bestFor: "Clear requirements",
        description: "Defined scope, milestones and budget, ideal for MVPs, websites and automations.",
        points: ["Milestone-based billing", "Dedicated project manager", "30-day warranty"],
        commitment: "4–16 weeks",
        billing: "Per milestone",
    },
    {
        title: "Dedicated Team",
        bestFor: "Scaling products",
        description: "A long-term squad of engineers and designers that works as an extension of your team.",
        points: ["Your rituals & tools", "Flexible team size", "Time-zone aligned hours"],
        commitment: "3 months +",
        billing: "Monthly",
    },
    {
        title: "Monthly Retainer",
        bestFor: "Ongoing improvements",
        description: "A reserved block of hours each month for maintenance, features and DevOps.",
        points: ["Priority support", "Monthly roadmap review", "Roll-over hours"],
        commitment: "Month-to-month",
        billing: "Monthly",
    },
];

// TODO: replace — placeholder testimonials. Use real, approved client quotes before launch.
export const testimonials: Testimonial[] = [
    {
        quote: "Opsvix felt like an in-house team. Weekly demos, clear communication, and they shipped our platform ahead of schedule.",
        name: "Client Name",
        role: "Founder & CEO",
        company: "PropTech Startup",
        country: "United Kingdom",
    },
    {
        quote: "Their AI automation work took hours of manual lead handling off our sales team every single week.",
        name: "Client Name",
        role: "Head of Operations",
        company: "Real Estate Group",
        country: "UAE",
    },
    {
        quote: "Great design sense and solid engineering in one team. Our new booking experience doubled direct enquiries.",
        name: "Client Name",
        role: "Managing Director",
        company: "Hospitality Brand",
        country: "Australia",
    },
];

export const values: Value[] = [
    { title: "Clarity over complexity", description: "Plain-English updates, written decisions and no surprises on scope or invoices." },
    { title: "Ownership", description: "We treat your product like our own, from the first commit to long after launch." },
    { title: "Practical AI", description: "We use AI where it measurably saves time or money, not because it's trendy." },
    { title: "Built to last", description: "Clean code, tests and documentation, so your next team can pick it up easily." },
];

// TODO: replace — leadership placeholders
export const team: TeamMember[] = [
    { name: "Team Member", role: "Founder & CEO", initials: "OS" },
    { name: "Team Member", role: "Head of Engineering", initials: "OS" },
    { name: "Team Member", role: "Design Lead", initials: "OS" },
    { name: "Team Member", role: "AI Lead", initials: "OS" },
];

export const faqs: FaqItem[] = [
    {
        question: "How do you work with clients in different time zones?",
        answer: "Every engagement has guaranteed daily overlap hours with your team, a named project lead, async updates in Slack or Teams, and a weekly demo call at a time that suits you.",
    },
    {
        question: "Will you sign an NDA, and who owns the IP?",
        answer: "Yes, we sign your NDA (or ours) before any detailed discussion. All code, designs and IP are assigned to you on payment, and work lives in your repositories.",
    },
    {
        question: "Are you GDPR compliant?",
        answer: "We follow GDPR principles for EU and UK clients, sign Data Processing Agreements, use least-privilege access and can keep data within your chosen cloud region.",
    },
    {
        question: "What currencies and payment terms do you accept?",
        answer: "We invoice in USD, GBP, EUR, AED or AUD via international bank transfer or Wise. Projects are billed by milestone; dedicated teams monthly.",
    },
    {
        question: "How quickly can you start?",
        answer: "Discovery sprints usually start within 1–2 weeks of signing. Dedicated teams can typically be onboarded within 2–3 weeks.",
    },
    {
        question: "What does a typical project cost?",
        answer: "It depends on scope. Discovery sprints are fixed-price, and MVPs and dedicated teams are estimated after a discovery call. You'll always get a written estimate before work starts.",
    },
    {
        question: "Do you provide support after launch?",
        answer: "Yes. Every project includes a 30-day warranty, and most clients continue on a monthly retainer for maintenance, monitoring and new features.",
    },
    {
        question: "Which tools do you use for communication?",
        answer: "Whatever your team already uses: Slack, Microsoft Teams, Jira, Linear, Notion, ClickUp or GitHub Projects.",
    },
];

export const securityPoints: Value[] = [
    { title: "NDA first", description: "Confidentiality agreements are signed before any detailed discussion." },
    { title: "Full IP transfer", description: "Code, designs and assets are assigned to you under contract." },
    { title: "GDPR & DPA", description: "Data Processing Agreements for UK and EU clients, privacy-by-design." },
    { title: "Least-privilege access", description: "Scoped credentials, 2FA everywhere and access revoked at handover." },
];

export const tools = ["Slack", "Microsoft Teams", "Jira", "Linear", "Notion", "Figma", "GitHub", "Google Meet", "Zoom", "Loom"];
