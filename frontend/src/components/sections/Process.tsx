import Link from "next/link";
import { processSteps } from "@/lib/company";
import { SectionHeading } from "@/ui/section-heading";
import { Button } from "@/ui/button";

/** `limit` shows a condensed version (home), full list on /process. */
const Process = ({ limit, showCta = true }: { limit?: number; showCta?: boolean }) => {
    const steps = limit ? processSteps.slice(0, limit) : processSteps;
    return (
        <section id="process" className="w-full px-3 md:px-20 2xl:px-40 bg-[#fcfcfc]">
            <SectionHeading
                eyebrow="How we work"
                before="A Process Built for"
                accent="Remote Partnerships"
                sub="Clear milestones, weekly demos and written updates, designed for teams working across time zones from day one."
            />
            <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
                {steps.map((step, i) => (
                    <div key={step.title} className="bg-white p-6 md:p-8 flex flex-col gap-6 min-h-64">
                        <div className="flex items-center justify-between">
                            <span className="size-11 rounded-full bg-linear-to-br from-blue-50 to-blue-100 border border-blue-200 text-blue-800 flex items-center justify-center font-telegraf">
                                {i + 1}
                            </span>
                            <span className="text-xs uppercase tracking-widest text-blue-500">{step.duration}</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-telegraf text-2xl text-gray-900">{step.title}</h3>
                            <p className="text-gray-500 leading-relaxed font-telegraf">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            {showCta && (
                <div className="w-full flex justify-center mt-14">
                    <Button asChild>
                        <Link href="/process">See How We Work</Link>
                    </Button>
                </div>
            )}
        </section>
    );
};

export default Process;
