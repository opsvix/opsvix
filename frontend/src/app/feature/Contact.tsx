'use client'
import { useContact } from "@/context/ContactContext";
import { Button } from "@/ui/button";
import { Typograph } from "@/ui/typograph";

const Contact = () => {
  const { openContact } = useContact();

  return <div className="w-full h-full flex flex-col items-center justify-center gap-8 md:gap-10 px-5">
    <Typograph variant="heading" className="pt-0! md:pt-0! text-[34px] sm:text-5xl lg:text-6xl h-fit text-shadow-[#8FDDFF] text-blue-800 text-shadow-[0px_0px_5px_rgba(255,255,255,1)] leading-[1.15] max-w-4xl">
      Tell us about your<span className="font-merriweather"> Organisation </span>
      <br className="hidden sm:block" />  <span className="font-merriweather italic"> Let&apos;s drive </span> to the Impact
    </Typograph>
    <Typograph className="text-center max-w-md text-base">
      Free 30-minute strategy call. We reply within one business day, whatever your time zone.
    </Typograph>
    <Button onClick={openContact} className="h-12 px-8 text-base">Book a Free Call</Button>
  </div>;
};

export default Contact;
