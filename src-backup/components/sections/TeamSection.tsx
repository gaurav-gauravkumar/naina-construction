'use client';

import { Linkedin, Twitter, Mail } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import Card3D from '@/components/animations/Card3D';
import { teamMembers } from '@/data/company';

const GOLD = '#D4AF37';
const DARK_BG = '#050D1E';

/** Extract initials from a full name */
function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/** Deterministic gradient for avatar backgrounds */
const avatarGradients = [
  'linear-gradient(135deg, #0B1F4D, #1a3a7a)',
  'linear-gradient(135deg, #1a2744, #2d4a7a)',
  'linear-gradient(135deg, #0f2847, #244680)',
  'linear-gradient(135deg, #132d52, #1e3f6e)',
  'linear-gradient(135deg, #0d2240, #264a80)',
  'linear-gradient(135deg, #11294a, #2b5090)',
];

const socialIcons: Record<string, React.ElementType> = {
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
};

export default function TeamSection() {
  return (
    <section
      id="team"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: DARK_BG }}
    >
      {/* Decorative accent */}
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full opacity-[0.03] blur-[120px]"
        style={{ background: GOLD }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeIn className="mb-14 text-center">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.25em]"
            style={{ color: GOLD }}
          >
            Our Team
          </p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Meet The Experts
          </h2>
          <div className="mx-auto mt-5 h-px w-20" style={{ backgroundColor: GOLD }} />
        </FadeIn>

        {/* Team Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <FadeIn key={member.id} delay={index * 0.1}>
              <Card3D
                className="relative h-full overflow-hidden rounded-2xl border border-white/10"
                intensity={6}
              >
                <div
                  className="flex h-full flex-col items-center p-8 text-center"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  {/* Avatar */}
                  <div
                    className="mb-5 flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold tracking-wider text-white shadow-lg"
                    style={{
                      background: avatarGradients[index % avatarGradients.length],
                      border: `2px solid ${GOLD}40`,
                    }}
                  >
                    {getInitials(member.name)}
                  </div>

                  {/* Name */}
                  <h3 className="mb-1 text-lg font-semibold text-white">
                    {member.name}
                  </h3>

                  {/* Role */}
                  <p
                    className="mb-4 text-sm font-medium"
                    style={{ color: GOLD }}
                  >
                    {member.role}
                  </p>

                  {/* Bio */}
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-400">
                    {member.bio}
                  </p>

                  {/* Social Links */}
                  <div className="flex items-center gap-3">
                    {Object.entries(member.social).map(([platform, url]) => {
                      if (!url) return null;
                      const Icon = socialIcons[platform];
                      if (!Icon) return null;

                      const href =
                        platform === 'email' ? `mailto:${url}` : url;

                      return (
                        <a
                          key={platform}
                          href={href}
                          target={platform === 'email' ? undefined : '_blank'}
                          rel={platform === 'email' ? undefined : 'noopener noreferrer'}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition-all duration-200 hover:border-[#D4AF37]/40 hover:text-white"
                          aria-label={`${member.name} on ${platform}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </Card3D>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
