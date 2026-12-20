import type { Metadata } from "next";
import CustomLayout from "@/layout/CustomLayout";
import { PageHero } from "@/ui/page-hero";
import { services } from "@/lib/services";
import { ServiceCard } from "@/components/sections/ServicesOverview";
import { SectionHeading } from "@/ui/section-heading";
import Process from "@/components/sections/Process";
import EngagementModels from "@/components/sections/EngagementModels";
import CtaBand from "@/components/sections/CtaBand";
import { Label } from "@/ui/label";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Product engineering, AI systems, AI automation, cloud & DevOps, UI/UX and data analytics for companies in the US, UK, Europe, the Middle East and Australia.",
};

const allStack = Array.from(new Set(services.flatMap((s) => s.stack)));

export default function ServicesPage() {
    return (
        <CustomLayout className="bg-[#fcfcfc]">
            <PageHero
                eyebrow="Services"
                title={
                    <>
                        Engineering, AI & Design <br /> under <span className="font-merriweather italic">one roof</span>
                    </>
                }
                sub="Six practices, one accountable team. We help international companies launch products, automate operations and scale on the cloud."
                chips={services.map((s) => ({ text: `${s.title} ${s.accent}`, className: s.chip }))}
            />
            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading
                    before="Choose a"
                    accent="Starting Point"
                    sub="Each practice can run as a standalone project or as part of a dedicated, cross-functional team."
                />
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {services.map((service, i) => (
                        <ServiceCard key={service.slug} service={service} index={i} />
                    ))}
                </div>
            </section>
            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading before="Technology We" accent="Work With" />
                <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
                    {allStack.map((t) => (
                        <Label key={t} text={t} />
                    ))}
                </div>
            </section>
            <Process />
            <EngagementModels />
            <CtaBand />
        </CustomLayout>
    );
}
