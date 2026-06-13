"use client";

import { useEffect, useState } from "react";
import { X, Send, CheckCircle2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export default function ConsultationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Commercial Construction");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Handle manual open events
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-consultation", handleOpen);
    return () => window.removeEventListener("open-consultation", handleOpen);
  }, []);

  // Exit intent trigger
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 15) {
        const exitIntentShown = sessionStorage.getItem("naina-exit-intent-shown");
        if (!exitIntentShown) {
          setIsOpen(true);
          sessionStorage.setItem("naina-exit-intent-shown", "true");
          console.log("Naina Analytics Hook: Exit Intent Event Triggered");
        }
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }
    if (!phone.trim()) {
      setError("Please enter your mobile number");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit mobile number");
      return;
    }

    setIsLoading(true);

    // Simulate API Submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      console.log("Naina Conversion Hook: Consultation Lead Form Submitted", {
        name,
        phone,
        service,
        source: sessionStorage.getItem("naina-exit-intent-shown") === "true" ? "Exit Intent" : "Manual Click",
      });
    }, 1500);
  };

  const closeModal = () => {
    setIsOpen(false);
    // Reset state after transition
    setTimeout(() => {
      setName("");
      setPhone("");
      setError("");
      setIsSuccess(false);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-md"
          >
            <GlassCard
              variant="navy"
              hoverEffect={false}
              className="p-6 md:p-8 border border-gold-400/20 bg-navy-900/98 backdrop-blur-xl rounded-[24px] shadow-gold-lg/10 flex flex-col gap-5"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-4 right-4 h-8 w-8 rounded-full border border-white/10 text-white/60 hover:text-gold-400 hover:border-gold-400/30 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Modal Header */}
                  <div className="text-center mt-2">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-gold-400">
                      VIP Offer
                    </span>
                    <h3 className="font-display text-xl font-bold text-white mt-1">
                      Book Free Consultation
                    </h3>
                    <p className="font-sans text-xs text-white/50 mt-1 max-w-[280px] mx-auto leading-relaxed">
                      Consult directly with Rajiv Kumar & our architectural panel in Patna.
                    </p>
                  </div>

                  {/* Form inputs */}
                  <div className="flex flex-col gap-3.5 mt-3">
                    <div className="flex flex-col gap-1 font-sans">
                      <label htmlFor="modal-name" className="text-[10px] font-bold text-white/70 uppercase tracking-wide">Full Name *</label>
                      <input
                        id="modal-name"
                        type="text"
                        placeholder="e.g. Gaurav Kumar"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isLoading}
                        className="w-full bg-navy-950 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-gold-400/50"
                      />
                    </div>

                    <div className="flex flex-col gap-1 font-sans">
                      <label htmlFor="modal-phone" className="text-[10px] font-bold text-white/70 uppercase tracking-wide">Mobile Number *</label>
                      <input
                        id="modal-phone"
                        type="tel"
                        placeholder="e.g. 9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={isLoading}
                        className="w-full bg-navy-950 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-gold-400/50"
                      />
                    </div>

                    <div className="flex flex-col gap-1 font-sans">
                      <label htmlFor="modal-service" className="text-[10px] font-bold text-white/70 uppercase tracking-wide">Service Category</label>
                      <select
                        id="modal-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        disabled={isLoading}
                        className="w-full bg-navy-950 border border-white/10 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold-400/50"
                      >
                        <option value="Commercial Construction">Commercial Construction</option>
                        <option value="Residential Construction">Residential Construction</option>
                        <option value="Land Brokerage">Land Brokerage</option>
                        <option value="Investment Advisory">Investment Advisory</option>
                      </select>
                    </div>
                  </div>

                  {error && <span className="text-[10px] font-medium text-red-400 text-center">{error}</span>}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="gold"
                    disabled={isLoading}
                    className="w-full uppercase font-bold tracking-wide mt-3 py-3.5 text-xs flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        Get Call Back
                      </>
                    )}
                  </Button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-6">
                  <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/20">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Request Received
                  </h3>
                  <p className="font-sans text-xs text-white/60 leading-relaxed mt-2 max-w-[280px]">
                    We have logged your callback request. A senior advisor will contact you shortly at <span className="text-gold-400 font-semibold">{phone}</span>.
                  </p>
                  <Button
                    variant="outline"
                    className="uppercase font-bold tracking-wide text-[10px] px-6 py-2 mt-6 cursor-pointer"
                    onClick={closeModal}
                  >
                    Close Window
                  </Button>
                </div>
              )}
            </GlassCard>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
