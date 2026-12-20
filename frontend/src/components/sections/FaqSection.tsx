import Link from "next/link";
import { faqs } from "@/lib/company";
import { FaqItem } from "@/lib/types";
import { Faq } from "@/ui/accordion";
import { SectionHeading } from "@/ui/section-heading";

type Props = { items?: FaqItem[]; limit?: number; showMore?: boolean };

const FaqSection = ({ items = faqs, limit, showMore = false }: Props) => {
    const list = limit ? items.slice(0, limit) : items;
    return (
        <section id="faq" className="w-full px-3 md:px-20 2xl:px-40 bg-[#fcfcfc]">
            <SectionHeading
                eyebrow="FAQ"
                before="Questions From"
                accent="Global Clients"
                sub="Contracts, time zones, payments and IP: the things international teams usually ask before working with us."
            />
            <Faq items={list} />
            {showMore && (
                <div className="w-full flex justify-center mt-10">
                    <Link href="/process#faq" className="text-blue-700 underline underline-offset-4 font-telegraf">
                        See all questions
                    </Link>
                </div>
            )}
        </section>
    );
};

export default FaqSection;
