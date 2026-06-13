/* ============================================
   NAINA INFRA PROJECTS - Type Definitions
   ============================================ */

export interface Project {
  id: string;
  name: string;
  slug: string;
  category: "Commercial" | "Residential" | "Industrial";
  location: string;
  status: "Completed" | "Ongoing" | "Upcoming";
  description: string;
  features: string[];
  images: string[];
  price: string;
  area: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  review: string;
  rating: number;
  image: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "Commercial" | "Residential" | "Industrial" | "Interior" | "All";
}

export interface Investment {
  id: string;
  title: string;
  type: "Land" | "Flats" | "Commercial Spaces";
  roi: string;
  growth: string;
  description: string;
  features: string[];
}

export interface Property {
  id: string;
  title: string;
  type: "Residential" | "Commercial" | "Industrial" | "Land";
  area: string;
  price: string;
  location: string;
  features: string[];
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  social: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Award {
  id: string;
  title: string;
  year: string;
  description: string;
  icon: string;
}

export interface Lead {
  name: string;
  phone: string;
  email: string;
  propertyType: string;
  budget: string;
  message: string;
}

export interface CompanyStats {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export interface BlogBlock {
  type: "paragraph" | "heading" | "subheading" | "image" | "quote" | "list";
  content: string | string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: "Legal" | "Investment" | "Technology" | "General";
  tags: string[];
  author: {
    name: string;
    role: string;
    avatarInitials: string;
  };
  featuredImage: string;
  blocks: BlogBlock[];
}
