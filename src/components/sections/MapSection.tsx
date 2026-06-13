"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

export default function MapSection() {
  return (
    <section id="location" className="relative py-20 bg-navy-950 overflow-hidden border-t border-white/5">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionTitle
          subtitle="Corporate Headquarters"
          title="Visit Our Office"
          description="Drop by for a premium real-estate advisory session. Located conveniently along the Danapur corridor in Patna."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Google Map Frame (lg:col-span-7) */}
          <div className="lg:col-span-7 rounded-[24px] overflow-hidden border border-white/10 shadow-2xl relative min-h-[380px]">
            <iframe
              title="Naina Construction Headquarters Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.6897258957597!2d85.02986427618588!3d25.615174577448833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed57fbf0000001%3A0xb35a09c25f4648b2!2sDanapur%20Patna%20Bihar!5e0!3m2!1sen!2sin!4v1718306000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "380px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Right: Office details panel (lg:col-span-5) */}
          <div className="lg:col-span-5 flex">
            <GlassCard
              variant="navy"
              hoverEffect={false}
              className="w-full p-8 border border-white/5 bg-navy-900/40 backdrop-blur-md rounded-[24px] flex flex-col justify-between"
            >
              <div className="flex flex-col gap-6">
                <h3 className="font-display text-lg font-bold text-white">
                  Head Office Location
                </h3>

                <div className="flex flex-col gap-5 font-sans text-sm text-white/70">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">Office Address</p>
                      <p className="mt-1 text-xs leading-relaxed">Near Usri Bazar, Danapur, Patna, Bihar - 801503</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-white/5 pt-4">
                    <Phone className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">Phone Support</p>
                      <p className="mt-1 text-xs">+91 8102771518</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-white/5 pt-4">
                    <Mail className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">Email Communications</p>
                      <p className="mt-1 text-xs">info@nainainfra.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-white/5 pt-4">
                    <Clock className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">Business Hours</p>
                      <p className="mt-1 text-xs">Mon – Sat: 9:00 AM – 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Friendly message */}
              <p className="font-sans text-xs text-white/40 leading-relaxed border-t border-white/5 pt-6 mt-6">
                🚗 Ample parking space is available for visitors. Please schedule call-backs in advance to secure priority director meetings.
              </p>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
