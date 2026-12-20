import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import CustomLayout from "@/layout/CustomLayout";
import { PageHero } from "@/ui/page-hero";
import { SectionHeading } from "@/ui/section-heading";
import { engagementModels, securityPoints, tools } from "@/lib/company";
import { Label } from "@/ui/label";
import Process from "@/components/sections/Process";
import EngagementModels from "@/components/sections/EngagementModels";
import FaqSection from "@/components/sections/FaqSection";
import CtaBand from "@/components/sections/CtaBand";

export const metadata: Metadata = {
    title: "How We Work",
    description:
        "Our delivery process, engagement models, communication, security and FAQs for international clients: NDA, IP transfer, GDPR, time zones and payments.",
};

// Comparison table rows: which model includes which feature.
const comparison: { feature: string; values: boolean[] }[] = [
    { feature: "Fixed budget", values: [true, true, false, false] },
    { feature: "Flexible scope", values: [false, false, true, true] },
    { feature: "Dedicated project lead", values: [true, true, true, true] },
    { feature: "Weekly demos", values: [true, true, true, false] },
    { feature: "Scale team up / down", values: [false, false, true, true] },
    { feature: "NDA & full IP transfer", values: [true, true, true, true] },
];

export default function ProcessPage() {
    return (
        <CustomLayout className="bg-[#fcfcfc]">
            <PageHero
                eyebrow="How we work"
                title={
                    <>
                        Transparent delivery, <br />
                        <span className="font-merriweather italic">across every time zone</span>
                    </>
                }
                sub="From the first call to long-term growth, here's exactly what working with Opsvix looks like."
            />

            <Process showCta={false} />
            <EngagementModels />

            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading before="Compare" accent="Engagement Models" />
                <div className="overflow-x-auto no-scrollbar border border-gray-200 bg-white">
                    <table className="w-full min-w-[640px] text-left font-telegraf">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="p-4 md:p-6 text-gray-400 font-normal text-sm uppercase tracking-widest">Feature</th>
                                {engagementModels.map((m) => (
                                    <th key={m.title} className="p-4 md:p-6 text-gray-900 font-normal">
                                        {m.title}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {comparison.map((row) => (
                                <tr key={row.feature} className="border-b border-gray-100 last:border-b-0">
                                    <td className="p-4 md:p-6 text-gray-700">{row.feature}</td>
                                    {row.values.map((v, i) => (
                                        <td key={i} className="p-4 md:p-6">
                                            {v ? <Check className="size-5 text-blue-600" /> : <Minus className="size-5 text-gray-300" />}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                            <tr className="bg-blue-50/50">
                                <td className="p-4 md:p-6 text-gray-700">Typical commitment</td>
                                {engagementModels.map((m) => (
                                    <td key={m.title} className="p-4 md:p-6 text-blue-800 text-sm">
                                        {m.commitment}
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading
                    eyebrow="Security & compliance"
                    before="Your IP and data,"
                    accent="Protected"
                    sub="Working with an overseas partner shouldn't mean taking on risk. These are standard in every engagement."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {securityPoints.map((p) => (
                        <div key={p.title} className="p-6 md:p-8 bg-white border border-gray-200 flex flex-col gap-3">
                            <span className="size-10 rounded-full bg-linear-to-br from-blue-50 to-blue-100 border border-blue-200 flex items-center justify-center">
                                <Check className="size-4 text-blue-700" />
                            </span>
                            <h3 className="font-telegraf text-xl text-gray-900">{p.title}</h3>
                            <p className="text-gray-500 font-telegraf leading-relaxed">{p.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading
                    eyebrow="Communication"
                    before="We Work in"
                    accent="Your Tools"
                    sub="Daily async updates, a weekly demo, and a monthly roadmap review, in the tools your team already uses."
                />
                <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
                    {tools.map((t) => (
                        <Label key={t} text={t} />
                    ))}
                </div>
            </section>

            <FaqSection />
            <CtaBand />
        </CustomLayout>
    );
}
