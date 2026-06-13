"use client";

import { Shield, CheckSquare, Award, ShieldCheck } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/animations/ScrollReveal";

interface TrustBadge {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  description: string;
}

const TRUST_BADGES_DATA: TrustBadge[] = [
  {
    id: "trust-1",
    title: "RERA Approved",
    subtitle: "RERA Bihar Registered",
    icon: <ShieldCheck className="h-6 w-6" />,
    description: "Every residential and commercial project is fully registered, ensuring delivery guarantees and fund safety.",
  },
  {
    id: "trust-2",
    title: "Government Approved",
    subtitle: "Patna Municipal Authority Approved",
    icon: <CheckSquare className="h-6 w-6" />,
    description: "Zero deviation building layouts conforming strictly to structural zoning regulations and urban permits.",
  },
  {
    id: "trust-3",
    title: "ISO 9001:2015 Certified",
    subtitle: "Standardized QC Workflows",
    icon: <Award className="h-6 w-6" />,
    description: "Standardized processes across blueprinting, material load-testing, and post-possession finishing audits.",
  },
  {
    id: "trust-4",
    title: "100% Verified Properties",
    subtitle: "Clear Dispute-Free Registries",
    icon: <Shield className="h-6 w-6" />,
    description: "Every plot and building has been legally audited by our in-house compliance panel to ensure clear titles.",
  },
];

export default function TrustSection() {
  return (
    <section className="relative py-20 bg-navy-950 overflow-hidden border-t border-b border-white/5">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-gold-500/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionTitle
          subtitle="Corporate Compliance"
          title="Safe. Approved. Certified."
          description="Naina Infra is built on legal clarity. We operate under stringent quality parameters and complete RERA safety locks to protect your capital."
          align="center"
          className="mb-16"
        />

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST_BADGES_DATA.map((badge, index) => (
            <ScrollReveal
              key={badge.id}
              animation="fade"
              delay={index * 0.15}
            >
              <GlassCard
                variant="navy"
                hoverEffect={true}
                className="p-6 border border-white/5 bg-navy-900/30 backdrop-blur-md rounded-[20px] text-center flex flex-col items-center h-full"
              >
                {/* Badge Icon */}
                <div className="h-12 w-12 rounded-xl bg-gold-400/10 flex items-center justify-center text-gold-400 mb-4 transition-transform duration-300 hover:scale-110">
                  {badge.icon}
                </div>

                {/* Title & Sub */}
                <h4 className="font-display text-base font-bold text-white mb-1">
                  {badge.title}
                </h4>
                <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-gold-400 mb-4 block">
                  {badge.subtitle}
                </span>

                {/* Description */}
                <p className="font-sans text-xs text-white/50 leading-relaxed">
                  {badge.description}
                </p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
