"use client";

import {
  MapPin,
  Phone,
  Mail,
  Shield,
  BadgeCheck,
  Award,
  Building2,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/ui/SocialIcons";
import { usePathname } from "next/navigation";
import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

const SERVICES = [
  "Residential Construction",
  "Commercial Construction",
  "Interior Design",
  "Real Estate Development",
  "Renovation & Remodeling",
] as const;

const SOCIAL_LINKS = [
  { icon: FacebookIcon, href: "#", label: "Facebook" },
  { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  { icon: TwitterIcon, href: "#", label: "Twitter" },
] as const;

const TRUST_BADGES = [
  { icon: Shield, label: "RERA Approved" },
  { icon: BadgeCheck, label: "Government Approved" },
  { icon: Award, label: "ISO Certified" },
  { icon: Building2, label: "Verified Properties" },
] as const;

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-950 border-t border-gold-500/10">
      {/* Gold accent top line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="mb-6">
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold tracking-wide">
                  <span className="text-gold-400">NAINA</span>{" "}
                  <span className="text-white">INFRA</span>
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.25em] text-white/60 uppercase">
                  Projects Pvt. Ltd.
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/60 mb-6 max-w-xs font-sans">
              Building dreams into reality with premium construction and real
              estate solutions. Trusted by hundreds of families across Bihar for
              quality, transparency, and timely delivery.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-300 hover:border-gold-400/50 hover:text-gold-400 hover:bg-gold-400/5"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-6 font-display text-lg font-semibold text-white">
              Quick Links
            </h3>
            <div className="h-[2px] w-8 bg-gold-400 mb-6" />
            <ul className="space-y-3 font-sans">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={pathname === "/" ? link.href : `/${link.href}`}
                    className="group flex items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-gold-400"
                  >
                    <span className="h-[1px] w-0 bg-gold-400 transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="mb-6 font-display text-lg font-semibold text-white">
              Our Services
            </h3>
            <div className="h-[2px] w-8 bg-gold-400 mb-6" />
            <ul className="space-y-3 font-sans">
              {SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="group flex items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-gold-400"
                  >
                    <span className="h-[1px] w-0 bg-gold-400 transition-all duration-300 group-hover:w-3" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="mb-6 font-display text-lg font-semibold text-white">
              Contact Info
            </h3>
            <div className="h-[2px] w-8 bg-gold-400 mb-6" />
            <ul className="space-y-4 font-sans">
              <li>
                <a
                  href="https://maps.google.com/?q=Usri+Bazar+Danapur+Patna+Bihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-gold-400"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>
                    Near Usri Bazar, Danapur,
                    <br />
                    Patna, Bihar
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+918102771518"
                  className="group flex items-center gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-gold-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                  <span>+91 8102771518</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@nainainfra.com"
                  className="group flex items-center gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-gold-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                  <span>info@nainainfra.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {TRUST_BADGES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/20 bg-gold-400/5">
                  <Icon className="h-5 w-5 text-gold-400" />
                </div>
                <span className="text-[10px] font-sans font-semibold tracking-wide text-white/70 uppercase">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/5 bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row font-sans">
            <p className="text-xs text-white/40">
              © {currentYear} Naina Infra Projects Pvt. Ltd. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-white/40">
              <a
                href="#"
                className="transition-colors duration-300 hover:text-gold-400"
              >
                Privacy Policy
              </a>
              <span className="text-white/20">|</span>
              <a
                href="#"
                className="transition-colors duration-300 hover:text-gold-400"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
