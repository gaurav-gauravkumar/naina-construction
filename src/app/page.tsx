import dynamic from "next/dynamic";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import JsonLd from "@/components/seo/JsonLd";

// Dynamic Section Skeleton Loader to prevent CLS (Cumulative Layout Shift)
function SectionSkeleton() {
  return (
    <div className="min-h-[350px] py-20 bg-navy-950 flex flex-col items-center justify-center px-4 animate-pulse">
      <div className="h-3 w-28 bg-white/5 rounded-full mb-3" />
      <div className="h-6 w-56 bg-white/10 rounded-full mb-8" />
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="h-40 bg-white/5 border border-white/5 rounded-[20px]" />
        <div className="h-40 bg-white/5 border border-white/5 rounded-[20px] hidden md:block" />
        <div className="h-40 bg-white/5 border border-white/5 rounded-[20px] hidden lg:block" />
      </div>
    </div>
  );
}

// Lazy Load components below the fold
const AboutSection = dynamic(() => import("@/components/sections/AboutSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const ServicesSection = dynamic(() => import("@/components/sections/ServicesSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const ProjectsSection = dynamic(() => import("@/components/sections/ProjectsSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const LandBrokerageSection = dynamic(() => import("@/components/sections/LandBrokerageSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const InvestmentSection = dynamic(() => import("@/components/sections/InvestmentSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const TimelineSection = dynamic(() => import("@/components/sections/TimelineSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const TrustSection = dynamic(() => import("@/components/sections/TrustSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const TestimonialsSection = dynamic(() => import("@/components/sections/TestimonialsSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const TeamSection = dynamic(() => import("@/components/sections/TeamSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const FAQSection = dynamic(() => import("@/components/sections/FAQSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const ContactSection = dynamic(() => import("@/components/sections/ContactSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

const MapSection = dynamic(() => import("@/components/sections/MapSection"), {
  loading: () => <SectionSkeleton />,
  ssr: true,
});

export default function Home() {
  return (
    <div className="relative min-h-screen bg-navy-950 text-white font-sans">
      {/* Inject Structured Data JSON-LD for Search Engines */}
      <JsonLd type="homepage" />

      {/* Hero Section */}
      <HeroSection />

      {/* Stats counter bar */}
      <StatsSection />

      {/* About Company */}
      <AboutSection />

      {/* Services Portfolio */}
      <ServicesSection />

      {/* Featured Projects Portfolio */}
      <ProjectsSection />

      {/* Land Brokerage Board */}
      <LandBrokerageSection />

      {/* Investment Opportunities portfolio */}
      <InvestmentSection />

      {/* Construction stages Timeline */}
      <TimelineSection />

      {/* Trust certifications list */}
      <TrustSection />

      {/* Client reviews slider */}
      <TestimonialsSection />

      {/* Leadership team directory */}
      <TeamSection />

      {/* Expandable FAQs accordions */}
      <FAQSection />

      {/* Conversation callback Form */}
      <ContactSection />

      {/* Embedded Maps coordinates frame */}
      <MapSection />
    </div>
  );
}
