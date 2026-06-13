"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { motion, AnimatePresence } from "motion/react";

type FilterCat = "All" | "Residential" | "Commercial" | "Investor";

export default function TestimonialsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCat>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const filteredReviews = testimonials.filter(
    (t) => activeFilter === "All" || t.image === activeFilter
  );

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % filteredReviews.length);
  }, [filteredReviews.length]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  }, [filteredReviews.length]);

  // Restart auto play timer when index/filter changes
  const startTimer = useCallback(() => {
    if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    autoPlayTimerRef.current = setInterval(() => {
      handleNext();
    }, 6000); // Auto slide every 6 seconds
  }, [handleNext]);

  useEffect(() => {
    if (filteredReviews.length > 0) {
      startTimer();
    }
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [activeIndex, activeFilter, startTimer, filteredReviews.length]);

  // Reset active index when category changes
  const handleFilterChange = (cat: FilterCat) => {
    setActiveFilter(cat);
    setActiveIndex(0);
    setDirection(0);
  };

  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Slide animation settings
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : dir < 0 ? -100 : 0,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : dir < 0 ? 100 : 0,
      opacity: 0,
    }),
  };

  const activeReview = filteredReviews[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 bg-navy-950 overflow-hidden border-t border-white/5">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionTitle
          subtitle="Client Success Stories"
          title="What Our Partners Say"
          description="Read reviews from families and business directors who have constructed their futures with Naina Infra."
          align="center"
          className="mb-14"
        />

        {/* Categories Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {(["All", "Residential", "Commercial", "Investor"] as FilterCat[]).map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeFilter === cat
                  ? "bg-gold-400 text-navy-950 shadow-gold"
                  : "text-white/60 hover:text-white hover:bg-white/5 border border-white/10"
              }`}
            >
              {cat === "All" ? "All Reviews" : cat === "Investor" ? "Investors" : `${cat} Clients`}
            </button>
          ))}
        </div>

        {/* Carousel Container */}
        {filteredReviews.length > 0 ? (
          <div className="relative flex items-center justify-center min-h-[320px]">
            
            {/* Left Nav Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-0 lg:-left-16 z-10 h-10 w-10 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-gold-400 hover:border-gold-400/40 bg-navy-950/80 cursor-pointer transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Testimonials Review Card (AnimatePresence wrap) */}
            <div className="w-full max-w-2xl overflow-hidden px-4">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={activeReview.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full"
                >
                  <GlassCard
                    variant="navy"
                    hoverEffect={false}
                    className="p-8 border border-white/5 bg-navy-900/40 backdrop-blur-md relative rounded-[24px]"
                  >
                    {/* Big quote sign */}
                    <Quote className="absolute top-6 right-6 h-12 w-12 text-gold-400/10 pointer-events-none" />

                    {/* Review Body */}
                    <div className="flex flex-col gap-6">
                      
                      {/* Star ratings */}
                      <div className="flex items-center gap-1">
                        {Array.from({ length: activeReview.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                        ))}
                      </div>

                      {/* Text */}
                      <p className="font-sans text-sm sm:text-base leading-relaxed text-white/80 italic">
                        &ldquo;{activeReview.review}&rdquo;
                      </p>

                      {/* Author Details */}
                      <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-2">
                        {/* Initials avatar */}
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 text-navy-950 flex items-center justify-center font-display font-bold text-sm shadow-md">
                          {getInitials(activeReview.name)}
                        </div>
                        <div>
                          <h4 className="font-display text-sm font-bold text-white leading-none mb-1.5">
                            {activeReview.name}
                          </h4>
                          <span className="text-[10px] font-sans font-semibold uppercase tracking-wider text-gold-400/80">
                            {activeReview.role} • {activeReview.company}
                          </span>
                        </div>
                      </div>

                    </div>
                  </GlassCard>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Nav Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-0 lg:-right-16 z-10 h-10 w-10 flex items-center justify-center rounded-full border border-white/10 text-white/60 hover:text-gold-400 hover:border-gold-400/40 bg-navy-950/80 cursor-pointer transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

          </div>
        ) : (
          <div className="text-center py-8 text-white/50 text-sm font-sans">
            No testimonials found in this category.
          </div>
        )}

      </div>
    </section>
  );
}
