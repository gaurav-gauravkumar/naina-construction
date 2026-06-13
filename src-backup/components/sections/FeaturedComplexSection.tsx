'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import {
  Store,
  Briefcase,
  LayoutGrid,
  UtensilsCrossed,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

const featureTypes = [
  { icon: <Store className="w-5 h-5" />, label: 'Shops' },
  { icon: <Briefcase className="w-5 h-5" />, label: 'Offices' },
  { icon: <LayoutGrid className="w-5 h-5" />, label: 'Showrooms' },
  { icon: <UtensilsCrossed className="w-5 h-5" />, label: 'Food Court' },
];

const featureChecklist = [
  'Prime Location',
  'Modern Architecture',
  'Premium Construction',
  'High ROI Investment',
  '24/7 Security',
  'Ample Parking',
];

export default function FeaturedComplexSection() {
  return (
    <section id="properties" className="relative py-24 lg:py-32 overflow-hidden">
      {/* ── Background Image with Parallax Effect ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/commercial-complex.png"
          alt="Premium Commercial Complex"
          fill
          className="object-cover"
          quality={85}
        />
      </div>

      {/* ── Dark Overlay ── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(135deg, rgba(5,13,30,0.93) 0%, rgba(11,31,77,0.88) 50%, rgba(5,13,30,0.95) 100%)',
        }}
      />

      {/* ── Subtle gold radial accent ── */}
      <div
        className="absolute top-1/3 right-0 w-[600px] h-[600px] z-[2] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ── Left Side: Feature Details ── */}
          <div>
            {/* Badge */}
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/[0.06]">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                <span className="label-luxury text-[#D4AF37] text-xs tracking-[0.15em]">
                  FEATURED PROJECT
                </span>
              </div>
            </FadeIn>

            {/* Heading */}
            <FadeIn delay={0.2}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white heading-luxury mb-6">
                Premium Commercial{' '}
                <span className="text-[#D4AF37]">Complex</span>
              </h2>
            </FadeIn>

            {/* Description */}
            <FadeIn delay={0.35}>
              <p className="text-lg text-gray-300 body-premium leading-relaxed mb-8 max-w-lg">
                A state-of-the-art commercial complex featuring modern office
                spaces, retail outlets, premium showrooms, and a vibrant food court.
                Strategically located in Danapur, Patna with excellent connectivity
                and designed for maximum business potential.
              </p>
            </FadeIn>

            {/* Feature Types Grid */}
            <FadeIn delay={0.5}>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {featureTypes.map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.08] bg-white/[0.03] transition-all duration-300 hover:border-[#D4AF37]/20 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
                      {feature.icon}
                    </div>
                    <span className="text-white font-medium text-sm">
                      {feature.label}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* CTA Button */}
            <FadeIn delay={0.65}>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300"
                style={{
                  background:
                    'linear-gradient(135deg, #D4AF37, #e8c65a, #D4AF37)',
                  backgroundSize: '200% auto',
                  color: '#071536',
                }}
              >
                Explore This Project
                <ArrowRight className="w-5 h-5" />
              </motion.a>
            </FadeIn>
          </div>

          {/* ── Right Side: Feature Checklist ── */}
          <div>
            <FadeIn direction="right" delay={0.3}>
              <div className="relative p-8 lg:p-10 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/[0.08]">
                {/* Card Header */}
                <h3 className="text-xl font-semibold text-white mb-8 heading-luxury">
                  Project <span className="text-[#D4AF37]">Highlights</span>
                </h3>

                {/* Checklist */}
                <div className="space-y-5">
                  {featureChecklist.map((feature, index) => (
                    <FadeIn
                      key={feature}
                      direction="right"
                      delay={0.4 + index * 0.1}
                    >
                      <div className="group flex items-center gap-4 p-3 rounded-xl transition-all duration-300 hover:bg-white/[0.04]">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] shrink-0 transition-all duration-300 group-hover:bg-[#D4AF37]/20 group-hover:scale-110">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <span className="text-gray-200 font-medium text-base transition-colors duration-300 group-hover:text-white">
                          {feature}
                        </span>
                        {/* Gold line that extends on hover */}
                        <div className="flex-1 h-px bg-gradient-to-r from-[#D4AF37]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </FadeIn>
                  ))}
                </div>

                {/* Decorative corner accents */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#D4AF37]/20 rounded-tr-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#D4AF37]/20 rounded-bl-2xl pointer-events-none" />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
