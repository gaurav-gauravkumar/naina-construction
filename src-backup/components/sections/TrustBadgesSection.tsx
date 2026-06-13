import { Shield, FileCheck, Award, BadgeCheck } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import { trustBadges } from '@/data/company';

const GOLD = '#D4AF37';

const badgeIcons: Record<string, React.ElementType> = {
  'RERA Approved': Shield,
  'Government Approved': FileCheck,
  'ISO 9001:2015': Award,
  'Verified Properties': BadgeCheck,
};

export default function TrustBadgesSection() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden" style={{ backgroundColor: '#050D1E' }}>
      {/* Top & bottom accent lines */}
      <div
        className="absolute inset-x-0 top-0 h-px opacity-15"
        style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px opacity-15"
        style={{ background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-wrap items-center justify-center gap-5 md:gap-8">
            {trustBadges.map((badge, index) => {
              const Icon = badgeIcons[badge.title] ?? Shield;

              return (
                <div
                  key={badge.id}
                  className="group flex items-center gap-3 rounded-xl border px-5 py-4 backdrop-blur-md transition-all duration-300 hover:scale-[1.03]"
                  style={{
                    borderColor: `${GOLD}25`,
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300"
                    style={{ backgroundColor: `${GOLD}12` }}
                  >
                    <Icon
                      className="h-5 w-5 transition-colors duration-300"
                      style={{ color: GOLD }}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {badge.title}
                    </p>
                    {badge.subtitle && (
                      <p className="text-xs text-gray-400">{badge.subtitle}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
