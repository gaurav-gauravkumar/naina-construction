"use client";

import { Mail } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/SocialIcons";
import { teamMembers } from "@/data/company";
import Card3D from "@/components/animations/Card3D";
import { SectionTitle } from "@/components/ui/SectionTitle";

export default function TeamSection() {
  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Deterministic styling gradients for member initials circles
  const avatarGradients = [
    "linear-gradient(135deg, #0B1F4D 0%, #142764 100%)",
    "linear-gradient(135deg, #142764 0%, #1e357a 100%)",
    "linear-gradient(135deg, #0B1F4D 0%, #1e357a 100%)",
    "linear-gradient(135deg, #142764 0%, #0B1F4D 100%)",
  ];

  return (
    <section id="team" className="relative py-24 bg-navy-950 overflow-hidden border-t border-white/5">
      {/* Background glow overlay */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] rounded-full bg-gold-500/5 blur-[90px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionTitle
          subtitle="Corporate Leadership"
          title="Meet the Experts"
          description="Naina Infra is powered by civil veterans, certified architects, and compliance attorneys dedicated to structural safety and absolute registry transparency."
          align="center"
          className="mb-16"
        />

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card3D
              key={member.id}
              className="h-full rounded-[24px] overflow-hidden group border border-white/5 bg-navy-900/40 backdrop-blur-md transition-all duration-300"
              intensity={5}
            >
              <div className="p-8 flex flex-col items-center text-center h-full justify-between gap-5">
                
                {/* Initials Avatar and Experience Badge */}
                <div className="relative flex justify-center items-center">
                  <div
                    className="h-24 w-24 rounded-full flex items-center justify-center font-display text-2xl font-bold text-white border-2 border-gold-400/25 shadow-lg select-none"
                    style={{
                      background: avatarGradients[index % avatarGradients.length],
                    }}
                  >
                    {getInitials(member.name)}
                  </div>
                  {/* Experience Badge */}
                  <div className="absolute -bottom-2.5 px-3 py-1 rounded-full bg-navy-950 border border-gold-400/40 text-[9px] font-sans font-bold text-gold-400 uppercase tracking-widest shadow-md">
                    {member.experience}
                  </div>
                </div>

                {/* Profile Details */}
                <div className="flex flex-col items-center gap-1.5 mt-2">
                  <h4 className="font-display text-lg font-bold text-white leading-none">
                    {member.name}
                  </h4>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-gold-400">
                    {member.role}
                  </span>
                  <p className="font-sans text-xs text-white/50 leading-relaxed mt-3 max-w-[200px]">
                    {member.bio}
                  </p>
                </div>

                {/* Social links bar */}
                <div className="flex items-center gap-3 border-t border-white/5 pt-4 w-full justify-center">
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-8 w-8 rounded-full border border-white/10 hover:border-gold-400/50 hover:text-gold-400 text-white/40 flex items-center justify-center transition-all cursor-pointer"
                    aria-label={`${member.name} LinkedIn Profile`}
                  >
                    <LinkedinIcon size={16} className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${member.social.email}`}
                    className="h-8 w-8 rounded-full border border-white/10 hover:border-gold-400/50 hover:text-gold-400 text-white/40 flex items-center justify-center transition-all cursor-pointer"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>

              </div>
            </Card3D>
          ))}
        </div>

      </div>
    </section>
  );
}
