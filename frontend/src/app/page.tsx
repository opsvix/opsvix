'use client'
import Hero from "./feature/Hero";
import About from "./feature/About";
import Services from "./feature/Services";
import CustomLayout from "@/layout/CustomLayout";
import ServicesOverview from "@/components/sections/ServicesOverview";
import Stats from "@/components/sections/Stats";
import IndustriesStrip from "@/components/sections/IndustriesStrip";
import Process from "@/components/sections/Process";
import GlobalDelivery from "@/components/sections/GlobalDelivery";
import Testimonials from "@/components/sections/Testimonials";
import EngagementModels from "@/components/sections/EngagementModels";
import FaqSection from "@/components/sections/FaqSection";
import CtaBand from "@/components/sections/CtaBand";

export default function Home() {
  return (
    <div className="  bg-zinc-50 font-sans ">
      <Hero />
      <div className="h-svh w-full"></div>
      <CustomLayout className="bg-[#fcfcfc] ">
        <About />
        <ServicesOverview />
        <Stats />
        <Services />
        <IndustriesStrip />
        <Process limit={3} />
        <GlobalDelivery />
        <Testimonials />
        <EngagementModels />
        <FaqSection limit={4} showMore />
        <CtaBand />
      </CustomLayout>

    </div>
  );
}
