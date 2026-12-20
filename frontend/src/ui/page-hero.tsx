import { Typograph } from "./typograph";

type Props = {
    eyebrow?: string;
    title: React.ReactNode;
    sub?: string;
    chips?: { text: string; className: string }[];
    children?: React.ReactNode;
};

/** In-flow version of the home Hero card, used at the top of inner pages. */
export const PageHero = ({ eyebrow, title, sub, chips, children }: Props) => {
    return (
        <div className="w-full p-3 md:p-5 pt-5">
            <div className="relative min-h-[70vh] rounded-4xl inset-shadow-[0_0_100px] inset-shadow-blue-100 border border-blue-200 bg-linear-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center overflow-hidden px-5 py-24">
                <div className="bg-[#6CA4FF] absolute -translate-y-7/12 top-0 right-1/2 translate-x-1/2 w-225 rounded-full h-96 blur-3xl pointer-events-none" />
                <div className="bg-[#0F31AF] absolute -translate-y-8/12 top-0 left-1/3 w-125 rounded-full h-96 blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col items-center gap-5 max-w-4xl">
                    {eyebrow && (
                        <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-blue-600 bg-white/60 backdrop-blur px-3 py-1 font-telegraf">
                            {eyebrow}
                        </p>
                    )}
                    <Typograph
                        variant="heading"
                        className="pt-0! md:pt-0! text-4xl md:text-6xl h-fit text-blue-800 text-shadow-[0px_0px_5px_rgba(255,255,255,1)]"
                    >
                        {title}
                    </Typograph>
                    {sub && (
                        <Typograph className="text-center text-gray-600 text-base md:text-lg max-w-2xl">{sub}</Typograph>
                    )}
                    {chips && (
                        <div className="flex flex-wrap gap-2 justify-center">
                            {chips.map((c) => (
                                <p key={c.text} className={`${c.className} px-2 py-1 text-xs md:text-sm`}>
                                    {c.text}
                                </p>
                            ))}
                        </div>
                    )}
                    {children}
                </div>
            </div>
        </div>
    );
};
