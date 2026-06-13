"use client";

import { useRef } from "react";
import { ClipboardList, Palette, FileCheck, HardHat, Wrench, Key } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

interface TimelineStage {
  step: string;
  title: string;
  icon: React.ReactNode;
  duration: string;
  description: string;
  details: string[];
}

const TIMELINE_STAGES: TimelineStage[] = [
  {
    step: "01",
    title: "Project Feasibility & Planning",
    icon: <ClipboardList className="h-5 w-5" />,
    duration: "Month 1 - 2",
    description:
      "Conducting soil stability testing, core topography mappings, feasibility calculations, and purchasing premium, dispute-free plots in high-yield local corridors.",
    details: ["Topographical survey mappings", "Legal title clearance audits", "Project cost estimations"],
  },
  {
    step: "02",
    title: "Architectural & Structural Design",
    icon: <Palette className="h-5 w-5" />,
    duration: "Month 2 - 4",
    description:
      "Creating modern layouts, structural reinforcement configurations matching seismic codes, and detailed 3D walk-through modeling.",
    details: ["3D interior/exterior layouts", "Structural seismic design checks", "Plumbing & electric routing blueprints"],
  },
  {
    step: "03",
    title: "Regulatory Approvals & Registry",
    icon: <FileCheck className="h-5 w-5" />,
    duration: "Month 4 - 5",
    description:
      "Securing building permits, fire department certifications, environment clearances, and registering under RERA Bihar.",
    details: ["RERA registration filing", "Municipal structural permissions", "Environment NOC clearance certificates"],
  },
  {
    step: "04",
    title: "Structural Construction Phase",
    icon: <HardHat className="h-5 w-5" />,
    duration: "Month 6 - 18",
    description:
      "Pouring foundation grids, casting column structures, laying concrete slabs, brick masonry, and installing major utility fittings.",
    details: ["Heavy machinery excavation", "Concrete structural casing", "External masonry walls setup"],
  },
  {
    step: "05",
    title: "Finishing & Interior Trim",
    icon: <Wrench className="h-5 w-5" />,
    duration: "Month 18 - 22",
    description:
      "Fitting premium marble floor tiles, bathroom ceramics, custom modular kitchen setups, paint layers, and exterior architectural glass facades.",
    details: ["Italian marble installation", "Plumbing fixtures configuration", "Weatherproofing exterior coat"],
  },
  {
    step: "06",
    title: "Quality Audit & Final Handover",
    icon: <Key className="h-5 w-5" />,
    duration: "Month 22 - 24",
    description:
      "Conducting final structural compliance audits, obtaining municipal Occupancy Certificates (NOC), and delivering keys to our clients with warranties.",
    details: ["Occupancy Certificate collection", "Third-party quality inspection checks", "Key handover celebration ceremony"],
  },
];

export default function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll tracking to fill vertical timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 60%", "end 80%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    mass: 0.5,
  });

  const scaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={containerRef}
      id="timeline"
      className="relative py-24 bg-navy-950 overflow-hidden border-t border-white/5"
    >
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold-500/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle
          subtitle="Our Execution Framework"
          title="Construction Methodology Timeline"
          description="A systematic, RERA-aligned lifecycle tracking a Naina project from basic topography layouts to key handover."
          align="center"
          className="mb-20"
        />

        {/* Timeline Path container */}
        <div className="relative">
          
          {/* Background vertical trail (Gray line) */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-[1px]" />

          {/* Active progress tracker (Gold line filling on scroll) */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold-400 to-gold-600 -translate-x-[1px] shadow-gold pointer-events-none z-1"
          />

          {/* Timeline Milestones list */}
          <div className="space-y-12 md:space-y-16">
            {TIMELINE_STAGES.map((stage, index) => {
              const isEven = index % 2 === 0;

              return (
                <ScrollReveal
                  key={stage.step}
                  animation="fade"
                  duration={0.8}
                  delay={0.1}
                  className="relative pl-14 md:pl-0"
                >
                  <div className={`flex flex-col md:flex-row md:items-start ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    
                    {/* Bullet Indicator */}
                    {/* Mobile Dot */}
                    <div className="absolute left-[13px] top-4 md:hidden z-2 flex h-5 w-5 items-center justify-center rounded-full bg-navy-950 border border-gold-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-400 shadow-gold" />
                    </div>

                    {/* Desktop Dot */}
                    <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 z-2 h-6 w-6 items-center justify-center rounded-full bg-navy-950 border border-gold-400/30 group-hover:border-gold-400 transition-colors duration-300">
                      <span className="h-2 w-2 rounded-full bg-gold-400 shadow-gold animate-pulse" />
                    </div>

                    {/* Timeline Glass Card Side */}
                    <div className="w-full md:w-[calc(50%-2.5rem)]">
                      <GlassCard
                        variant="navy"
                        hoverEffect={true}
                        className={`p-6 border border-white/5 bg-navy-900/30 backdrop-blur-md rounded-[20px] ${
                          isEven ? "md:text-right" : "md:text-left"
                        }`}
                      >
                        {/* Milestone header */}
                        <div className={`flex items-center gap-3 mb-4 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                          
                          {/* Step count badge */}
                          <span className="font-display text-2xl font-black text-gold-400/20 tracking-wider">
                            STAGE {stage.step}
                          </span>

                          <div className="h-8 w-8 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400 shrink-0">
                            {stage.icon}
                          </div>

                          <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-white/50 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                            {stage.duration}
                          </span>
                        </div>

                        {/* Title & description */}
                        <h4 className="font-display text-lg font-bold text-white mb-3">
                          {stage.title}
                        </h4>
                        <p className="font-sans text-xs sm:text-sm text-white/60 leading-relaxed mb-4">
                          {stage.description}
                        </p>

                        {/* Micro bullet specs */}
                        <div className={`flex flex-wrap gap-2 justify-start ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                          {stage.details.map((detail, idx) => (
                            <span
                              key={idx}
                              className="text-[9px] font-sans font-medium uppercase tracking-wider text-white/70 bg-navy-950/60 border border-white/5 px-2 py-1 rounded-md"
                            >
                              ✓ {detail}
                            </span>
                          ))}
                        </div>
                      </GlassCard>
                    </div>

                    {/* Spacer for structural symmetry (desktop) */}
                    <div className="hidden w-[calc(50%-2.5rem)] md:block" />

                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* End Cap Marker */}
          <div className="mt-16 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/30 bg-navy-950 shadow-gold/20 z-2">
              <span className="font-sans text-[10px] font-bold text-gold-400 tracking-wider">KEY</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
