'use client';

import FadeIn from '@/components/animations/FadeIn';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { timelineMilestones } from '@/data/company';

const GOLD = '#D4AF37';
const DARK_BG = '#050D1E';
const NAVY = '#0B1F4D';

export default function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: DARK_BG }}
    >
      {/* Decorative glow */}
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full opacity-[0.04] blur-[140px]"
        style={{ background: GOLD }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-16 text-center">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: GOLD }}
          >
            Our Journey
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Construction Timeline
          </h2>
          <div className="mx-auto mt-5 h-px w-20" style={{ backgroundColor: GOLD }} />
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line — centered on md+, left-aligned on mobile */}
          <div
            className="absolute left-5 top-0 h-full w-px md:left-1/2 md:-translate-x-px"
            style={{
              background: `linear-gradient(180deg, transparent, ${GOLD}50, ${GOLD}50, transparent)`,
            }}
          />

          <div className="space-y-12 md:space-y-16">
            {timelineMilestones.map((milestone, index) => {
              const isEven = index % 2 === 0;

              return (
                <ScrollReveal
                  key={milestone.year}
                  animation="fade"
                  delay={index * 0.1}
                >
                  <div className="relative pl-14 md:pl-0">
                    {/* ── Mobile dot (visible < md) ── */}
                    <div className="absolute left-3 top-1 md:hidden">
                      <div
                        className="h-5 w-5 rounded-full border-2"
                        style={{
                          borderColor: GOLD,
                          backgroundColor: DARK_BG,
                          boxShadow: `0 0 14px ${GOLD}50`,
                        }}
                      />
                    </div>

                    {/* ── Desktop layout ── */}
                    <div
                      className={`flex flex-col md:flex-row md:items-start ${
                        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                      }`}
                    >
                      {/* Card side */}
                      <div className="w-full md:w-[calc(50%-2.5rem)]">
                        <div
                          className={`rounded-xl border border-white/10 p-6 transition-all duration-300 hover:border-[#D4AF37]/30 ${
                            isEven ? 'md:text-right' : 'md:text-left'
                          }`}
                          style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                        >
                          {/* Year badge */}
                          <span
                            className="mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-bold tracking-widest"
                            style={{
                              color: GOLD,
                              backgroundColor: `${GOLD}12`,
                              border: `1px solid ${GOLD}30`,
                            }}
                          >
                            {milestone.year}
                          </span>

                          <h3 className="mb-2 text-lg font-semibold text-white">
                            {milestone.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-gray-400">
                            {milestone.description}
                          </p>
                        </div>
                      </div>

                      {/* Center dot + connector (desktop only) */}
                      <div className="hidden shrink-0 md:flex md:w-20 md:items-start md:justify-center">
                        <div className="relative mt-5">
                          <div
                            className="h-5 w-5 rounded-full border-2"
                            style={{
                              borderColor: GOLD,
                              backgroundColor: NAVY,
                              boxShadow: `0 0 14px ${GOLD}50`,
                            }}
                          />
                          {/* Inner pulse */}
                          <div
                            className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                            style={{ backgroundColor: GOLD }}
                          />
                        </div>
                      </div>

                      {/* Empty spacer for the other half */}
                      <div className="hidden w-[calc(50%-2.5rem)] md:block" />
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* End cap */}
          <div className="mt-12 flex justify-center">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full border-2"
              style={{
                borderColor: GOLD,
                backgroundColor: DARK_BG,
                boxShadow: `0 0 20px ${GOLD}30`,
              }}
            >
              <span className="text-xs font-bold" style={{ color: GOLD }}>
                NOW
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
