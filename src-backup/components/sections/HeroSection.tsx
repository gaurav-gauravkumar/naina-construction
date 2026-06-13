'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import TextReveal from '@/components/animations/TextReveal';
import FloatingParticles from '@/components/animations/FloatingParticles';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* ── Background Image ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Naina Infra Projects - Premium Construction"
          fill
          className="object-cover"
          priority
          quality={90}
        />
      </div>

      {/* ── Gradient Overlays ── */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(7,21,54,0.85) 0%, rgba(7,21,54,0.4) 40%, rgba(7,21,54,0.4) 60%, rgba(7,21,54,0.92) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 0%, rgba(5,13,30,0.6) 100%)',
        }}
      />

      {/* ── Floating Particles Overlay ── */}
      <div className="absolute inset-0 z-[3]">
        <FloatingParticles
          count={60}
          colors={['#D4AF37', '#FFFFFF', '#F5E6A3', '#C9A84C']}
          maxSize={2.5}
          minSize={0.8}
        />
      </div>

      {/* ── Hero Content ── */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Gold Badge */}
        <FadeIn delay={0.2}>
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="h-px w-8 bg-[#D4AF37]" />
            <span className="label-luxury text-[#D4AF37] tracking-[0.2em]">
              PREMIUM CONSTRUCTION &amp; REAL ESTATE
            </span>
            <span className="h-px w-8 bg-[#D4AF37]" />
          </div>
        </FadeIn>

        {/* Company Name */}
        <TextReveal
          text="NAINA INFRA PROJECTS"
          as="h1"
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight heading-luxury"
          delay={0.4}
          staggerDelay={0.06}
        />

        {/* Pvt. Ltd. */}
        <FadeIn delay={0.9}>
          <p className="text-2xl md:text-3xl lg:text-4xl font-semibold text-[#D4AF37] mt-2 mb-6 heading-luxury">
            Pvt. Ltd.
          </p>
        </FadeIn>

        {/* Tagline */}
        <FadeIn delay={1.1}>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 body-premium">
            Building Futures, Creating Trust
          </p>
        </FadeIn>

        {/* CTA Buttons */}
        <FadeIn delay={1.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <motion.a
              href="#properties"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-gold inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full"
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #e8c65a, #D4AF37)',
                backgroundSize: '200% auto',
                color: '#071536',
              }}
            >
              View Projects
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full border-2 border-[#D4AF37] text-white transition-all duration-300 hover:bg-[#D4AF37]/10 hover:shadow-[0_4px_30px_rgba(212,175,55,0.15)]"
            >
              Book Consultation
            </motion.a>
          </div>
        </FadeIn>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="flex flex-col items-center gap-2 cursor-pointer"
        >
          <span className="text-xs tracking-[0.15em] uppercase text-gray-400 font-medium">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5 text-[#D4AF37]" />
        </motion.div>
      </div>

      {/* ── Bottom Gradient Fade ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 z-[4]"
        style={{
          background: 'linear-gradient(to top, #071536 0%, transparent 100%)',
        }}
      />
    </section>
  );
}
