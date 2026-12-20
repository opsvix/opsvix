"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { regions, CONTACT_EMAIL } from "@/lib/company";
import { useContact } from "@/context/ContactContext";

const company = [
    { label: "About", href: "/about" },
    { label: "Work", href: "/portfolio" },
    { label: "Industries", href: "/industries" },
    { label: "How We Work", href: "/process" },
    { label: "FAQ", href: "/process#faq" },
];

export function Footer() {
    const { openContact } = useContact();
    return (
        <footer className="relative z-20 w-full bg-[#fcfcfc] px-3 md:px-5 pb-32 pt-10">
            <div className="relative overflow-hidden rounded-4xl bg-linear-to-b from-[#0F31AF] to-[#00112e] px-6 md:px-14 pt-16 pb-10">
                <div className="absolute -top-40 left-1/3 w-225 h-96 rounded-full bg-[#6CA4FF]/30 blur-3xl pointer-events-none" />

                <div className="relative flex flex-col lg:flex-row justify-between gap-12 pb-14 border-b border-white/10">
                    <div className="flex flex-col gap-6 max-w-md">
                        <p className="font-telegraf text-4xl md:text-5xl text-white leading-tight">
                            Let&apos;s build what&apos;s <span className="font-merriweather italic">next</span>
                        </p>
                        <p className="text-blue-100/70 font-telegraf">
                            Partnering with companies across North America, Europe, the Middle East and Australia.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={openContact}
                                className="bg-white text-black text-sm px-6 py-2 rounded-full cursor-pointer hover:bg-blue-50 transition-colors"
                            >
                                Start a Project
                            </button>
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="text-white text-sm px-6 py-2 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
                            >
                                {CONTACT_EMAIL}
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-10 font-telegraf text-sm">
                        <div className="flex flex-col gap-3">
                            <p className="text-blue-200/60 uppercase tracking-widest text-xs">Services</p>
                            {services.map((s) => (
                                <Link key={s.slug} href={`/services/${s.slug}`} className="text-blue-50 hover:text-white">
                                    {s.title} {s.accent}
                                </Link>
                            ))}
                        </div>
                        <div className="flex flex-col gap-3">
                            <p className="text-blue-200/60 uppercase tracking-widest text-xs">Company</p>
                            {company.map((c) => (
                                <Link key={c.href} href={c.href} className="text-blue-50 hover:text-white">
                                    {c.label}
                                </Link>
                            ))}
                        </div>
                        <div className="flex flex-col gap-3 col-span-2 md:col-span-1">
                            <p className="text-blue-200/60 uppercase tracking-widest text-xs">Regions we serve</p>
                            {regions.map((r) => (
                                <p key={r.name} className="text-blue-50">
                                    {r.name} <span className="text-blue-200/50 font-mono text-xs">{r.timezone}</span>
                                </p>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="relative pt-8 flex flex-col-reverse md:flex-row justify-between gap-4 text-xs text-blue-200/60 font-telegraf">
                    <p>© {new Date().getFullYear()} Opsvix Solutions. All rights reserved.</p>
                    <a href="#" className="flex items-center gap-1 text-blue-100 hover:text-white w-fit">
                        Back to top <ArrowUpRight className="size-3 -rotate-45" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
