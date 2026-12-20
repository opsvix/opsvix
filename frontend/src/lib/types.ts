export interface ProjectResult {
    count: string;
    title: string;
}

export interface Project {
    id: number;
    title: string;
    slug: string;
    color: string;
    textColor?: string;
    description: string;
    image: string[];
    services: string[];
    insights?: string;
    features?: string[];
    design_strategy?: string;
    industry?: string;
    region?: string;
    results?: ProjectResult[];
    url?: string;
}

export interface FaqItem {
    question: string;
    answer: string;
}

export interface Service {
    slug: string;
    title: string;
    accent: string;
    tagline: string;
    overview: string;
    deliverables: string[];
    stack: string[];
    outcomes: { count: string; title: string }[];
    faqs: FaqItem[];
    relatedProjects: string[];
    chip: string;
}

export interface Industry {
    slug: string;
    title: string;
    summary: string;
    challenges: string[];
    solutions: string[];
    services: string[];
    image: string;
}

export interface Stat {
    count: string;
    title: string;
}

export interface Region {
    name: string;
    countries: string;
    timezone: string;
    overlap: string;
    currency: string;
}

export interface EngagementModel {
    title: string;
    bestFor: string;
    description: string;
    points: string[];
    commitment: string;
    billing: string;
}

export interface ProcessStep {
    title: string;
    duration: string;
    description: string;
}

export interface Testimonial {
    quote: string;
    name: string;
    role: string;
    company: string;
    country: string;
}

export interface Value {
    title: string;
    description: string;
}

export interface TeamMember {
    name: string;
    role: string;
    initials: string;
}
