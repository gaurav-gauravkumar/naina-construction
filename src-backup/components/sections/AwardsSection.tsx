'use client';

import { Trophy, Leaf, Shield, Zap, Star, Award } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import { awards } from '@/data/company';

const GOLD = '#D4AF37';
const NAVY = '#0B1F4D';

const iconMap: Record<string, React.ElementType> = {
  Trophy,
  Leaf,
  Shield,
  Zap,
  Star,
  Award,
  trophy: Trophy,
  award: Award,
  certificate: Shield,
  star: Star,
  heart: Award,
};

export default function AwardsSection() {
  return (
    <section
      id="awards"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: NAVY }}
    >
      {/* Decorative blob */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.03] blur-[140px]"
        style={{ background: GOLD }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-16 text-center">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: GOLD }}
          >
            Awards &amp; Achievements
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Recognized Excellence
          </h2>
          <div className="mx-auto mt-5 h-px w-20" style={{ backgroundColor: GOLD }} />
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-5 top-0 hidden h-full w-px md:left-1/2 md:block"
            style={{ background: `linear-gradient(180deg, ${GOLD}40, ${GOLD}10)` }}
          />

          <div className="space-y-10 md:space-y-14">
            {awards.map((award, index) => {
              const Icon = iconMap[award.icon] ?? Trophy;
              const isEven = index % 2 === 0;

              return (
                <FadeIn
                  key={award.id}
                  direction={isEven ? 'left' : 'right'}
                  delay={index * 0.12}
                >
                  <div
                    className={`relative flex flex-col md:flex-row md:items-start ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Content card */}
                    <div className="w-full md:w-[calc(50%-2rem)]">
                      <div
                        className="rounded-xl border border-white/10 p-6 transition-colors duration-300 hover:border-[#D4AF37]/30"
                        style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                      >
                        <div className="mb-4 flex items-center gap-3">
                          <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                            style={{ backgroundColor: `${GOLD}15` }}
                          >
                            <Icon className="h-5 w-5" style={{ color: GOLD }} />
                          </div>
                          <span
                            className="rounded-full px-3 py-1 text-xs font-bold tracking-wider"
                            style={{
                              color: GOLD,
                              backgroundColor: `${GOLD}12`,
                            }}
                          >
                            {award.year}
                          </span>
                        </div>
                        <h3 className="mb-2 text-base font-semibold text-white">
                          {award.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-gray-400">
                          {award.description}
                        </p>
                      </div>
                    </div>

                    {/* Center dot (desktop) */}
                    <div className="absolute left-1/2 top-6 hidden -translate-x-1/2 md:block">
                      <div
                        className="h-4 w-4 rounded-full border-2 shadow-lg"
                        style={{
                          borderColor: GOLD,
                          backgroundColor: NAVY,
                          boxShadow: `0 0 12px ${GOLD}40`,
                        }}
                      />
                    </div>

                    {/* Spacer for the other half */}
                    <div className="hidden w-[calc(50%-2rem)] md:block" />
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
