"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { faqs } from "@/data/company";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { motion, AnimatePresence } from "motion/react";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative py-24 bg-navy-950 overflow-hidden border-t border-white/5">
      {/* Background decoration glow */}
      <div className="absolute top-1/2 left-10 w-[300px] h-[300px] rounded-full bg-gold-500/5 blur-[90px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle
          subtitle="Corporate Guidelines"
          title="Frequently Asked Questions"
          description="Have questions about RERA approvals, registries, or payment milestones? Explore responses from Naina's project directors."
          align="center"
          className="mb-16"
        />

        {/* Accordions List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <GlassCard
                key={faq.id}
                variant="navy"
                hoverEffect={false}
                className={`border transition-all duration-300 rounded-[16px] ${
                  isOpen ? "border-gold-400/40 bg-gold-500/5" : "border-white/5 bg-navy-900/40"
                }`}
              >
                {/* Trigger Button */}
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`h-4.5 w-4.5 shrink-0 transition-colors duration-300 ${isOpen ? "text-gold-400" : "text-white/40"}`} />
                    <span
                      className={`text-sm sm:text-base font-sans font-bold leading-snug transition-colors duration-300 ${
                        isOpen ? "text-gold-400" : "text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  {/* Indicator Arrow */}
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="shrink-0 text-white/40"
                  >
                    <ChevronDown className={`h-5 w-5 ${isOpen ? "text-gold-400" : "text-white/40"}`} />
                  </motion.span>
                </button>

                {/* Animated Expandable Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="faq-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden border-t border-white/5"
                    >
                      <p className="px-6 py-5 font-sans text-xs sm:text-sm text-white/60 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
