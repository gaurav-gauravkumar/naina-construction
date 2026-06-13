'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import FadeIn from '@/components/animations/FadeIn';
import { faqs } from '@/data/company';

const GOLD = '#D4AF37';
const DARK_BG = '#050D1E';

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: DARK_BG }}
    >
      {/* Decorative gradient */}
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full opacity-[0.04] blur-[120px]"
        style={{ background: GOLD }}
      />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-14 text-center">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: GOLD }}
          >
            FAQ
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <div className="mx-auto mt-5 h-px w-20" style={{ backgroundColor: GOLD }} />
        </FadeIn>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;

            return (
              <FadeIn key={faq.id} delay={index * 0.05}>
                <div
                  className="rounded-xl border transition-colors duration-300"
                  style={{
                    borderColor: isOpen ? `${GOLD}50` : 'rgba(255,255,255,0.08)',
                    backgroundColor: isOpen
                      ? 'rgba(212,175,55,0.04)'
                      : 'rgba(255,255,255,0.02)',
                  }}
                >
                  {/* Question */}
                  <button
                    type="button"
                    onClick={() => toggle(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span
                      className="text-sm font-medium transition-colors duration-200 sm:text-base"
                      style={{ color: isOpen ? GOLD : '#ffffff' }}
                    >
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="shrink-0"
                    >
                      <ChevronDown
                        className="h-5 w-5 transition-colors duration-200"
                        style={{ color: isOpen ? GOLD : 'rgba(255,255,255,0.4)' }}
                      />
                    </motion.span>
                  </button>

                  {/* Answer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm leading-relaxed text-gray-400">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
