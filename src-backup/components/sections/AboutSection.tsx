'use client';

import Image from 'next/image';
import { Target, Eye, ShieldCheck } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

const valueCards = [
  {
    icon: <Target className="w-9 h-9" />,
    title: 'Our Mission',
    description:
      'To deliver premium-quality construction projects that exceed client expectations, combining innovation with integrity to build lasting landmarks across Bihar.',
  },
  {
    icon: <Eye className="w-9 h-9" />,
    title: 'Our Vision',
    description:
      'To become Bihar\'s most trusted name in real estate and construction, setting new benchmarks in quality, design, and customer satisfaction.',
  },
  {
    icon: <ShieldCheck className="w-9 h-9" />,
    title: 'Why Choose Us',
    description:
      'A decade of proven excellence, transparent dealings, on-time delivery, and an unwavering commitment to quality that has earned us 100+ happy clients.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* ── Background ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #071536 0%, #0B1F4D 50%, #071536 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <div className="text-center mb-16 lg:mb-20">
          <FadeIn>
            <span className="label-luxury text-[#D4AF37] tracking-[0.2em] mb-4 block">
              ABOUT US
            </span>
          </FadeIn>
          <FadeIn delay={0.15}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white heading-luxury">
              Building Excellence Since{' '}
              <span className="text-[#D4AF37]">2014</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="gold-line-wide mx-auto mt-6" />
          </FadeIn>
        </div>

        {/* ── Two-Column Content ── */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left: Text Content */}
          <div>
            <FadeIn direction="left" delay={0.2}>
              <p className="text-lg text-gray-300 body-premium mb-6 leading-relaxed">
                <span className="text-white font-semibold">
                  Naina Infra Projects Pvt. Ltd.
                </span>{' '}
                is a premier construction and real estate company headquartered in Patna,
                Bihar. Since our inception in 2014, we have been at the forefront of
                transforming the landscape of Bihar with world-class commercial complexes,
                premium residential spaces, and industrial facilities.
              </p>
            </FadeIn>

            <FadeIn direction="left" delay={0.35}>
              <p className="text-lg text-gray-300 body-premium mb-6 leading-relaxed">
                Our commitment to quality craftsmanship, transparent business practices,
                and innovative design has earned us the trust of over 100 satisfied clients.
                Every project we undertake is built on a foundation of integrity, precision,
                and a passion for excellence.
              </p>
            </FadeIn>

            <FadeIn direction="left" delay={0.5}>
              <div className="flex items-start gap-4 p-5 rounded-xl border border-[#D4AF37]/15 bg-[#D4AF37]/[0.04]">
                <div className="w-1 h-16 rounded-full bg-gradient-to-b from-[#D4AF37] to-[#D4AF37]/30 shrink-0" />
                <blockquote className="text-gray-200 italic body-premium">
                  &quot;We don&apos;t just construct buildings — we craft landmarks that
                  stand the test of time and create lasting value for our clients.&quot;
                </blockquote>
              </div>
            </FadeIn>
          </div>

          {/* Right: Image Card */}
          <FadeIn direction="right" delay={0.3}>
            <div className="relative group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-premium">
                <Image
                  src="/images/commercial-complex.png"
                  alt="Naina Infra Projects - Premium Commercial Complex"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(7,21,54,0.7) 0%, transparent 50%)',
                  }}
                />
                {/* Badge */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="glass-dark rounded-lg px-4 py-3">
                    <p className="text-[#D4AF37] text-sm font-semibold tracking-wider uppercase">
                      10+ Years of Excellence
                    </p>
                    <p className="text-gray-300 text-xs mt-1">
                      Trusted by 100+ clients across Bihar
                    </p>
                  </div>
                </div>
              </div>
              {/* Decorative gold corner accent */}
              <div className="absolute -top-3 -right-3 w-20 h-20 border-t-2 border-r-2 border-[#D4AF37]/40 rounded-tr-2xl pointer-events-none" />
              <div className="absolute -bottom-3 -left-3 w-20 h-20 border-b-2 border-l-2 border-[#D4AF37]/40 rounded-bl-2xl pointer-events-none" />
            </div>
          </FadeIn>
        </div>

        {/* ── Value Cards ── */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {valueCards.map((card, index) => (
            <FadeIn key={card.title} delay={0.2 + index * 0.15} direction="up">
              <div className="group relative h-full p-8 rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/[0.08] transition-all duration-500 hover:border-[#D4AF37]/25 hover:bg-white/[0.07] hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(212,175,55,0.1)]">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] mb-5 transition-all duration-300 group-hover:bg-[#D4AF37]/15 group-hover:scale-110">
                  {card.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-3 heading-luxury">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 body-premium leading-relaxed">
                  {card.description}
                </p>

                {/* Subtle bottom accent */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
