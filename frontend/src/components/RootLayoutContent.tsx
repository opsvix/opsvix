"use client";

import { useContact } from "@/context/ContactContext";
import { Navigation } from "@/layout/Navigation";
import { ContactPopup } from "@/components/ContactPopup";
import { Footer } from "@/layout/Footer";

export function RootLayoutContent({ children }: { children: React.ReactNode }) {
    const { isOpen, closeContact } = useContact();
    return (
        <>
            {children}
            <Footer />
            <Navigation />
            <ContactPopup isOpen={isOpen} onClose={closeContact} />
        </>
    );
}
