"use client";

import Image from "next/image";
import {
  Building2,
  Home,
  Map,
  ClipboardList,
  TrendingUp,
  Factory,
} from "lucide-react";
import Card3D from "@/components/animations/Card3D";
import { SectionTitle } from "@/components/ui/SectionTitle";

interface ServiceItem {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: React.ReactNode;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "commercial",
    name: "Commercial Construction",
    description:
      "Sculpting top-tier retail spaces, corporate headquarters, and high-rise office towers across Patna. Engineered for high foot traffic and RERA compliance.",
    image: "/images/commercial-complex.png",
    icon: <Building2 className="h-6 w-6" />,
  },
  {
    id: "residential",
    name: "Residential Construction",
    description:
      "Crafting premium luxury apartments, custom family bungalows, and gated communities featuring green landscaping, high security, and modern amenities.",
    image: "/images/residential.png",
    icon: <Home className="h-6 w-6" />,
  },
  {
    id: "land-brokerage",
    name: "Land Brokerage",
    description:
      "Assisting you in finding, verifying, and acquiring premium residential and commercial plots in Bihar with complete title checks and legal clearances.",
    image: "/images/gallery-1.png",
    icon: <Map className="h-6 w-6" />,
  },
  {
    id: "consultation",
    name: "Property Consultation",
    description:
      "Expert legal, architectural, and financial advice on building permits, government zoning approvals, valuation reports, and layout mappings.",
    image: "/images/gallery-2.png",
    icon: <ClipboardList className="h-6 w-6" />,
  },
  {
    id: "investment",
    name: "Investment Advisory",
    description:
      "Strategic guidance to help you navigate high-yield real estate investments in commercial rentals, developing hubs, and appreciation-oriented land plots.",
    image: "/images/gallery-3.png",
    icon: <TrendingUp className="h-6 w-6" />,
  },
  {
    id: "industrial",
    name: "Industrial Projects",
    description:
      "Building warehouse facilities, cold storage setups, and factory sheds designed with specialized structural load parameters and heavy equipment layouts.",
    image: "/images/industrial.png",
    icon: <Factory className="h-6 w-6" />,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 bg-navy-950 overflow-hidden">
      {/* Background decoration blur */}
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] rounded-full bg-gold-500/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle
          subtitle="Portfolio of Capabilities"
          title="Premium Infrastructure & Advisory Services"
          description="Naina Infra Projects provides complete end-to-end services, from structural blueprinting and layout zoning to the delivery of key-ready luxury landmarks."
          align="center"
          className="mb-16"
        />

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <Card3D
              key={service.id}
              className="h-full rounded-[24px] overflow-hidden group border border-white/5 bg-navy-900/40 backdrop-blur-md transition-all duration-300"
              intensity={6}
            >
              {/* Image Header with Golden glow */}
              <div className="relative w-full h-[200px] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={85}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent" />
                
                {/* Floating Icon Card */}
                <div className="absolute bottom-4 left-6 h-12 w-12 rounded-xl bg-navy-950/90 backdrop-blur-md border border-gold-400/20 flex items-center justify-center text-gold-400 shadow-md">
                  {service.icon}
                </div>
              </div>

              {/* Service Details */}
              <div className="p-6 pb-8 flex flex-col gap-3">
                <h3 className="font-display text-xl font-bold text-white transition-colors duration-300 group-hover:text-gold-400">
                  {service.name}
                </h3>
                <p className="font-sans text-sm text-white/60 leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom interactive border lines */}
                <div className="h-[2px] w-0 bg-gradient-to-r from-gold-400 to-gold-600 transition-all duration-500 group-hover:w-full rounded-full mt-4" />
              </div>
            </Card3D>
          ))}
        </div>

      </div>
    </section>
  );
}
