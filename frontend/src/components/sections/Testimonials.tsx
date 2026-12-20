import { Quote } from "lucide-react";
import { testimonials } from "@/lib/company";
import { SectionHeading } from "@/ui/section-heading";

const Testimonials = () => {
    return (
        <section id="testimonials" className="w-full px-3 md:px-20 2xl:px-40 bg-[#fcfcfc]">
            <SectionHeading eyebrow="Client voices" before="What Our" accent="Partners" after="Say" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {testimonials.map((t, i) => (
                    <figure
                        key={i}
                        className="flex flex-col justify-between gap-10 p-6 md:p-8 bg-white border border-gray-200 bg-dot-8-s-2-neutral-200/40"
                    >
                        <Quote className="size-8 text-blue-300" />
                        <blockquote className="font-merriweather italic text-lg md:text-xl text-gray-800 leading-relaxed">
                            &ldquo;{t.quote}&rdquo;
                        </blockquote>
                        <figcaption className="flex items-center gap-4 pt-6 border-t border-gray-200">
                            <span className="size-11 rounded-full bg-linear-to-br from-[#6CA4FF] to-[#0F31AF] shrink-0" />
                            <span className="flex flex-col">
                                <span className="font-telegraf text-gray-900">{t.name}</span>
                                <span className="text-sm text-gray-500">
                                    {t.role}, {t.company} · {t.country}
                                </span>
                            </span>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
