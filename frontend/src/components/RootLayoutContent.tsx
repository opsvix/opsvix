"use client";

import { useContact } from "@/context/ContactContext";
import { SmoothScrollProvider } from "@/context/SmoothScrollContext";
import { Navigation } from "@/layout/Navigation";
import { ContactPopup } from "@/components/ContactPopup";
import { Footer } from "@/layout/Footer";

export function RootLayoutContent({ children }: { children: React.ReactNode }) {
    const { isOpen, closeContact } = useContact();
    return (
        <SmoothScrollProvider paused={isOpen}>
            {children}
            <Footer />
            <Navigation />
            <ContactPopup isOpen={isOpen} onClose={closeContact} />
        </SmoothScrollProvider>
    );
}
