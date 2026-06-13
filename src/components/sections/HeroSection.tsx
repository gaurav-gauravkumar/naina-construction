"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Shield, BadgeCheck, Award, Building2, CheckCircle2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import FloatingParticles from "@/components/animations/FloatingParticles";
import CountUp from "@/components/animations/CountUp";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const skylineRef = useRef<SVGSVGElement>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Lead capture state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("residential");

  useGSAP(
    () => {
      // 1. Draw skyline outlines
      const paths = skylineRef.current?.querySelectorAll(".skyline-path");
      if (paths) {
        gsap.fromTo(
          paths,
          { strokeDasharray: "1000", strokeDashoffset: "1000" },
          { strokeDashoffset: "0", duration: 3, ease: "power2.out", stagger: 0.15 }
        );
      }

      // 2. Flicker window lights
      const windows = skylineRef.current?.querySelectorAll(".skyline-window");
      if (windows) {
        gsap.fromTo(
          windows,
          { opacity: 0 },
          {
            opacity: () => (Math.random() > 0.4 ? 0.9 : 0.1),
            duration: 1.5,
            stagger: 0.03,
            ease: "rough({ template: none.out, strength: 1, points: 20, taper: none, randomize: true, clamp: true })",
            delay: 1.5,
          }
        );
      }

      // 3. Slow rotation for crane arm
      const craneArm = skylineRef.current?.querySelector(".crane-arm");
      if (craneArm) {
        gsap.to(craneArm, {
          rotation: 6,
          transformOrigin: "left bottom",
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // 4. Stagger reveal hero contents
      gsap.fromTo(
        ".hero-reveal-text",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );

      // 5. Slide in floating stats and consultation card
      gsap.fromTo(
        ".hero-reveal-card",
        { opacity: 0, x: 50, scale: 0.95 },
        { opacity: 1, x: 0, scale: 1, duration: 1, ease: "back.out(1.2)", delay: 0.8 }
      );

      gsap.fromTo(
        ".hero-reveal-stat-badge",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out", delay: 1 }
      );
    },
    { scope: containerRef }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setFormSubmitted(true);
    // Simulate API Submission
  };

  const handleScrollToSection = (targetId: string) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-navy-950"
    >
      {/* ── Background Overlays ── */}
      <div className="absolute inset-0 z-0">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-navy-500/10 blur-[120px] pointer-events-none" />
      </div>

      {/* Floating Canvas Particles */}
      <div className="absolute inset-0 z-0">
        <FloatingParticles
          count={40}
          colors={["#D4AF37", "#FFFFFF", "#C9A84C"]}
          maxSize={2.0}
          minSize={0.6}
        />
      </div>

      {/* ── Animated Vector Skyline (Background / Midground) ── */}
      <svg
        ref={skylineRef}
        className="absolute bottom-0 right-0 w-full lg:w-[50%] h-[50%] lg:h-[75%] opacity-20 lg:opacity-35 pointer-events-none z-0 select-none"
        viewBox="0 0 800 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Blueprint Grid Lines */}
        <g stroke="rgba(212, 175, 55, 0.04)" strokeWidth="1">
          <line x1="0" y1="100" x2="800" y2="100" />
          <line x1="0" y1="200" x2="800" y2="200" />
          <line x1="0" y1="300" x2="800" y2="300" />
          <line x1="0" y1="400" x2="800" y2="400" />
          <line x1="0" y1="500" x2="800" y2="500" />
          <line x1="100" y1="0" x2="100" y2="600" />
          <line x1="200" y1="0" x2="200" y2="600" />
          <line x1="300" y1="0" x2="300" y2="600" />
          <line x1="400" y1="0" x2="400" y2="600" />
          <line x1="500" y1="0" x2="500" y2="600" />
          <line x1="600" y1="0" x2="600" y2="600" />
          <line x1="700" y1="0" x2="700" y2="600" />
        </g>

        {/* Building 1 (Left Tall Outline) */}
        <path
          className="skyline-path"
          d="M100 600 V250 H200 V600"
          stroke="rgba(212, 175, 55, 0.3)"
          strokeWidth="1.5"
        />
        {/* Windows Building 1 */}
        <g fill="#D4AF37">
          <rect className="skyline-window" x="120" y="280" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="142" y="280" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="165" y="280" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="120" y="320" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="142" y="320" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="165" y="320" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="120" y="360" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="142" y="360" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="165" y="360" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="120" y="400" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="142" y="400" width="12" height="15" rx="1" />
          <rect className="skyline-window" x="165" y="400" width="12" height="15" rx="1" />
        </g>

        {/* Building 2 (Luxury Tower with Slanted Roof) */}
        <path
          className="skyline-path"
          d="M240 600 V180 L350 100 V600"
          stroke="rgba(212, 175, 55, 0.35)"
          strokeWidth="2"
        />
        {/* Diagonal architectural struts */}
        <line
          className="skyline-path"
          x1="240"
          y1="180"
          x2="350"
          y2="280"
          stroke="rgba(212, 175, 55, 0.15)"
          strokeWidth="1"
        />
        <line
          className="skyline-path"
          x1="240"
          y1="300"
          x2="350"
          y2="400"
          stroke="rgba(212, 175, 55, 0.15)"
          strokeWidth="1"
        />
        {/* Windows Building 2 */}
        <g fill="#D4AF37">
          <circle className="skyline-window" cx="270" cy="220" r="4" />
          <circle className="skyline-window" cx="295" cy="220" r="4" />
          <circle className="skyline-window" cx="320" cy="220" r="4" />
          <rect className="skyline-window" x="265" y="260" width="15" height="10" rx="1" />
          <rect className="skyline-window" x="300" y="260" width="15" height="10" rx="1" />
          <rect className="skyline-window" x="265" y="300" width="15" height="10" rx="1" />
          <rect className="skyline-window" x="300" y="300" width="15" height="10" rx="1" />
          <rect className="skyline-window" x="265" y="340" width="15" height="10" rx="1" />
          <rect className="skyline-window" x="300" y="340" width="15" height="10" rx="1" />
          <rect className="skyline-window" x="265" y="380" width="15" height="10" rx="1" />
          <rect className="skyline-window" x="300" y="380" width="15" height="10" rx="1" />
        </g>

        {/* Building 3 (Modern Block Outline) */}
        <path
          className="skyline-path"
          d="M390 600 V300 H550 V600"
          stroke="rgba(212, 175, 55, 0.25)"
          strokeWidth="1.5"
        />
        {/* Structural cross bracing inside building 3 */}
        <line className="skyline-path" x1="390" y1="300" x2="550" y2="450" stroke="rgba(212, 175, 55, 0.1)" strokeWidth="1" />
        <line className="skyline-path" x1="550" y1="300" x2="390" y2="450" stroke="rgba(212, 175, 55, 0.1)" strokeWidth="1" />
        {/* Windows Building 3 */}
        <g fill="#D4AF37">
          <rect className="skyline-window" x="410" y="330" width="22" height="6" />
          <rect className="skyline-window" x="445" y="330" width="22" height="6" />
          <rect className="skyline-window" x="480" y="330" width="22" height="6" />
          <rect className="skyline-window" x="515" y="330" width="22" height="6" />
          <rect className="skyline-window" x="410" y="360" width="22" height="6" />
          <rect className="skyline-window" x="445" y="360" width="22" height="6" />
          <rect className="skyline-window" x="480" y="360" width="22" height="6" />
          <rect className="skyline-window" x="515" y="360" width="22" height="6" />
        </g>

        {/* Building 4 (Right Pyramid Spire) */}
        <path
          className="skyline-path"
          d="M580 600 L660 150 L740 600"
          stroke="rgba(212, 175, 55, 0.3)"
          strokeWidth="2"
        />
        {/* Horizon Grid base line */}
        <line x1="0" y1="599" x2="800" y2="599" stroke="rgba(212, 175, 55, 0.4)" strokeWidth="2" />

        {/* Crane Silhouette (Upper center) */}
        <g className="skyline-crane" transform="translate(420, 80)">
          {/* Crane mast vertical */}
          <line className="skyline-path" x1="50" y1="220" x2="50" y2="40" stroke="rgba(212, 175, 55, 0.25)" strokeWidth="2" />
          {/* Crane diagonal braces */}
          <line className="skyline-path" x1="50" y1="220" x2="35" y2="170" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />
          <line className="skyline-path" x1="50" y1="170" x2="65" y2="120" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />
          {/* Crane Arm group (rotatable) */}
          <g className="crane-arm">
            {/* Jib horizontal */}
            <line className="skyline-path" x1="-60" y1="40" x2="140" y2="40" stroke="rgba(212, 175, 55, 0.35)" strokeWidth="2.5" />
            {/* Tower peak */}
            <path className="skyline-path" d="M50 40 L40 10 L30 40 Z" stroke="rgba(212, 175, 55, 0.25)" strokeWidth="1" />
            {/* Counter jib support */}
            <line className="skyline-path" x1="40" y1="10" x2="-40" y2="40" stroke="rgba(212, 175, 55, 0.25)" strokeWidth="1.2" />
            {/* Jib support line */}
            <line className="skyline-path" x1="40" y1="10" x2="100" y2="40" stroke="rgba(212, 175, 55, 0.25)" strokeWidth="1.2" />
            {/* Counterweight */}
            <rect x="-50" y="40" width="20" height="15" fill="rgba(212, 175, 55, 0.3)" />
            {/* Hook line */}
            <line className="skyline-path" x1="110" y1="40" x2="110" y2="100" stroke="rgba(212, 175, 55, 0.2)" strokeWidth="1" />
            <circle cx="110" cy="100" r="2.5" fill="#D4AF37" />
          </g>
        </g>
      </svg>

      {/* ── Main Content Grid ── */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Column 1: Copy, CTAs, and Badges (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Premium Gold Tagline Badge */}
            <div className="hero-reveal-text inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold-500/20 bg-gold-500/5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.2em] text-gold-400">
                Premium Real Estate & Infrastructure
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-reveal-text font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              Building Futures, <br />
              <span className="text-gradient-gold">Creating Trust.</span>
            </h1>

            {/* Subheadline */}
            <p className="hero-reveal-text font-sans text-base sm:text-lg text-white/70 max-w-2xl leading-relaxed mb-8">
              Premium Commercial, Residential & Land Development Solutions in Bihar. 
              Partner with Naina Infra Projects to sculpt architectural landmarks and secure prime properties with full RERA compliance.
            </p>

            {/* CTA Buttons */}
            <div className="hero-reveal-text flex flex-row items-center gap-4 mb-12 w-full sm:w-auto">
              <Button
                variant="gold"
                size="lg"
                className="uppercase tracking-[0.05em] text-xs font-bold"
                onClick={() => handleScrollToSection("services")}
              >
                Explore Projects
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="uppercase tracking-[0.05em] text-xs font-bold"
                onClick={() => handleScrollToSection("contact-card")}
              >
                Book Consultation
              </Button>
            </div>

            {/* Trust Badges Bar */}
            <div className="hero-reveal-text border-t border-white/10 pt-6 w-full max-w-xl">
              <p className="text-[10px] font-sans font-bold tracking-widest text-white/40 uppercase mb-4">
                Approved & Certified Partnerships
              </p>
              <div className="flex flex-wrap items-center gap-6 text-white/50">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-gold-400" />
                  <span className="text-xs font-sans font-semibold tracking-wide uppercase text-white/80">RERA Approved</span>
                </div>
                <div className="flex items-center gap-2">
                  <BadgeCheck className="h-5 w-5 text-gold-400" />
                  <span className="text-xs font-sans font-semibold tracking-wide uppercase text-white/80">Gov Approved</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-gold-400" />
                  <span className="text-xs font-sans font-semibold tracking-wide uppercase text-white/80">ISO 9001 Certified</span>
                </div>
              </div>
            </div>

            {/* Construction Achievements Floating Stats Row */}
            <div className="mt-12 flex flex-wrap gap-4 w-full">
              {/* Stat 1 */}
              <GlassCard
                variant="light"
                hoverEffect={true}
                className="hero-reveal-stat-badge flex items-center gap-4 py-3 px-5 border border-white/5 bg-navy-950/40 backdrop-blur-md"
              >
                <div className="h-10 w-10 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400 shrink-0">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gold-400 leading-none">
                    <CountUp end={10} suffix="+" />
                  </div>
                  <div className="text-[10px] font-sans font-medium uppercase tracking-wider text-white/60 mt-1">
                    Years Excellence
                  </div>
                </div>
              </GlassCard>

              {/* Stat 2 */}
              <GlassCard
                variant="light"
                hoverEffect={true}
                className="hero-reveal-stat-badge flex items-center gap-4 py-3 px-5 border border-white/5 bg-navy-950/40 backdrop-blur-md"
              >
                <div className="h-10 w-10 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400 shrink-0">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gold-400 leading-none">
                    <CountUp end={50} suffix="+" />
                  </div>
                  <div className="text-[10px] font-sans font-medium uppercase tracking-wider text-white/60 mt-1">
                    Completed Projects
                  </div>
                </div>
              </GlassCard>

              {/* Stat 3 */}
              <GlassCard
                variant="light"
                hoverEffect={true}
                className="hero-reveal-stat-badge flex items-center gap-4 py-3 px-5 border border-white/5 bg-navy-950/40 backdrop-blur-md"
              >
                <div className="h-10 w-10 rounded-lg bg-gold-400/10 flex items-center justify-center text-gold-400 shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gold-400 leading-none">
                    <CountUp end={100} suffix="+" />
                  </div>
                  <div className="text-[10px] font-sans font-medium uppercase tracking-wider text-white/60 mt-1">
                    Happy Clients
                  </div>
                </div>
              </GlassCard>
            </div>

          </div>

          {/* Column 2: VIP Lead Generation Form Card (lg:col-span-5) */}
          <div id="contact-card" className="lg:col-span-5 flex justify-center lg:justify-end z-10">
            <GlassCard
              variant="navy"
              hoverEffect={false}
              className="hero-reveal-card w-full max-w-md p-8 border border-gold-400/15 shadow-gold-lg/5 bg-navy-950/80 backdrop-blur-xl"
            >
              {!formSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="text-center mb-2">
                    <h3 className="font-display text-xl font-bold text-white mb-2">
                      Schedule a VIP Consultation
                    </h3>
                    <p className="font-sans text-xs text-white/60">
                      Submit details for a direct callback from our project advisors.
                    </p>
                  </div>

                  {/* Name Input */}
                  <div className="flex flex-col gap-1.5 font-sans">
                    <label htmlFor="name" className="text-xs font-semibold text-white/80">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g., Gaurav Kumar"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/50"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-1.5 font-sans">
                    <label htmlFor="phone" className="text-xs font-semibold text-white/80">
                      Mobile Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="e.g., +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/50"
                    />
                  </div>

                  {/* Project Type Select */}
                  <div className="flex flex-col gap-1.5 font-sans">
                    <label htmlFor="project-type" className="text-xs font-semibold text-white/80">
                      Interest Area
                    </label>
                    <select
                      id="project-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full bg-navy-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-400/50"
                    >
                      <option value="residential">Residential Apartments</option>
                      <option value="commercial">Commercial complexes</option>
                      <option value="brokerage">Land Buying & Brokerage</option>
                      <option value="advisory">Real Estate Investment</option>
                    </select>
                  </div>

                  {/* Submit CTA */}
                  <Button
                    type="submit"
                    variant="gold"
                    className="w-full uppercase font-bold tracking-wide mt-2 py-3.5 text-xs"
                  >
                    Request Callback
                  </Button>

                  <p className="text-[10px] text-center text-white/40 font-sans mt-1">
                    🔒 Data secured. RERA compliant advisor matching.
                  </p>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-10">
                  <div className="h-16 w-16 rounded-full bg-gold-400/10 text-gold-400 flex items-center justify-center mb-6 border border-gold-400/25">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    Consultation Requested
                  </h3>
                  <p className="font-sans text-sm text-white/70 max-w-xs leading-relaxed mb-6">
                    Thank you, <span className="text-gold-400 font-semibold">{name}</span>. A premier advisor from Naina Infra will contact you at <span className="text-gold-400 font-semibold">{phone}</span> shortly.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="uppercase font-bold tracking-wide text-xs"
                    onClick={() => {
                      setFormSubmitted(false);
                      setName("");
                      setPhone("");
                    }}
                  >
                    Submit Another Inquiry
                  </Button>
                </div>
              )}
            </GlassCard>
          </div>

        </div>
      </div>

      {/* ── Bottom Section Divider Gradient ── */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy-950 to-transparent pointer-events-none z-1" />
    </section>
  );
}
