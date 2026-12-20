import Contact from "@/app/feature/Contact";

/** Full-height closing CTA, reusing the home Contact block. */
const CtaBand = () => (
    <section id="contact" className="w-full min-h-[80svh] md:h-svh py-24 md:pb-40 bg-[#fcfcfc] flex">
        <Contact />
    </section>
);

export default CtaBand;
