import { Clock, Globe2, Wallet } from "lucide-react";
import { regions } from "@/lib/company";
import { Typograph } from "@/ui/typograph";

const GlobalDelivery = () => {
    return (
        <section id="global" className="w-full px-3 md:px-20 2xl:px-40 py-20 md:py-28 bg-[#fcfcfc]">
            <div className="relative overflow-hidden rounded-4xl bg-linear-to-b from-[#0F31AF] to-[#00112e] px-6 md:px-14 py-16 md:py-20">
                <div className="absolute -top-40 -right-20 w-125 h-96 rounded-full bg-[#6CA4FF]/40 blur-3xl pointer-events-none" />
                <div className="relative flex flex-col lg:flex-row gap-12 lg:gap-20">
                    <div className="lg:w-2/5 flex flex-col gap-6">
                        <p className="w-fit text-xs md:text-sm uppercase tracking-[0.2em] text-blue-100 bg-white/10 px-3 py-1 font-telegraf">
                            Global delivery
                        </p>
                        <Typograph variant="heading" className="pt-0! md:pt-0! text-start text-white bg-none text-4xl md:text-5xl">
                            Your hours, <span className="font-merriweather italic">our hours</span>
                        </Typograph>
                        <Typograph className="text-blue-100/80 text-base md:text-lg leading-relaxed">
                            We work with companies across four regions. Every engagement gets guaranteed overlap hours, a named
                            lead and async updates, so work keeps moving while you sleep.
                        </Typograph>
                        <ul className="flex flex-col gap-3 text-blue-50 font-telegraf">
                            <li className="flex items-center gap-3"><Clock className="size-4 text-blue-300" /> Guaranteed daily overlap</li>
                            <li className="flex items-center gap-3"><Globe2 className="size-4 text-blue-300" /> English-first communication</li>
                            <li className="flex items-center gap-3"><Wallet className="size-4 text-blue-300" /> Invoicing in your currency</li>
                        </ul>
                    </div>
                    <div className="lg:w-3/5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {regions.map((r) => (
                            <div
                                key={r.name}
                                className="flex flex-col gap-4 p-6 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md inset-shadow-[0_0_20px] inset-shadow-white/5"
                            >
                                <div className="flex items-center justify-between">
                                    <h3 className="font-telegraf text-xl text-white">{r.name}</h3>
                                    <span className="font-mono text-xs text-blue-200">{r.timezone}</span>
                                </div>
                                <p className="text-blue-100/70 text-sm">{r.countries}</p>
                                <div className="mt-auto flex flex-col gap-1 pt-4 border-t border-white/10 text-sm">
                                    <p className="text-blue-50">{r.overlap}</p>
                                    <p className="text-blue-200/70">Billing: {r.currency}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GlobalDelivery;
