"use client";
import { Accordion as A } from "radix-ui";
import { Plus } from "lucide-react";
import { FaqItem } from "@/lib/types";

export const Faq = ({ items }: { items: FaqItem[] }) => {
    return (
        <A.Root type="single" collapsible className="w-full max-w-3xl mx-auto border-t border-gray-200">
            {items.map((item, i) => (
                <A.Item key={i} value={`item-${i}`} className="border-b border-gray-200">
                    <A.Header>
                        <A.Trigger className="group w-full flex items-center justify-between gap-6 py-6 text-left font-telegraf text-lg md:text-xl text-gray-900 hover:text-blue-800 transition-colors cursor-pointer">
                            {item.question}
                            <Plus className="size-5 shrink-0 text-blue-700 transition-transform duration-300 group-data-[state=open]:rotate-45" />
                        </A.Trigger>
                    </A.Header>
                    <A.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                        <p className="pb-6 pr-10 text-gray-500 leading-relaxed font-telegraf">{item.answer}</p>
                    </A.Content>
                </A.Item>
            ))}
        </A.Root>
    );
};
