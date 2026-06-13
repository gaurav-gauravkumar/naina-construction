import React from "react";
import { faqs } from "@/data/company";

interface JsonLdProps {
  type: "homepage" | "blog";
  blogData?: {
    title: string;
    description: string;
    url: string;
    datePublished: string;
    authorName: string;
    imageUrl: string;
  };
}

export default function JsonLd({ type, blogData }: JsonLdProps) {
  if (type === "blog" && blogData) {
    const blogSchema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": blogData.url,
      },
      "headline": blogData.title,
      "description": blogData.description,
      "image": blogData.imageUrl,
      "datePublished": blogData.datePublished,
      "dateModified": blogData.datePublished,
      "author": {
        "@type": "Person",
        "name": blogData.authorName,
      },
      "publisher": {
        "@type": "Organization",
        "name": "Naina Infra Projects Pvt. Ltd.",
        "logo": {
          "@type": "ImageObject",
          "url": "https://nainainfra.com/og-image.jpg",
        },
      },
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
    );
  }

  // Homepage Schemas: Organization, ConstructionBusiness (replacing generic LocalBusiness), and FAQ
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Naina Infra Projects Pvt. Ltd.",
    "alternateName": "Naina Infra",
    "url": "https://nainainfra.com",
    "logo": "https://nainainfra.com/og-image.jpg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-8102771518",
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"],
    },
    "sameAs": [],
  };

  const constructionBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ConstructionBusiness",
    "name": "Naina Infra Projects Pvt. Ltd.",
    "image": "https://nainainfra.com/og-image.jpg",
    "@id": "https://nainainfra.com/#construction-business",
    "url": "https://nainainfra.com",
    "telephone": "+918102771518",
    "email": "info@nainainfra.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Near Usri Bazar, Danapur",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "801503",
      "addressCountry": "IN",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.615174577448833,
      "longitude": 85.02986427618588,
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      "opens": "09:00",
      "closes: ": "18:00",
    },
    "priceRange": "$$",
    "description":
      "Premium construction and real estate development company in Patna, Bihar offering RERA approved residential & commercial spaces, land plots mutation, and investment advisory.",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(constructionBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
