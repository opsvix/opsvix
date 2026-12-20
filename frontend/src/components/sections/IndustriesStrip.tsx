import Link from "next/link";
import Image from "next/image";
import { industries } from "@/lib/industries";
import { SectionHeading } from "@/ui/section-heading";
import { Button } from "@/ui/button";

const IndustriesStrip = () => {
    return (
        <section id="industries" className="w-full px-3 md:px-20 2xl:px-40 bg-[#fcfcfc]">
            <SectionHeading
                eyebrow="Industries"
                before="Built for teams in"
                accent="Every Market"
                sub="We bring patterns that already work in your industry, so you don't pay for us to learn your business from scratch."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {industries.map((industry) => (
                    <Link
                        key={industry.slug}
                        href={`/industries#${industry.slug}`}
                        className="group relative h-72 overflow-hidden border border-gray-200"
                    >
                        <Image
                            src={industry.image}
                            alt={industry.title}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-[#00112e]/90 via-[#00112e]/30 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-6 flex flex-col gap-2">
                            <h3 className="font-telegraf text-2xl text-white">{industry.title}</h3>
                            <p className="text-white/70 text-sm leading-relaxed line-clamp-2">{industry.summary}</p>
                        </div>
                    </Link>
                ))}
            </div>
            <div className="w-full flex justify-center mt-14">
                <Button asChild>
                    <Link href="/industries">Explore Industries</Link>
                </Button>
            </div>
        </section>
    );
};

export default IndustriesStrip;
