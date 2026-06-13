'use client';

import {
  Building2,
  Home,
  MapPin,
  MessageSquare,
  Factory,
  Palette,
  ClipboardList,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { services } from '@/data/services';
import FadeIn from '@/components/animations/FadeIn';
import Card3D from '@/components/animations/Card3D';

/* ── Icon name → component map ── */
const iconMap: Record<string, LucideIcon> = {
  Building2,
  Home,
  MapPin,
  MessageSquare,
  Factory,
  Palette,
  ClipboardList,
  TrendingUp,
};

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 lg:py-32 overflow-hidden">
      {/* ── Background ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #071536 0%, #050D1E 50%, #071536 100%)',
        }}
      />

      {/* ── Decorative radial glow ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <div className="text-center mb-16 lg:mb-20">
          <FadeIn>
            <span className="label-luxury text-[#D4AF37] tracking-[0.2em] mb-4 block">
              OUR SERVICES
            </span>
          </FadeIn>
          <FadeIn delay={0.15}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white heading-luxury">
              What We <span className="text-[#D4AF37]">Offer</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="max-w-2xl mx-auto mt-4 text-gray-400 body-premium text-lg">
              Comprehensive construction and real estate solutions tailored to
              deliver excellence at every stage.
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="gold-line-wide mx-auto mt-6" />
          </FadeIn>
        </div>

        {/* ── Services Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Building2;

            return (
              <FadeIn
                key={service.id}
                delay={0.1 + index * 0.08}
                direction="up"
              >
                <Card3D
                  className="relative h-full rounded-2xl"
                  intensity={8}
                  glowColor="rgba(212, 175, 55, 0.12)"
                >
                  <div className="group relative h-full p-7 rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/[0.08] transition-all duration-500 hover:border-[#D4AF37]/30 hover:bg-white/[0.07]">
                    {/* Icon */}
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] mb-5 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37]/15">
                      <IconComponent size={28} />
                    </div>

                    {/* Service Name */}
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {service.name}
                    </h3>

                    {/* Description (truncated for card) */}
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                      {service.description}
                    </p>

                    {/* Hover accent line */}
                    <div className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </Card3D>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
