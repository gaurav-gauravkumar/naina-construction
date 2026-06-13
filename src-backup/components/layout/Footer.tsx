import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Shield,
  BadgeCheck,
  Award,
  Building2,
} from "lucide-react";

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
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
] as const;

const TRUST_BADGES = [
  { icon: Shield, label: "RERA Approved" },
  { icon: BadgeCheck, label: "Government Approved" },
  { icon: Award, label: "ISO Certified" },
  { icon: Building2, label: "Verified Properties" },
] as const;

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-950 border-t border-gold-500/10">
      {/* Gold accent top line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="mb-6">
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold tracking-wide">
                  <span className="text-gold-500">NAINA</span>{" "}
                  <span className="text-white">INFRA</span>
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.25em] text-white/60 uppercase">
                  Projects Pvt. Ltd.
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/60 mb-6 max-w-xs">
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
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-white/50 transition-all duration-300 hover:border-gold-500/50 hover:text-gold-500 hover:bg-gold-500/5"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-6 font-display text-lg font-semibold text-white">
              Quick Links
            </h3>
            <div className="h-[2px] w-8 bg-gold-500 mb-6" />
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-gold-500"
                  >
                    <span className="h-[1px] w-0 bg-gold-500 transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="mb-6 font-display text-lg font-semibold text-white">
              Our Services
            </h3>
            <div className="h-[2px] w-8 bg-gold-500 mb-6" />
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="group flex items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-gold-500"
                  >
                    <span className="h-[1px] w-0 bg-gold-500 transition-all duration-300 group-hover:w-3" />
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
            <div className="h-[2px] w-8 bg-gold-500 mb-6" />
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com/?q=Usri+Bazar+Danapur+Patna+Bihar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-gold-500"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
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
                  className="group flex items-center gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-gold-500"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold-500" />
                  <span>+91 8102771518</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@nainainfra.com"
                  className="group flex items-center gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-gold-500"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold-500" />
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
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/20 bg-gold-500/5">
                  <Icon className="h-5 w-5 text-gold-500" />
                </div>
                <span className="text-xs font-medium tracking-wide text-white/70 uppercase">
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
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-white/40">
              © {currentYear} Naina Infra Projects Pvt. Ltd. All rights
              reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-white/40">
              <a
                href="#"
                className="transition-colors duration-300 hover:text-gold-500"
              >
                Privacy Policy
              </a>
              <span className="text-white/20">|</span>
              <a
                href="#"
                className="transition-colors duration-300 hover:text-gold-500"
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
