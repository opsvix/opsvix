import { cn } from "@/lib/utils";
import { Typograph } from "./typograph";

type Props = {
    before?: string;
    accent?: string;
    after?: string;
    sub?: string;
    eyebrow?: string;
    align?: "center" | "start";
    accentItalic?: boolean;
    className?: string;
};

/** Blue gradient heading with a Merriweather accent, the site's heading style. */
export const SectionHeading = ({
    before,
    accent,
    after,
    sub,
    eyebrow,
    align = "center",
    accentItalic = true,
    className,
}: Props) => {
    const centered = align === "center";
    return (
        <div className={cn("w-full flex flex-col gap-4 pt-16 md:pt-24 pb-10 md:pb-16", centered ? "items-center" : "items-start", className)}>
            {eyebrow && (
                <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-blue-500 bg-blue-50 px-3 py-1 font-telegraf">
                    {eyebrow}
                </p>
            )}
            <Typograph
                variant="heading"
                className={cn(
                    "pt-0! md:pt-0! h-fit text-blue-800 text-[34px] md:text-5xl max-w-3xl",
                    centered ? "text-center" : "text-start",
                )}
            >
                {before}{" "}
                {accent && (
                    <span className={cn("font-merriweather", accentItalic && "italic")}>{accent}</span>
                )}{" "}
                {after}
            </Typograph>
            {sub && (
                <Typograph className={cn("max-w-2xl text-base md:text-lg leading-relaxed", centered ? "text-center" : "text-start")}>
                    {sub}
                </Typograph>
            )}
        </div>
    );
};
