"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Maximize2, Tag, Calendar, ChevronRight } from "lucide-react";
import { projects, projectCategories, ProjectCategory } from "@/data/projects";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import ParallaxWrapper from "@/components/animations/ParallaxWrapper";
import { motion, AnimatePresence } from "motion/react";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = projects.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  const handleConsultClick = () => {
    const element = document.getElementById("contact-card");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="projects" className="relative py-24 bg-navy-950 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] rounded-full bg-gold-500/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <SectionTitle
            subtitle="Premium Portfolios"
            title="Featured Landmarks"
            description="Explore our hallmark commercial hubs, modern residencies, and custom industrial developments in Patna."
            align="left"
            className="mb-0 max-w-2xl"
          />

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2 shrink-0">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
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

        {/* Projects Grid with Animations */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <GlassCard
                  variant="navy"
                  hoverEffect={true}
                  className="flex flex-col h-full border border-white/5 bg-navy-900/40 backdrop-blur-md overflow-hidden rounded-[24px]"
                >
                  {/* Parallax Image Wrap */}
                  <div className="relative w-full h-[240px] overflow-hidden">
                    <ParallaxWrapper speed={0.15} className="w-full h-full">
                      <div className="relative w-full h-[320px] -translate-y-10">
                        <Image
                          src={project.images[0]}
                          alt={project.name}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          quality={85}
                        />
                      </div>
                    </ParallaxWrapper>

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent pointer-events-none" />

                    {/* Status Badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider border ${
                          project.status === "Completed"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                            : project.status === "Ongoing"
                            ? "bg-gold-400/10 text-gold-400 border-gold-400/25"
                            : "bg-sky-500/10 text-sky-400 border-sky-500/25"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    {/* Category Label */}
                    <div className="absolute bottom-4 left-6">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-gold-400 bg-navy-950/80 backdrop-blur-sm px-2.5 py-1 rounded">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-gold-400">
                        {project.name}
                      </h3>

                      {/* Location & Details row */}
                      <div className="flex flex-col gap-1.5 font-sans text-xs text-white/60">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                          <span>{project.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                          <span>Delivered: 2024 / In Construction</span>
                        </div>
                      </div>

                      <p className="font-sans text-sm text-white/50 leading-relaxed mt-2 line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Specifications and CTA */}
                    <div className="flex flex-col gap-4 border-t border-white/5 pt-4">
                      <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                        <div className="flex items-center gap-2 text-white/70">
                          <Maximize2 className="h-4 w-4 text-gold-400 shrink-0" />
                          <span>{project.area}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/70 justify-end text-right">
                          <Tag className="h-4 w-4 text-gold-400 shrink-0" />
                          <span>{project.price.split(" - ")[0]}</span>
                        </div>
                      </div>

                      {/* Action CTA */}
                      <Button
                        variant="navy"
                        className="w-full flex items-center justify-center gap-1.5 text-xs py-3 uppercase font-bold tracking-wide"
                        onClick={handleConsultClick}
                      >
                        Request Quote / Layout
                        <ChevronRight className="h-4 w-4" />
                      </Button>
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
