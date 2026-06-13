"use client";

import { Building2, Users, Store, Calendar } from "lucide-react";
import CountUp from "@/components/animations/CountUp";
import { GlassCard } from "@/components/ui/GlassCard";

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
}

const STATS_DATA: StatItem[] = [
  {
    icon: <Building2 className="h-6 w-6" />,
    value: 50,
    suffix: "+",
    label: "Projects Completed",
  },
  {
    icon: <Users className="h-6 w-6" />,
    value: 100,
    suffix: "+",
    label: "Happy Clients",
  },
  {
    icon: <Store className="h-6 w-6" />,
    value: 25,
    suffix: "+",
    label: "Commercial Projects",
  },
  {
    icon: <Calendar className="h-6 w-6" />,
    value: 10,
    suffix: "+",
    label: "Years Experience",
  },
];

export default function StatsSection() {
  return (
    <section className="relative py-16 bg-navy-950 overflow-hidden border-t border-b border-white/5">
      {/* Decorative top/bottom gold line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {STATS_DATA.map((stat, index) => (
            <GlassCard
              key={index}
              variant="navy"
              hoverEffect={true}
              className="py-8 px-6 text-center flex flex-col items-center border border-white/5 bg-navy-900/30 backdrop-blur-md"
            >
              {/* Animated Icon Frame */}
              <div className="h-12 w-12 rounded-xl bg-gold-400/10 flex items-center justify-center text-gold-400 mb-4 transition-transform duration-300 hover:scale-110">
                {stat.icon}
              </div>

              {/* Counter Value */}
              <div className="text-3xl sm:text-4xl font-display font-extrabold text-gold-400 leading-none mb-2">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>

              {/* Label */}
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-white/60">
                {stat.label}
              </span>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
