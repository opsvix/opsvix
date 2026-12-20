"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";
import { Button } from "@/ui/button";
import { Typograph } from "@/ui/typograph";
import { services } from "@/lib/services";
import { regions } from "@/lib/company";

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const countries = [
  "United States", "Canada", "United Kingdom", "Ireland", "Germany", "Netherlands", "France",
  "United Arab Emirates", "Saudi Arabia", "Qatar", "Oman", "Australia", "New Zealand", "India", "Other",
];
const budgets = ["< $10k", "$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+", "Not sure yet"];

const field =
  "w-full text-black bg-white border border-gray-300 p-2.5 text-sm outline-none focus:border-blue-500 transition-colors placeholder:text-gray-400";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactPopup({ isOpen, onClose }: ContactPopupProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const handleClose = () => {
    onClose();
    if (status === "sent") setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const service = get("service");
    const country = get("country");
    const budget = get("budget");
    const company = get("company");

    setStatus("sending");
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          subject: [service, country, budget].filter(Boolean).join(" · "),
          message: [
            [
              company && `Company: ${company}`,
              country && `Country: ${country}`,
              service && `Interested in: ${service}`,
              budget && `Budget: ${budget}`,
            ]
              .filter(Boolean)
              .join("\n"),
            get("message"),
          ]
            .filter(Boolean)
            .join("\n\n"),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || "Something went wrong.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 p-2 md:p-4 w-full md:w-auto"
          >
            <div className="bg-white relative flex w-full md:w-[1000px] max-w-[95vw] mx-auto h-[680px] max-h-[90vh] overflow-hidden">
              <div className="hidden md:flex w-5/12 h-full bg-linear-to-b from-[#0F31AF] to-[#00112e] flex-col justify-between p-8 relative overflow-hidden">
                <div className="absolute -top-32 -right-20 w-96 h-72 rounded-full bg-[#6CA4FF]/40 blur-3xl pointer-events-none" />
                <Typograph variant="heading" className="relative text-white text-start pt-10! text-4xl">
                  From Routine checkups to Edge cases - We&apos;re With You
                  <span className="font-merriweather italic"> Every Step </span>
                </Typograph>
                <div className="relative flex flex-col gap-2 text-sm text-blue-100/80 font-telegraf">
                  <p className="text-blue-200/60 uppercase tracking-widest text-xs">We reply within 1 business day</p>
                  {regions.map((r) => (
                    <p key={r.name}>
                      {r.name} <span className="font-mono text-xs text-blue-200/60">{r.timezone}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="w-full md:w-7/12 h-full p-6 md:p-8 relative overflow-y-auto" data-lenis-prevent>
                <Button
                  onClick={handleClose}
                  variant="outline"
                  aria-label="Close"
                  className="absolute top-4 right-4 text-black rounded-full border border-gray-300 h-10 w-10 flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </Button>

                {status === "sent" ? (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                    <CheckCircle2 className="size-12 text-blue-600" />
                    <Typograph variant="heading" className="pt-0! md:pt-0! text-4xl">
                      Thank <span className="font-merriweather italic">you</span>
                    </Typograph>
                    <Typograph className="text-center max-w-sm">
                      We&apos;ve received your message and will get back to you within one business day.
                    </Typograph>
                    <Button onClick={handleClose}>Close</Button>
                  </div>
                ) : (
                  <>
                    <Typograph variant="heading" className="text-start pt-6! md:pt-4! text-3xl md:text-4xl pr-12">
                      Can we take the first step <span className="font-merriweather italic">together</span>
                    </Typograph>
                    <Typograph className="text-gray-500 text-start pt-2 text-sm">
                      Tell us a little about your project. NDA available on request.
                    </Typograph>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                      <input name="name" required placeholder="Full name *" className={field} />
                      <input name="email" type="email" required placeholder="Work email *" className={field} />
                      <input name="company" placeholder="Company" className={field} />
                      <select name="country" defaultValue="" className={field}>
                        <option value="" disabled>Country</option>
                        {countries.map((c) => <option key={c}>{c}</option>)}
                      </select>
                      <select name="service" defaultValue="" className={field}>
                        <option value="" disabled>I&apos;m interested in</option>
                        {services.map((s) => <option key={s.slug}>{`${s.title} ${s.accent}`}</option>)}
                        <option>Dedicated team</option>
                        <option>Not sure yet</option>
                      </select>
                      <select name="budget" defaultValue="" className={field}>
                        <option value="" disabled>Budget (USD)</option>
                        {budgets.map((b) => <option key={b}>{b}</option>)}
                      </select>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="What are you building? *"
                        className={`${field} sm:col-span-2 resize-none`}
                      />
                      {status === "error" && (
                        <p className="sm:col-span-2 text-sm text-red-600">{error} Please try again or email us directly.</p>
                      )}
                      <div className="sm:col-span-2 flex justify-end">
                        <button
                          type="submit"
                          disabled={status === "sending"}
                          className="w-fit text-white bg-black p-2 px-8 rounded-full text-sm disabled:opacity-50 cursor-pointer"
                        >
                          {status === "sending" ? "Sending…" : "Connect"}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
