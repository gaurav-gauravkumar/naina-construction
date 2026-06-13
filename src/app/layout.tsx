import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

import LenisProvider from "@/components/providers/LenisProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ConsultationModal from "@/components/layout/ConsultationModal";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Naina Infra Projects Pvt. Ltd. | Premium Construction & Real Estate",
  description:
    "Naina Infra Projects Pvt. Ltd. is a leading construction and real estate company in Patna, Bihar. We offer premium residential & commercial construction, interior design, real estate development, and renovation services with RERA compliance and government approvals.",
  keywords: [
    "construction company Patna",
    "real estate Bihar",
    "residential construction",
    "commercial construction",
    "interior design Patna",
    "RERA approved builder",
    "Naina Infra Projects",
    "premium construction",
    "real estate development Bihar",
    "property dealer Patna",
    "Danapur construction",
    "home construction Bihar",
    "renovation services Patna",
    "ISO certified builder",
  ],
  authors: [{ name: "Naina Infra Projects Pvt. Ltd." }],
  creator: "Naina Infra Projects Pvt. Ltd.",
  publisher: "Naina Infra Projects Pvt. Ltd.",
  metadataBase: new URL("https://nainainfra.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://nainainfra.com",
    siteName: "Naina Infra Projects Pvt. Ltd.",
    title: "Naina Infra Projects Pvt. Ltd. | Premium Construction & Real Estate",
    description:
      "Building dreams into reality. Premium construction and real estate solutions in Patna, Bihar. RERA approved, ISO certified.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Naina Infra Projects - Premium Construction & Real Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Naina Infra Projects Pvt. Ltd. | Premium Construction & Real Estate",
    description:
      "Building dreams into reality. Premium construction and real estate solutions in Patna, Bihar.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://nainainfra.com",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <head />
      <body className="min-h-full font-sans antialiased bg-navy-950 text-white">
        <ScrollProgress />
        <CustomCursor />
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingButtons />
          <ConsultationModal />
        </LenisProvider>
      </body>
    </html>
  );
}
