"use client";
import { Check } from "lucide-react";
import { engagementModels } from "@/lib/company";
import { SectionHeading } from "@/ui/section-heading";
import { Button } from "@/ui/button";
import { useContact } from "@/context/ContactContext";

const EngagementModels = () => {
    const { openContact } = useContact();
    return (
        <section id="engagement" className="w-full px-3 md:px-20 2xl:px-40 bg-[#fcfcfc]">
            <SectionHeading
                eyebrow="Engagement models"
                before="Flexible Ways to"
                accent="Work Together"
                sub="Start small with a discovery sprint, or bring on a dedicated team. Every model includes NDA, full IP transfer and transparent billing."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                {engagementModels.map((m, i) => {
                    const featured = i === 2;
                    return (
                        <div
                            key={m.title}
                            className={`relative flex flex-col gap-6 p-6 md:p-8 border overflow-hidden ${
                                featured
                                    ? "bg-linear-to-b from-[#0F31AF] to-[#00112e] border-transparent text-white"
                                    : "bg-white border-gray-200"
                            }`}
                        >
                            {featured && (
                                <div className="absolute -top-20 -right-10 w-60 h-40 rounded-full bg-[#6CA4FF]/50 blur-3xl pointer-events-none" />
                            )}
                            <div className="relative flex flex-col gap-2">
                                <p className={`text-xs uppercase tracking-widest ${featured ? "text-blue-200" : "text-blue-500"}`}>
                                    {m.bestFor}
                                </p>
                                <h3 className={`font-telegraf text-2xl ${featured ? "text-white" : "text-gray-900"}`}>{m.title}</h3>
                                <p className={`text-sm leading-relaxed ${featured ? "text-blue-100/80" : "text-gray-500"}`}>
                                    {m.description}
                                </p>
                            </div>
                            <ul className="relative flex flex-col gap-2 text-sm">
                                {m.points.map((p) => (
                                    <li key={p} className={`flex items-center gap-2 ${featured ? "text-blue-50" : "text-gray-700"}`}>
                                        <Check className={`size-4 ${featured ? "text-blue-300" : "text-blue-600"}`} /> {p}
                                    </li>
                                ))}
                            </ul>
                            <div
                                className={`relative mt-auto pt-5 border-t flex justify-between text-sm ${
                                    featured ? "border-white/15 text-blue-100" : "border-gray-200 text-gray-500"
                                }`}
                            >
                                <span>{m.commitment}</span>
                                <span>{m.billing}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="w-full flex justify-center mt-14">
                <Button onClick={openContact}>Get a Proposal</Button>
            </div>
        </section>
    );
};

export default EngagementModels;
