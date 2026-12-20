import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowLeft } from "lucide-react";
import CustomLayout from "@/layout/CustomLayout";
import { PageHero } from "@/ui/page-hero";
import { getService, services } from "@/lib/services";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/ui/section-heading";
import { StatRow } from "@/ui/stat-row";
import { Label } from "@/ui/label";
import { Faq } from "@/ui/accordion";
import Grid from "@/components/PortfolioGrid";
import Card from "@/components/projectCard";
import { ServiceCard } from "@/components/sections/ServicesOverview";
import CtaBand from "@/components/sections/CtaBand";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) return {};
    return {
        title: `${service.title} ${service.accent}`,
        description: service.tagline,
    };
}

export default async function ServicePage({ params }: Props) {
    const { slug } = await params;
    const service = getService(slug);
    if (!service) notFound();

    const related = projects.filter((p) => service.relatedProjects.includes(p.slug));
    const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

    return (
        <CustomLayout className="bg-[#fcfcfc]">
            <PageHero
                eyebrow="Service"
                title={
                    <>
                        {service.title} <span className="font-merriweather italic">{service.accent}</span>
                    </>
                }
                sub={service.tagline}
            />

            <section className="w-full px-3 md:px-20 2xl:px-40 pt-16 md:pt-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
                <div className="flex flex-col gap-6">
                    <Link href="/services" className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-700 w-fit">
                        <ArrowLeft className="size-4" /> All services
                    </Link>
                    <h2 className="font-telegraf text-3xl md:text-4xl text-blue-900 leading-tight">Overview</h2>
                    <p className="font-telegraf font-light text-xl md:text-2xl text-gray-800 leading-relaxed">{service.overview}</p>
                </div>
                <div className="flex flex-col gap-6 bg-white border border-gray-200 p-6 md:p-10 bg-dot-8-s-2-neutral-200/40">
                    <h3 className="font-telegraf text-2xl text-gray-900">What you get</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-3 text-gray-700 font-telegraf">
                                <Check className="size-5 text-blue-600 shrink-0 mt-0.5" /> {d}
                            </li>
                        ))}
                    </ul>
                    <div className="pt-6 border-t border-gray-200 flex flex-col gap-3">
                        <p className="text-sm uppercase tracking-widest text-gray-400">Tech stack</p>
                        <div className="flex flex-wrap gap-2">
                            {service.stack.map((t) => (
                                <Label key={t} text={t} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full px-3 md:px-20 2xl:px-40 py-20 md:py-28">
                <div className="border-y border-gray-200 py-14">
                    <StatRow items={service.outcomes} />
                </div>
            </section>

            {related.length > 0 && (
                <section className="w-full px-3 md:px-20 2xl:px-40">
                    <SectionHeading before="Related" accent="Case Studies" className="pt-0 md:pt-0" />
                    <Grid>
                        {related.map((p) => (
                            <Card key={p.id} project={p} />
                        ))}
                    </Grid>
                </section>
            )}

            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading before="Common" accent="Questions" />
                <Faq items={service.faqs} />
            </section>

            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading before="Explore Other" accent="Services" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {others.map((s) => (
                        <ServiceCard key={s.slug} service={s} index={services.indexOf(s)} />
                    ))}
                </div>
            </section>

            <CtaBand />
        </CustomLayout>
    );
}
