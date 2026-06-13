"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Target, Eye, Compass, ShieldCheck, CheckCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

type TabId = "story" | "mission" | "vision" | "why-us";

interface TabContent {
  icon: React.ReactNode;
  title: string;
  description: string;
  bulletPoints: string[];
}

const TAB_DATA: Record<TabId, TabContent> = {
  story: {
    icon: <Compass className="h-5 w-5" />,
    title: "Our Heritage",
    description:
      "Naina Infra Projects Pvt. Ltd. is a premier construction and real estate company based in Patna, Bihar. Since our inception in 2014, we have shaped Bihar's skyline with structural excellence, quality finishes, and legal transparency.",
    bulletPoints: [
      "10+ Years of Quality Craftsmanship across Patna and major hubs in Bihar",
      "Specialized in Commercial complexes, Luxury apartments, and Land development",
      "Rigorous adherence to RERA guidelines and state approval systems",
    ],
  },
  mission: {
    icon: <Target className="h-5 w-5" />,
    title: "Our Mission",
    description:
      "To build top-tier residential, commercial, and industrial infrastructures that prioritize structural integrity, customer safety, and sophisticated aesthetics while setting new benchmarks for timely project handovers in Bihar.",
    bulletPoints: [
      "Integrating cutting-edge structural engineering methods",
      "Maintaining total transparency in property transactions and escrow management",
      "Contributing to urban development and creating jobs for the community",
    ],
  },
  vision: {
    icon: <Eye className="h-5 w-5" />,
    title: "Our Vision",
    description:
      "To be recognized as Bihar's most trusted and innovative real estate brand, creating landmarks that add sustainable value to the regional economy and bring international standard luxury within local reach.",
    bulletPoints: [
      "Pioneering eco-friendly and energy-efficient building models",
      "Expanding services to support smart-city residential integrations",
      "Fostering lifelong relationships with our home buyers and commercial partners",
    ],
  },
  "why-us": {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: "Why Choose Naina Infra",
    description:
      "Unlike generic contractors, we maintain in-house design, structural, and legal compliance teams. Every square foot is engineered for durability, and every property is guaranteed completely dispute-free.",
    bulletPoints: [
      "100% Verified clear titles with complete legal paperwork",
      "In-house architects and structural safety consultants",
      "Strict RERA compliance ensures timely delivery guarantees",
    ],
  },
};

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<TabId>("story");

  return (
    <section id="about" className="relative py-24 bg-navy-950 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Elegant Collage & Badge (lg:col-span-6) */}
          <div className="lg:col-span-6 relative">
            <div className="relative flex justify-center items-center">
              
              {/* Back Accent Card */}
              <div className="absolute -inset-4 rounded-[30px] border border-gold-500/10 bg-gold-500/2 pointer-events-none rotate-2" />

              {/* Main Image Container */}
              <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden border border-white/10 shadow-premium group">
                <Image
                  src="/images/commercial-complex.png"
                  alt="Naina Commercial Landmark"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={90}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
              </div>

              {/* Overlapping Secondary Image */}
              <div className="absolute -bottom-10 -right-6 hidden sm:block w-[240px] aspect-[4/3] rounded-[20px] overflow-hidden border-2 border-navy-950 shadow-2xl group/sub">
                <Image
                  src="/images/residential.png"
                  alt="Naina Residential Project"
                  fill
                  className="object-cover transition-transform duration-500 group-hover/sub:scale-105"
                  sizes="240px"
                  quality={90}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
              </div>

              {/* Float Experience Badge */}
              <div className="absolute -top-6 -left-6 sm:left-4">
                <GlassCard
                  variant="gold"
                  hoverEffect={true}
                  className="py-4 px-5 border border-gold-400/30 flex flex-col items-center justify-center text-center shadow-gold"
                >
                  <span className="font-display text-3xl font-extrabold text-gold-400">10+</span>
                  <span className="font-sans text-[9px] font-bold text-white uppercase tracking-wider mt-1">
                    Years Excellence
                  </span>
                </GlassCard>
              </div>

            </div>
          </div>

          {/* Right Side: Copy & Tabbed panels (lg:col-span-6) */}
          <div className="lg:col-span-6 flex flex-col">
            
            <SectionTitle
              title="Shaping Bihar's Landmarks Since 2014"
              subtitle="Company Story"
              align="left"
              className="mb-8"
            />

            {/* Tab Controls Bar */}
            <div className="flex flex-wrap gap-2 mb-6 border-b border-white/5 pb-4">
              {(Object.keys(TAB_DATA) as TabId[]).map((tabId) => {
                const isActive = activeTab === tabId;
                return (
                  <button
                    key={tabId}
                    onClick={() => setActiveTab(tabId)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-gold-400 text-navy-950 shadow-gold"
                        : "text-white/60 hover:text-white hover:bg-white/5 border border-white/10"
                    }`}
                  >
                    {TAB_DATA[tabId].icon}
                    {tabId === "story" ? "Story" : tabId === "mission" ? "Mission" : tabId === "vision" ? "Vision" : "Why Choose Us"}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Display */}
            <GlassCard
              variant="navy"
              hoverEffect={false}
              className="p-8 border border-white/5 bg-navy-900/50 backdrop-blur-md min-h-[260px] flex flex-col justify-between"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-display text-lg font-bold text-gold-400 mb-3">
                      {TAB_DATA[activeTab].title}
                    </h4>
                    <p className="font-sans text-sm text-white/70 leading-relaxed mb-6">
                      {TAB_DATA[activeTab].description}
                    </p>
                  </div>

                  <ul className="space-y-3 font-sans text-xs sm:text-sm text-white/80 border-t border-white/5 pt-4">
                    {TAB_DATA[activeTab].bulletPoints.map((point, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-4.5 w-4.5 shrink-0 text-gold-400 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </GlassCard>

          </div>

        </div>
      </div>
    </section>
  );
}
