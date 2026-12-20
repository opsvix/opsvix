'use client'
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap, { ScrollTrigger } from "gsap/all";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import React, { useRef } from "react";
import { useContact } from "@/context/ContactContext";

const proof = ["Free 30-min strategy call", "Reply within 24 hours", "NDA & 100% IP ownership"];

const heroStats = [
  { count: "35+", title: "Organisations served" },
  { count: "4", title: "Regions, overlapping hours" }, // TODO: replace
  { count: "60+", title: "Products & automations shipped" }, // TODO: replace
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const Hero = () => {
  const contain = useRef<HTMLDivElement | null>(null);
  const { openContact } = useContact();

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);

      if (!contain.current) return;

      const triggerConfig = {
        trigger: document.documentElement,
        start: "top top",
        end: "40% top",
        scrub: true,
      };

      // Scale main container
      gsap.to(contain.current, {
        scale: 0.96,
        scrollTrigger: triggerConfig,
      });

      // Scale gradient at the same time
      gsap.to(".gradient", { scale: 1.2, scrollTrigger: triggerConfig });
    },
    { scope: contain }
  );

  return (
    <div className="w-full h-svh p-2.5 sm:p-4 md:p-5 fixed overflow-hidden">
      <div
        ref={contain}
        className="relative h-full rounded-3xl md:rounded-4xl inset-shadow-[0_0_100px] inset-shadow-blue-100 border border-blue-200 bg-linear-to-br from-blue-50 to-blue-100 flex flex-col overflow-hidden"
      >
        <div className="gradient bg-[#6CA4FF] absolute -translate-y-7/12 top-0 right-1/2 translate-x-1/2 w-225 rounded-full h-96 blur-3xl pointer-events-none"></div>
        <div className="gradient bg-[#0F31AF] absolute -translate-y-8/12 top-0 left-1/3 w-125 rounded-full h-96 blur-3xl pointer-events-none"></div>

        {/* Top bar: wordmark + always-visible CTA */}
        <div className="relative z-10 flex items-center justify-between px-5 md:px-10 pt-5 md:pt-7">
          <Link href="/" className="font-telegraf font-extrabold text-xl md:text-2xl tracking-tight text-blue-950">
            opsvix
          </Link>
          <button
            onClick={openContact}
            className="hidden sm:flex items-center gap-2 text-sm text-blue-950 bg-white/60 hover:bg-white border border-white backdrop-blur-md px-4 py-2 rounded-full transition-colors cursor-pointer"
          >
            Book a call <ArrowRight className="size-3.5" />
          </button>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 pb-24 md:pb-28">
          <motion.div
            {...fadeUp(0)}
            className="flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white px-3 py-1.5 rounded-full shadow-[0_4px_20px_rgba(15,49,175,0.08)] mb-5 md:mb-8 [@media(max-height:700px)]:mb-4"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[11px] sm:text-xs md:text-sm text-blue-900 font-telegraf">
              Trusted by 35+ organisations across 4 regions
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-telegraf text-[40px] leading-[1.05] sm:text-6xl md:text-7xl xl:text-[88px] xl:leading-[1.02] tracking-[-0.02em] max-w-5xl bg-clip-text text-transparent bg-linear-to-r from-[#0000A4] to-[#00003E] pb-2"
          >
            Build faster. Automate smarter.{" "}
            <span className="font-merriweather italic font-light tracking-[-0.03em] bg-clip-text text-transparent bg-linear-to-r from-[#1D4ED8] to-[#0F31AF]">
              Scale globally.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-4 md:mt-7 [@media(max-height:700px)]:mt-3 max-w-2xl text-base md:text-xl leading-relaxed text-blue-950/70 font-telegraf"
          >
            Your senior product, AI &amp; cloud team for companies in the US, UK &amp; Europe, the Gulf and
            Australia. Launch in weeks, with guaranteed <span className="whitespace-nowrap">time-zone</span> overlap.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-7 md:mt-10 [@media(max-height:700px)]:mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <button
              onClick={openContact}
              className="group flex items-center justify-center gap-2 h-12 md:h-14 px-7 md:px-8 rounded-full bg-black text-white text-sm md:text-base font-medium shadow-[0_10px_30px_rgba(0,0,62,0.25)] hover:bg-[#00003E] transition-colors cursor-pointer"
            >
              Book a free strategy call
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
            <Link
              href="/portfolio"
              className="flex items-center justify-center h-12 md:h-14 px-7 md:px-8 rounded-full bg-white/70 backdrop-blur-md border border-white text-blue-950 text-sm md:text-base font-medium hover:bg-white transition-colors"
            >
              See our work
            </Link>
          </motion.div>

          <motion.ul
            {...fadeUp(0.4)}
            className="mt-5 md:mt-6 [@media(max-height:700px)]:hidden flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs md:text-sm text-blue-950/60 font-telegraf"
          >
            {proof.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="size-3.5 text-emerald-600" /> {p}
              </li>
            ))}
          </motion.ul>
          {/* Stats strip (hidden on short screens so the CTAs always fit) */}
          <motion.div
            {...fadeUp(0.5)}
            className="hidden md:[@media(min-height:820px)]:grid mt-10 grid-cols-3 divide-x divide-blue-200/70 bg-white/50 backdrop-blur-md border border-white rounded-2xl"
          >
            {heroStats.map((s) => (
              <div key={s.title} className="px-8 py-3 text-center">
                <p className="font-telegraf text-2xl text-blue-900">{s.count}</p>
                <p className="text-xs text-blue-950/50 whitespace-nowrap">{s.title}</p>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
