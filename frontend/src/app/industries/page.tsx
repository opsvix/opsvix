import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CustomLayout from "@/layout/CustomLayout";
import { PageHero } from "@/ui/page-hero";
import { industries } from "@/lib/industries";
import { getService } from "@/lib/services";
import { projects } from "@/lib/data";
import GlobalDelivery from "@/components/sections/GlobalDelivery";
import CtaBand from "@/components/sections/CtaBand";

export const metadata: Metadata = {
    title: "Industries",
    description:
        "Digital products, AI and automation for SaaS, real estate, hospitality, food-tech, e-commerce and healthcare companies worldwide.",
};

export default function IndustriesPage() {
    return (
        <CustomLayout className="bg-[#fcfcfc]">
            <PageHero
                eyebrow="Industries"
                title={
                    <>
                        Deep context in the <br />
                        <span className="font-merriweather italic">markets you serve</span>
                    </>
                }
                sub="We've helped teams across six industries ship products, automate operations and use AI where it actually pays off."
                chips={industries.map((i) => ({ text: i.title, className: "bg-white/70 text-blue-700" }))}
            />

            {industries.map((industry, idx) => {
                const caseStudy = projects.find((p) => p.industry === industry.title);
                const reversed = idx % 2 === 1;
                return (
                    <section
                        key={industry.slug}
                        id={industry.slug}
                        className="scroll-mt-10 w-full px-3 md:px-20 2xl:px-40 py-16 md:py-24 border-b border-gray-200 last:border-b-0"
                    >
                        <div className={`flex flex-col gap-10 lg:gap-20 ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
                            <div className="lg:w-1/2 relative h-72 md:h-[460px] overflow-hidden border border-gray-200">
                                <Image
                                    src={industry.image}
                                    alt={industry.title}
                                    fill
                                    sizes="(min-width: 1024px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="lg:w-1/2 flex flex-col gap-6 justify-center">
                                <span className="font-mono text-sm text-gray-400">0{idx + 1}</span>
                                <h2 className="font-telegraf text-3xl md:text-5xl leading-tight bg-clip-text text-transparent bg-linear-to-r from-[#0000A4] to-[#00003E]">
                                    {industry.title}
                                </h2>
                                <p className="font-telegraf text-lg text-gray-600 leading-relaxed">{industry.summary}</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                                    <div className="flex flex-col gap-3">
                                        <p className="text-xs uppercase tracking-widest text-gray-400">Challenges</p>
                                        {industry.challenges.map((c) => (
                                            <p key={c} className="text-gray-700 font-telegraf border-l-2 border-gray-200 pl-3">
                                                {c}
                                            </p>
                                        ))}
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <p className="text-xs uppercase tracking-widest text-blue-500">How we help</p>
                                        {industry.solutions.map((s) => (
                                            <p key={s} className="text-gray-900 font-telegraf border-l-2 border-blue-400 pl-3">
                                                {s}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 pt-4">
                                    {industry.services.map((slug) => {
                                        const s = getService(slug);
                                        if (!s) return null;
                                        return (
                                            <Link
                                                key={slug}
                                                href={`/services/${slug}`}
                                                className={`${s.chip} px-3 py-1 text-sm flex items-center gap-1 hover:opacity-80`}
                                            >
                                                {s.title} {s.accent} <ArrowUpRight className="size-3" />
                                            </Link>
                                        );
                                    })}
                                </div>
                                {caseStudy && (
                                    <Link
                                        href={`/portfolio/${caseStudy.slug}`}
                                        className="text-blue-700 underline underline-offset-4 font-telegraf w-fit"
                                    >
                                        Read the {caseStudy.title} case study
                                    </Link>
                                )}
                            </div>
                        </div>
                    </section>
                );
            })}

            <GlobalDelivery />
            <CtaBand />
        </CustomLayout>
    );
}
