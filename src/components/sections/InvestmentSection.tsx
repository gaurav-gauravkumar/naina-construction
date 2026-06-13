"use client";

import { investments } from "@/data/investments";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { TrendingUp, ShieldAlert, LineChart, HandCoins, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function InvestmentSection() {
  const handleConsultClick = () => {
    const element = document.getElementById("contact-card");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="investments" className="relative py-24 bg-navy-950 overflow-hidden border-t border-white/5">
      {/* Background decoration glow */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] rounded-full bg-gold-500/5 blur-[90px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle
          subtitle="Strategic Capital Placement"
          title="Real Estate Investment Opportunities"
          description="Naina Infra Projects provides structured investments across Patna's fastest-growing commercial and land corridors. Safely multiply your wealth under RERA guidelines."
          align="center"
          className="mb-16"
        />

        {/* Investment Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {investments.map((inv, index) => {
            // Static allocation levels to animate
            const allocationPercentage = index === 0 ? 82 : index === 1 ? 65 : 91;

            return (
              <GlassCard
                key={inv.id}
                variant="navy"
                hoverEffect={true}
                className="flex flex-col justify-between h-full p-8 border border-white/5 bg-navy-900/40 backdrop-blur-md rounded-[24px]"
              >
                <div>
                  {/* Top Header Row */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex h-12 w-12 rounded-xl bg-gold-400/10 flex-center text-gold-400 shrink-0 items-center justify-center">
                      {index === 0 ? (
                        <LineChart className="h-6 w-6" />
                      ) : index === 1 ? (
                        <HandCoins className="h-6 w-6" />
                      ) : (
                        <TrendingUp className="h-6 w-6" />
                      )}
                    </div>

                    {/* ROI Value */}
                    <div className="text-right">
                      <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-white/40 block">Projected ROI</span>
                      <span className="text-xl font-display font-extrabold text-gold-400">{inv.roi}</span>
                    </div>
                  </div>

                  {/* Title & Growth drivers */}
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    {inv.title}
                  </h3>
                  <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-sans font-semibold uppercase tracking-wider bg-gold-400/10 text-gold-400 mb-4 border border-gold-400/15">
                    🎯 {inv.growth}
                  </div>

                  <p className="font-sans text-sm text-white/60 leading-relaxed mb-6">
                    {inv.description}
                  </p>

                  {/* Features Checklist */}
                  <ul className="space-y-3 font-sans text-xs text-white/85 mb-8 border-t border-white/5 pt-6">
                    {inv.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Animated allocation bar & CTA */}
                <div className="flex flex-col gap-5 border-t border-white/5 pt-6">
                  {/* Progress Indicator */}
                  <div className="flex flex-col gap-1.5 font-sans">
                    <div className="flex items-center justify-between text-xs font-semibold text-white/50">
                      <span>Fund Allocation Booked</span>
                      <span className="text-white/80">{allocationPercentage}%</span>
                    </div>
                    {/* Bar track */}
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${allocationPercentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-gold-400 to-gold-600 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Trust highlight */}
                  <div className="flex items-start gap-2 bg-navy-950/60 p-3 rounded-lg border border-white/5 text-[10px] font-sans text-white/50 leading-relaxed">
                    <ShieldAlert className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" />
                    <span>Regulated escrow locks apply. Audited project reports delivered quarterly.</span>
                  </div>

                  <Button
                    variant="gold"
                    className="w-full uppercase font-bold tracking-wide py-3.5 text-xs mt-2"
                    onClick={handleConsultClick}
                  >
                    Download Prospectus / Invest
                  </Button>
                </div>
              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
