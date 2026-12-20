import { stats } from "@/lib/company";
import { StatRow } from "@/ui/stat-row";

const Stats = () => {
    return (
        <section id="stats" className="w-full px-3 md:px-20 2xl:px-40 py-20 md:py-28 bg-[#fcfcfc]">
            <div className="border-y border-gray-200 py-14 md:py-20 bg-dot-8-s-2-neutral-200/50">
                <StatRow items={stats} />
            </div>
        </section>
    );
};

export default Stats;
