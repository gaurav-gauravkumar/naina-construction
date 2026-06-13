'use client';

import { Building2, Users, Store, Calendar } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import CountUp from '@/components/animations/CountUp';

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

const stats: StatItem[] = [
  {
    icon: <Building2 className="w-8 h-8" />,
    value: 50,
    suffix: '+',
    label: 'Projects Completed',
  },
  {
    icon: <Users className="w-8 h-8" />,
    value: 100,
    suffix: '+',
    label: 'Happy Clients',
  },
  {
    icon: <Store className="w-8 h-8" />,
    value: 25,
    suffix: '+',
    label: 'Commercial Projects',
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    value: 10,
    suffix: '+',
    label: 'Years Experience',
  },
];

export default function StatsSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* ── Background ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #050D1E 0%, #0B1F4D 50%, #050D1E 100%)',
        }}
      />

      {/* ── Subtle top/bottom borders ── */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={0.15 * index} direction="up">
              <div className="group relative text-center p-6 lg:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm transition-all duration-500 hover:border-[#D4AF37]/30 hover:bg-white/[0.04] hover:shadow-[0_0_40px_rgba(212,175,55,0.08)]">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] mb-4 transition-transform duration-300 group-hover:scale-110">
                  {stat.icon}
                </div>

                {/* Counter */}
                <div className="mb-2">
                  <CountUp
                    end={stat.value}
                    suffix={stat.suffix}
                    duration={2.5}
                    className="text-4xl lg:text-5xl font-bold text-[#D4AF37] heading-luxury"
                  />
                </div>

                {/* Label */}
                <p className="text-sm lg:text-base text-gray-400 font-medium tracking-wide">
                  {stat.label}
                </p>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%)' }} />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
