import { Service } from "./types";

// Copy is drafted placeholder content. Outcome numbers are TODO: replace with real figures before launch.
export const services: Service[] = [
    {
        slug: "product-engineering",
        title: "Product",
        accent: "Engineering",
        chip: "bg-blue-50 text-blue-500",
        tagline: "From MVP to scale-ready platforms, built by a senior team that ships every week.",
        overview:
            "We design, build and scale web and mobile products for founders and growing companies. One cross-functional squad covers product strategy, UX, frontend, backend and QA, so you get a working product without assembling a team yourself.",
        deliverables: [
            "MVP scoping & technical roadmap",
            "Web apps (Next.js, React)",
            "Mobile apps (React Native, Flutter)",
            "APIs & backend services",
            "Automated testing & QA",
            "Post-launch support & iteration",
        ],
        stack: ["Next.js", "React", "Node.js", "TypeScript", "React Native", "PostgreSQL", "MongoDB"],
        outcomes: [
            { count: "8–12 wk", title: "Typical MVP timeline" }, // TODO: replace
            { count: "Weekly", title: "Demo & release cadence" },
            { count: "100%", title: "IP & code ownership" },
        ],
        faqs: [
            {
                question: "Can you take over an existing codebase?",
                answer: "Yes. We start with a 1–2 week code and architecture audit, share a written report, then propose a stabilisation and roadmap plan.",
            },
            {
                question: "Who owns the code?",
                answer: "You do. All IP is assigned to you under the contract and code lives in your repositories from day one.",
            },
        ],
        relatedProjects: ["plateup", "task-organiser"],
    },
    {
        slug: "ai-systems",
        title: "AI Systems &",
        accent: "LLM Apps",
        chip: "bg-pink-50 text-pink-500",
        tagline: "Practical AI that ships to production: copilots, RAG search and intelligent agents.",
        overview:
            "We help teams move from AI experiments to reliable production features. We build retrieval-augmented assistants, document intelligence, AI agents and model integrations with proper evaluation, guardrails and cost control.",
        deliverables: [
            "AI opportunity workshop",
            "RAG & knowledge assistants",
            "AI agents & tool integrations",
            "Document & data extraction",
            "Evaluation, guardrails & monitoring",
            "Model cost & latency optimisation",
        ],
        stack: ["Claude", "OpenAI", "LangChain", "Vector DBs", "Python", "FastAPI", "Vercel AI SDK"],
        outcomes: [
            { count: "4 wk", title: "Proof-of-concept to pilot" }, // TODO: replace
            { count: "60%", title: "Avg. time saved on manual tasks" }, // TODO: replace
            { count: "GDPR", title: "Privacy-aware data handling" },
        ],
        faqs: [
            {
                question: "Is our data used to train models?",
                answer: "No. We use enterprise API tiers with zero data retention where available, and can deploy within your own cloud account.",
            },
            {
                question: "How do you measure AI quality?",
                answer: "Every AI feature ships with an evaluation set and automated checks, so accuracy is tracked release over release, not guessed.",
            },
        ],
        relatedProjects: ["task-organiser", "map-my-property"],
    },
    {
        slug: "ai-automation",
        title: "AI Automation",
        accent: "Infrastructure",
        chip: "bg-violet-50 text-violet-800",
        tagline: "Automate the repetitive work across sales, operations and support.",
        overview:
            "We map your workflows, find the high-volume manual steps, and replace them with reliable automations that connect your CRM, email, spreadsheets and internal tools, with humans in the loop where it matters.",
        deliverables: [
            "Workflow audit & ROI model",
            "CRM & lead automation",
            "Support triage & auto-replies",
            "Back-office & finance automations",
            "Internal tools & admin dashboards",
            "Monitoring & alerting",
        ],
        stack: ["n8n", "Make", "Zapier", "HubSpot", "Salesforce", "Python", "Google Workspace"],
        outcomes: [
            { count: "20+ hrs", title: "Saved per team, per week" }, // TODO: replace
            { count: "3×", title: "Faster lead response" }, // TODO: replace
            { count: "24/7", title: "Always-on workflows" },
        ],
        faqs: [
            {
                question: "Do we need to change our tools?",
                answer: "Usually not. We work with the tools you already pay for and only recommend changes where they clearly reduce cost or risk.",
            },
        ],
        relatedProjects: ["map-my-property"],
    },
    {
        slug: "cloud-devops",
        title: "Cloud &",
        accent: "DevOps",
        chip: "bg-sky-50 text-sky-600",
        tagline: "Secure, observable and cost-efficient infrastructure on AWS, GCP, Azure and Vercel.",
        overview:
            "We set up and run cloud infrastructure that scales with you: CI/CD pipelines, infrastructure as code, monitoring and cost optimisation, so your team can deploy confidently many times a day.",
        deliverables: [
            "Cloud architecture & migration",
            "CI/CD pipelines",
            "Infrastructure as code",
            "Monitoring, logging & alerting",
            "Security hardening & backups",
            "Cloud cost optimisation",
        ],
        stack: ["AWS", "GCP", "Azure", "Vercel", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
        outcomes: [
            { count: "30%", title: "Avg. cloud cost reduction" }, // TODO: replace
            { count: "99.9%", title: "Uptime targets" },
            { count: "<15 min", title: "Deploy time" }, // TODO: replace
        ],
        faqs: [
            {
                question: "Can you work inside our cloud account?",
                answer: "Yes. We work with least-privilege access inside your own accounts, so you keep full control and visibility.",
            },
        ],
        relatedProjects: ["plateup"],
    },
    {
        slug: "ui-ux-design",
        title: "UI/UX &",
        accent: "Brand",
        chip: "bg-amber-50 text-amber-600",
        tagline: "Brand identities and product experiences that make your story easy to buy into.",
        overview:
            "We shape brand identities and narratives, then carry them through to the product: research, UX flows, design systems and high-fidelity interfaces your engineers can build without guesswork.",
        deliverables: [
            "Brand identity & guidelines",
            "User research & UX audits",
            "Wireframes & prototypes",
            "Design systems in Figma",
            "Marketing websites",
            "Usability testing",
        ],
        stack: ["Figma", "Framer", "Adobe CC", "Tailwind", "GSAP", "Webflow"],
        outcomes: [
            { count: "2–4 wk", title: "Brand sprint" },
            { count: "+35%", title: "Avg. conversion uplift" }, // TODO: replace
            { count: "1", title: "Single source design system" },
        ],
        faqs: [
            {
                question: "Do you only design, or also build?",
                answer: "Both. Designers and engineers sit in the same squad, so what's designed is what ships.",
            },
        ],
        relatedProjects: ["plateup", "map-my-property", "task-organiser"],
    },
    {
        slug: "data-analytics",
        title: "Data &",
        accent: "Analytics",
        chip: "bg-emerald-50 text-emerald-600",
        tagline: "Dashboards and data pipelines that turn scattered data into decisions.",
        overview:
            "We connect your data sources, model them properly and build AI-assisted dashboards your leadership team actually uses, from sales and operations KPIs to customer analytics.",
        deliverables: [
            "Data audit & KPI framework",
            "ETL / ELT pipelines",
            "Data warehouse setup",
            "AI analytics dashboards",
            "Self-serve reporting",
            "Forecasting & insights",
        ],
        stack: ["BigQuery", "Snowflake", "dbt", "Metabase", "Power BI", "Looker Studio", "Python"],
        outcomes: [
            { count: "1", title: "Single source of truth" },
            { count: "Daily", title: "Automated reporting" },
            { count: "-80%", title: "Time spent on manual reports" }, // TODO: replace
        ],
        faqs: [
            {
                question: "We have data in many tools. Where do we start?",
                answer: "With a short data audit: we list your sources, define the 10–15 KPIs that matter and build from there.",
            },
        ],
        relatedProjects: ["map-my-property"],
    },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
