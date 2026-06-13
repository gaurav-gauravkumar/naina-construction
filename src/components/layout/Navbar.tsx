"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

interface NavLinkItem {
  label: string;
  href: string;
  isHash: boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#home", isHash: true },
  { label: "About Us", href: "#about", isHash: true },
  { label: "Services", href: "#services", isHash: true },
  { label: "Projects", href: "#projects", isHash: true },
  { label: "Blog", href: "/blog", isHash: false },
  { label: "Contact", href: "#contact", isHash: true },
];

const SCROLL_THRESHOLD = 50;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string, isHash: boolean) => {
      if (!isHash) {
        setIsMobileMenuOpen(false);
        return; // Allow standard next/link routing to complete
      }

      e.preventDefault();
      setIsMobileMenuOpen(false);

      const targetId = href.replace("#", "");
      if (pathname === "/") {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        } else if (href === "#home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else {
        router.push(`/${href}`);
      }
    },
    [pathname, router]
  );

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-navy-950/90 backdrop-blur-md shadow-lg shadow-navy-950/50 border-b border-gold-500/10"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "#home", true)}
            className="group flex flex-col leading-none"
          >
            <span className="font-display text-2xl font-bold tracking-wide lg:text-3xl">
              <span className="text-gold-400 transition-colors duration-300 group-hover:text-gold-300">
                NAINA
              </span>{" "}
              <span className="text-white">INFRA</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-[0.25em] text-white/60 uppercase lg:text-xs">
              Projects Pvt. Ltd.
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={pathname === "/" ? link.href : (link.isHash ? `/${link.href}` : link.href)}
                onClick={(e) => handleNavClick(e, link.href, link.isHash)}
                className="group relative px-4 py-2 text-sm font-medium text-white/80 transition-colors duration-300 hover:text-white"
              >
                {link.label}
                {/* Gold underline on hover */}
                <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-gradient-to-r from-gold-400 to-gold-600 transition-all duration-300 group-hover:w-3/4" />
              </Link>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            {/* Book Consultation - Desktop only */}
            <Button
              onClick={() => window.dispatchEvent(new CustomEvent("open-consultation"))}
              size="sm"
              variant="gold"
              className="hidden lg:inline-flex uppercase font-bold tracking-[0.05em] py-2 px-5 text-xs cursor-pointer"
            >
              Book Consultation
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors duration-300 hover:border-gold-500/50 hover:text-gold-400 lg:hidden cursor-pointer"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-full max-w-sm bg-navy-900/98 backdrop-blur-xl border-l border-gold-500/10 shadow-2xl"
            >
              {/* Close button */}
              <div className="flex justify-end p-6">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors duration-300 hover:border-gold-500/50 hover:text-gold-400 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile Nav Links */}
              <nav className="flex flex-col gap-1 px-6">
                {NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <Link
                      href={pathname === "/" ? link.href : (link.isHash ? `/${link.href}` : link.href)}
                      onClick={(e) => handleNavClick(e, link.href, link.isHash)}
                      className="group flex items-center gap-3 rounded-md px-4 py-3 text-lg font-medium text-white/80 transition-all duration-300 hover:bg-white/5 hover:text-gold-400"
                    >
                      <span className="h-[2px] w-0 bg-gold-400 transition-all duration-300 group-hover:w-4" />
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="mt-8 px-6">
                <Button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.dispatchEvent(new CustomEvent("open-consultation"));
                  }}
                  fullWidth
                  variant="gold"
                  className="uppercase font-bold tracking-[0.05em] cursor-pointer"
                >
                  Book Consultation
                </Button>
              </div>

              {/* Contact info in mobile menu */}
              <div className="absolute bottom-8 left-0 right-0 px-6">
                <div className="border-t border-white/10 pt-6 font-sans">
                  <p className="text-sm text-white/50">
                    Call us at{" "}
                    <a
                      href="tel:+918102771518"
                      className="text-gold-400 hover:text-gold-300 transition-colors"
                    >
                      +91 8102771518
                    </a>
                  </p>
                  <p className="mt-1 text-sm text-white/50">
                    <a
                      href="mailto:info@nainainfra.com"
                      className="text-gold-400 hover:text-gold-300 transition-colors"
                    >
                      info@nainainfra.com
                    </a>
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
