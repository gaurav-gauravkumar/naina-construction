"use client";

import { Trophy, Leaf, Shield, Zap, Award } from "lucide-react";
import { awards } from "@/data/company";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";

const ICON_MAP: Record<string, React.ReactNode> = {
  Trophy: <Trophy className="h-6 w-6" />,
  Leaf: <Leaf className="h-6 w-6" />,
  Shield: <Shield className="h-6 w-6" />,
  Zap: <Zap className="h-6 w-6" />,
  Award: <Award className="h-6 w-6" />,
};

export default function AwardsSection() {
  return (
    <section id="awards" className="relative py-24 bg-navy-950 overflow-hidden border-t border-white/5">
      {/* Background glow overlay */}
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Title & Corporate Badges (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <SectionTitle
              subtitle="Industry Credentials"
              title="Recognized Excellence"
              description="Naina Infra Projects is honored to receive prominent awards recognizing quality leadership, environmental integration, and consumer safety standards in Bihar's infrastructure ecosystem."
              align="left"
              className="mb-8"
            />

            {/* Achievement badges stack */}
            <div className="flex flex-col gap-4 w-full">
              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-navy-900/30 backdrop-blur-md font-sans">
                <div className="h-10 w-10 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400 shrink-0">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white uppercase tracking-wider">RERA Bihar Approved</h5>
                  <p className="text-xs text-white/50 mt-1">Guarantees fully legal registries and timelines.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl border border-white/5 bg-navy-900/30 backdrop-blur-md font-sans">
                <div className="h-10 w-10 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400 shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-white uppercase tracking-wider">ISO 9001:2015 Certified</h5>
                  <p className="text-xs text-white/50 mt-1">International standards of quality construction management.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Awards Cards Grid (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {awards.map((item) => (
                <GlassCard
                  key={item.id}
                  variant="navy"
                  hoverEffect={true}
                  className="p-6 border border-white/5 bg-navy-900/40 backdrop-blur-md rounded-[20px] flex flex-col justify-between"
                >
                  <div>
                    {/* Header with Icon & Year */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-10 w-10 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400">
                        {ICON_MAP[item.icon] || <Trophy className="h-5 w-5" />}
                      </div>
                      <span className="text-xs font-sans font-extrabold text-gold-400 bg-gold-400/10 border border-gold-400/20 px-2.5 py-0.5 rounded-full">
                        {item.year}
                      </span>
                    </div>

                    {/* Title & description */}
                    <h4 className="font-display text-base font-bold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-white/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Aesthetic gold line at card bottom */}
                  <div className="h-[1px] w-8 bg-gold-400/35 mt-6" />
                </GlassCard>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
