import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { SectionHeading } from "@/ui/section-heading";
import { Label } from "@/ui/label";

export const ServiceCard = ({ service, index }: { service: (typeof services)[number]; index: number }) => (
    <Link
        href={`/services/${service.slug}`}
        className="group relative flex flex-col justify-between gap-6 md:gap-10 bg-white border border-gray-200 p-6 md:p-8 md:min-h-80 overflow-hidden transition-colors hover:border-blue-300"
    >
        <div className="absolute -top-24 -right-24 size-56 rounded-full bg-[#6CA4FF]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#6CA4FF]/40" />
        <div className="relative flex items-start justify-between">
            <span className="font-mono text-sm text-gray-400">0{index + 1}</span>
            <span className="size-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 transition-all group-hover:bg-black group-hover:text-white group-hover:border-black">
                <ArrowUpRight className="size-4" />
            </span>
        </div>
        <div className="relative flex flex-col gap-4">
            <h3 className="font-telegraf text-2xl md:text-3xl text-blue-900 leading-tight">
                {service.title} <span className="font-merriweather italic">{service.accent}</span>
            </h3>
            <p className="text-gray-500 font-telegraf leading-relaxed">{service.tagline}</p>
            <div className="flex flex-wrap gap-1.5">
                {service.stack.slice(0, 4).map((s) => (
                    <Label key={s} text={s} size="xs" />
                ))}
            </div>
        </div>
    </Link>
);

const ServicesOverview = () => {
    return (
        <section id="services" className="w-full px-3 md:px-20 2xl:px-40 bg-[#fcfcfc]">
            <SectionHeading
                eyebrow="What we do"
                before="Capabilities to"
                accent="Design, Build"
                after="& Scale"
                sub="One senior, cross-functional team for product, AI and cloud. Work with us end-to-end or plug us in where you need us most."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {services.map((service, i) => (
                    <ServiceCard key={service.slug} service={service} index={i} />
                ))}
            </div>
        </section>
    );
};

export default ServicesOverview;
