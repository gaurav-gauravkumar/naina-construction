"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, TrendingUp, Maximize2, FileCheck, CheckCircle } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "motion/react";

type LandCategory = "All" | "Residential" | "Commercial" | "Industrial" | "Agricultural";

interface LandPlot {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Industrial" | "Agricultural";
  location: string;
  price: string;
  area: string;
  roi: string;
  highlights: string[];
  image: string;
  badge: string;
}

const LAND_PLOTS: LandPlot[] = [
  {
    id: "land-001",
    title: "Prime Residential Plots near AIIMS Campus",
    category: "Residential",
    location: "Phulwari Sharif, Patna",
    price: "₹38 Lakh onwards",
    area: "1,200 - 3,600 sq ft",
    roi: "18-22% p.a.",
    highlights: ["30ft wide internal metal roads", "Immediate registry & possession", "Gated township community"],
    image: "/images/gallery-1.png",
    badge: "Hot Deal",
  },
  {
    id: "land-002",
    title: "Commercial Plot on Bihta-Sarmera Expressway",
    category: "Commercial",
    location: "Bihta Corridor, Patna",
    price: "₹1.4 Cr onwards",
    area: "5,000 - 15,000 sq ft",
    roi: "24-28% p.a.",
    highlights: ["Corner plot with double road access", "Approved for retail & office construction", "Adjacent to upcoming warehouse park"],
    image: "/images/gallery-2.png",
    badge: "Expressway Front",
  },
  {
    id: "land-003",
    title: "Heavy Industrial Land near Bihta IIT",
    category: "Industrial",
    location: "Bihta Industrial Hub",
    price: "₹2.8 Cr onwards",
    area: "10,000 - 45,000 sq ft",
    roi: "20-25% p.a.",
    highlights: ["High-tension power line access", "Zoned for manufacturing & factory setup", "Excellent heavy truck access"],
    image: "/images/industrial.png",
    badge: "Industrial Zoned",
  },
  {
    id: "land-004",
    title: "Fertile Agricultural Land near Sampatchak",
    category: "Agricultural",
    location: "Sampatchak Bypass, Patna",
    price: "₹45 Lakh onwards",
    area: "15,000 - 50,000 sq ft",
    roi: "15-18% p.a.",
    highlights: ["Deep boring water connection present", "Perfect for farmhouse & organic cultivation", "Connected to local village highway"],
    image: "/images/gallery-3.png",
    badge: "Farmhouse Zoned",
  },
  {
    id: "land-005",
    title: "Luxury Villa Plots near Danapur Station",
    category: "Residential",
    location: "Danapur, Patna",
    price: "₹55 Lakh onwards",
    area: "1,800 - 4,000 sq ft",
    roi: "16-20% p.a.",
    highlights: ["Fully underground electricity & sewage", "Elite neighborhood profile", "RERA approved layout designs"],
    image: "/images/residential.png",
    badge: "Elite Gated",
  },
  {
    id: "land-006",
    title: "Corporate Warehouse Land near Didarganj Port",
    category: "Commercial",
    location: "Didarganj, Patna",
    price: "₹1.8 Cr onwards",
    area: "8,000 - 25,000 sq ft",
    roi: "22-26% p.a.",
    highlights: ["Near National Highway 30 linkage", "Perfect for logistics & cold storage setups", "Dispute-free registry clearances"],
    image: "/images/commercial-complex.png",
    badge: "Logistics Hub",
  },
];

const CATEGORIES: LandCategory[] = ["All", "Residential", "Commercial", "Industrial", "Agricultural"];

export default function LandBrokerageSection() {
  const [activeCategory, setActiveCategory] = useState<LandCategory>("All");

  const filteredPlots = LAND_PLOTS.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  const handleConsultClick = () => {
    const element = document.getElementById("contact-card");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="brokerage" className="relative py-24 bg-navy-950 overflow-hidden border-t border-white/5">
      {/* Background decoration glow */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <SectionTitle
            subtitle="Secure Brokerage Board"
            title="Premium Land & Plots"
            description="Acquire verified, dispute-free plots in high-appreciation zones of Patna. Complete legal registries and title checks guaranteed by Naina Infra."
            align="left"
            className="mb-0 max-w-2xl"
          />

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 shrink-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-gold-400 text-navy-950 shadow-gold"
                    : "text-white/60 hover:text-white hover:bg-white/5 border border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Plots Display Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPlots.map((plot) => (
              <motion.div
                key={plot.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <GlassCard
                  variant="navy"
                  hoverEffect={true}
                  className="flex flex-col h-full border border-white/5 bg-navy-900/40 backdrop-blur-md overflow-hidden rounded-[24px]"
                >
                  {/* Image Header with float tags */}
                  <div className="relative w-full h-[220px] overflow-hidden">
                    <Image
                      src={plot.image}
                      alt={plot.title}
                      fill
                      className="object-cover transition-transform duration-75 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      quality={85}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent pointer-events-none" />

                    {/* Left corner Prime Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider bg-gold-400 text-navy-950 shadow-gold border border-gold-400/25">
                        {plot.badge}
                      </span>
                    </div>

                    {/* Right corner Category Tag */}
                    <div className="absolute top-4 right-4">
                      <span className="px-2.5 py-1 rounded text-[9px] font-sans font-bold uppercase tracking-widest text-white/80 bg-navy-950/80 backdrop-blur-sm">
                        {plot.category}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <h3 className="font-display text-lg font-bold text-white transition-colors duration-300">
                        {plot.title}
                      </h3>

                      {/* Details row */}
                      <div className="flex flex-col gap-2 border-b border-white/5 pb-4 font-sans text-xs">
                        <div className="flex items-center gap-1.5 text-white/60">
                          <MapPin className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                          <span>{plot.location}</span>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <div className="flex items-center gap-1.5 text-white/70">
                            <Maximize2 className="h-4 w-4 text-gold-400 shrink-0" />
                            <span>{plot.area}</span>
                          </div>
                          {/* ROI Stat Badge */}
                          <div className="flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                            <TrendingUp className="h-3.5 w-3.5 shrink-0" />
                            <span className="font-bold font-sans text-[10px] uppercase tracking-wider">{plot.roi}</span>
                          </div>
                        </div>
                      </div>

                      {/* Highlights checklist */}
                      <ul className="space-y-2 font-sans text-xs text-white/75 mt-2">
                        {plot.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle className="h-4 w-4 shrink-0 text-gold-400 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pricing and CTA */}
                    <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
                      <div className="flex items-center justify-between text-xs font-sans">
                        <span className="text-white/40 uppercase font-semibold">Registry Price</span>
                        <span className="text-gold-400 font-extrabold text-sm">{plot.price}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant="outline"
                          className="w-full flex items-center justify-center gap-1 text-[10px] py-2.5 uppercase font-bold tracking-wider"
                          onClick={handleConsultClick}
                        >
                          <FileCheck className="h-3.5 w-3.5" />
                          Verify Title
                        </Button>
                        <Button
                          variant="gold"
                          className="w-full flex items-center justify-center gap-1 text-[10px] py-2.5 uppercase font-bold tracking-wider"
                          onClick={handleConsultClick}
                        >
                          Book Visit
                        </Button>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
