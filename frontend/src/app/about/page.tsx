import type { Metadata } from "next";
import CustomLayout from "@/layout/CustomLayout";
import { PageHero } from "@/ui/page-hero";
import { SectionHeading } from "@/ui/section-heading";
import { stats, team, values } from "@/lib/company";
import { StatRow } from "@/ui/stat-row";
import { Carousel } from "@/app/feature/About";
import GlobalDelivery from "@/components/sections/GlobalDelivery";
import Testimonials from "@/components/sections/Testimonials";
import CtaBand from "@/components/sections/CtaBand";

export const metadata: Metadata = {
    title: "About",
    description:
        "Opsvix Solutions is a product, AI and cloud engineering partner for companies across North America, Europe, the Middle East and Australia.",
};

export default function AboutPage() {
    return (
        <CustomLayout className="bg-[#fcfcfc]">
            <PageHero
                eyebrow="About Opsvix"
                title={
                    <>
                        A global partner with <br />
                        <span className="font-merriweather italic">builder&apos;s mindset</span>
                    </>
                }
                sub="We're a team of engineers, designers and AI specialists helping companies around the world turn ideas into products people love to use."
            />

            {/* Story — TODO: replace with the founders' real story */}
            <section className="w-full px-3 md:px-20 2xl:px-40 pt-16 md:pt-28 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-20">
                <div className="lg:col-span-2">
                    <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-blue-500 bg-blue-50 px-3 py-1 font-telegraf w-fit">
                        Our story
                    </p>
                </div>
                <div className="lg:col-span-3 flex flex-col gap-6 font-telegraf font-light text-xl md:text-2xl text-gray-800 leading-relaxed">
                    <p>
                        Opsvix started with a simple observation: great companies everywhere struggle to find a technology
                        partner that is senior, reliable <em className="font-merriweather">and</em> easy to work with
                        across time zones.
                    </p>
                    <p className="text-gray-500">
                        Today we partner with founders, scale-ups and established businesses to design, build and scale
                        digital products through strong engineering, practical AI and reliable cloud systems, with the
                        accountability of an in-house team and the flexibility of a studio.
                    </p>
                </div>
            </section>

            <section className="w-full px-3 md:px-20 2xl:px-40 py-20 md:py-28">
                <div className="border-y border-gray-200 py-14 bg-dot-8-s-2-neutral-200/50">
                    <StatRow items={stats} />
                </div>
            </section>

            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading eyebrow="Values" before="What We" accent="Stand For" className="pt-0 md:pt-0" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
                    {values.map((v, i) => (
                        <div key={v.title} className="bg-white p-6 md:p-8 flex flex-col gap-4 min-h-56">
                            <span className="font-mono text-sm text-gray-400">0{i + 1}</span>
                            <h3 className="font-telegraf text-2xl text-blue-900">{v.title}</h3>
                            <p className="text-gray-500 font-telegraf leading-relaxed">{v.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="w-full px-3 md:px-20 2xl:px-40">
                <SectionHeading
                    eyebrow="Leadership"
                    before="The People"
                    accent="Behind the Work"
                    sub="A senior core team that stays involved in every engagement, from first call to launch."
                />
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {team.map((m, i) => (
                        <div key={i} className="flex flex-col gap-4">
                            <div className="aspect-4/5 rounded-2xl border border-blue-200 bg-linear-to-br from-blue-50 to-blue-100 flex items-center justify-center overflow-hidden relative">
                                <div className="absolute -top-10 w-40 h-24 rounded-full bg-[#6CA4FF]/60 blur-2xl" />
                                <span className="relative font-merriweather italic text-4xl text-blue-800">{m.initials}</span>
                            </div>
                            <div>
                                <p className="font-telegraf text-lg text-gray-900">{m.name}</p>
                                <p className="text-sm text-gray-500">{m.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="w-full px-3 md:px-20 2xl:px-40 pt-20 md:pt-28">
                <Carousel />
            </section>

            <GlobalDelivery />
            <Testimonials />
            <CtaBand />
        </CustomLayout>
    );
}
