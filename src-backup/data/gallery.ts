import { GalleryItem } from "@/types";

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-001",
    src: "/images/commercial-complex.png",
    alt: "Naina Business Hub - Premium commercial complex in Danapur, Patna",
    category: "Commercial",
  },
  {
    id: "gal-002",
    src: "/images/residential.png",
    alt: "Naina Residency - Luxury residential apartments in Khagaul",
    category: "Residential",
  },
  {
    id: "gal-003",
    src: "/images/industrial.png",
    alt: "Naina Industrial Park - Modern warehousing facility in Bihta",
    category: "Industrial",
  },
  {
    id: "gal-004",
    src: "/images/interior.png",
    alt: "Premium interior design - Luxury living room with modern furnishings",
    category: "Interior",
  },
  {
    id: "gal-005",
    src: "/images/gallery-1.png",
    alt: "Naina Commerce Center - Glass facade commercial building on Boring Road",
    category: "Commercial",
  },
  {
    id: "gal-006",
    src: "/images/hero.png",
    alt: "Naina Heights - Ultra-premium high-rise apartments on Bailey Road",
    category: "Residential",
  },
  {
    id: "gal-007",
    src: "/images/commercial-complex.png",
    alt: "Naina Plaza - Mixed-use development on Fraser Road, Patna",
    category: "Commercial",
  },
  {
    id: "gal-008",
    src: "/images/interior.png",
    alt: "Bespoke modular kitchen - Contemporary design with premium finishes",
    category: "Interior",
  },
];

export const galleryCategories = [
  "All",
  "Commercial",
  "Residential",
  "Industrial",
  "Interior",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];
