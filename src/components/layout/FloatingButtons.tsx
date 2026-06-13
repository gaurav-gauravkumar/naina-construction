"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";

const SCROLL_THRESHOLD = 300;

export default function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > SCROLL_THRESHOLD);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, x: 80, scale: 0.5 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            onClick={scrollToTop}
            className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 border border-gold-500/30 text-gold-400 shadow-lg shadow-navy-950/50 transition-all duration-300 hover:bg-navy-800 hover:border-gold-500/60 hover:shadow-gold-400/20 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Call Now */}
      <motion.a
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.8 }}
        href="tel:+918102771518"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 text-navy-950 shadow-lg shadow-gold-400/30 transition-all duration-300 hover:shadow-gold-400/50 hover:scale-110 cursor-pointer"
        aria-label="Call us"
      >
        <Phone className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500 opacity-40 animate-ping" />
      </motion.a>

      {/* WhatsApp */}
      <motion.a
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.0 }}
        href="https://wa.me/918102771518"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:shadow-[#25D366]/50 hover:scale-110 cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
      </motion.a>
    </div>
  );
}
