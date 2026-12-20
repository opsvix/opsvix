import { cn } from "@/lib/utils";
import { Stat } from "@/lib/types";
import { Typograph } from "./typograph";

/** Row of big gradient numbers separated by hairlines (from the portfolio detail page). */
export const StatRow = ({ items, className }: { items: Stat[]; className?: string }) => {
    return (
        <div className={cn("w-full grid grid-cols-2 gap-y-10", items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4", className)}>
            {items.map((item, index) => (
                <div
                    key={index}
                    className={cn("w-full px-2 md:border-r border-gray-300", index === items.length - 1 && "md:border-r-0")}
                >
                    <Typograph variant="heading" className="pt-0! md:pt-0! text-4xl md:text-5xl">
                        {item.count}
                    </Typograph>
                    <Typograph variant="tittle" className="text-center pl-0 text-gray-500 text-sm md:text-base pt-2">
                        {item.title}
                    </Typograph>
                </div>
            ))}
        </div>
    );
};
