import { CompanyStats, TeamMember, Award, FAQ } from "@/types";

/* ── Company Info ── */
export const companyInfo = {
  name: "Naina Infra Projects Pvt. Ltd.",
  shortName: "Naina Infra",
  tagline: "Building Dreams, Delivering Excellence",
  phone: "8102771518",
  email: "info@nainainfra.com",
  address: "Near Usri Bazar, Danapur, Patna, Bihar",
  city: "Patna",
  state: "Bihar",
  pincode: "801503",
  website: "https://nainainfra.com",
  foundedYear: 2015,
  gstin: "10XXXXX1234X1Z5",
  cin: "U45200BR2015PTC000000",
};

/* ── Company Statistics ── */
export const companyStats: CompanyStats[] = [
  {
    label: "Projects Completed",
    value: 50,
    suffix: "+",
    icon: "Building2",
  },
  {
    label: "Happy Clients",
    value: 100,
    suffix: "+",
    icon: "Users",
  },
  {
    label: "Commercial Projects",
    value: 25,
    suffix: "+",
    icon: "Landmark",
  },
  {
    label: "Years of Experience",
    value: 10,
    suffix: "+",
    icon: "Award",
  },
];

/* ── Mission, Vision & Values ── */
export const mission =
  "To transform the infrastructure landscape of Bihar by delivering world-class construction projects that combine innovative design, superior quality, and unwavering commitment to client satisfaction. We aim to build structures that stand as testaments to excellence for generations.";

export const vision =
  "To be Bihar's most trusted and admired construction company — recognized for integrity, innovation, and the enduring quality of our work. We envision a future where every family and business in Patna has access to premium, thoughtfully designed spaces.";

export const values = [
  {
    title: "Quality First",
    description:
      "We never compromise on quality. From foundation to finishing, every element meets the highest standards of construction excellence.",
    icon: "Shield",
  },
  {
    title: "Integrity & Transparency",
    description:
      "Honest pricing, clear communication, and transparent processes. Our clients always know where their project stands and where their money goes.",
    icon: "HandshakeIcon",
  },
  {
    title: "Innovation",
    description:
      "We embrace modern construction technologies, sustainable practices, and contemporary design to deliver future-ready structures.",
    icon: "Lightbulb",
  },
  {
    title: "Client Commitment",
    description:
      "Every project is a partnership. We listen, adapt, and deliver spaces that exceed expectations — on time and within budget.",
    icon: "Heart",
  },
  {
    title: "Sustainability",
    description:
      "We build responsibly — incorporating eco-friendly materials, energy-efficient systems, and green practices in every project we undertake.",
    icon: "Leaf",
  },
  {
    title: "Safety Excellence",
    description:
      "Zero-compromise safety culture at every construction site. We protect our workers, our clients, and the communities we build in.",
    icon: "HardHat",
  },
];

/* ── Team Members ── */
export const teamMembers: TeamMember[] = [
  {
    id: "team-001",
    name: "Rajiv Kumar",
    role: "Founder & Managing Director",
    image: "/images/hero.png",
    bio: "With over 15 years of experience in the construction industry, Rajiv founded Naina Infra with a vision to elevate Bihar's infrastructure standards. His leadership and strategic vision have driven the company's growth from a small firm to one of Patna's most respected construction companies.",
    social: {
      linkedin: "https://linkedin.com",
      email: "rajiv@nainainfra.com",
    },
  },
  {
    id: "team-002",
    name: "Anjali Sinha",
    role: "Chief Architect",
    image: "/images/hero.png",
    bio: "An NIT graduate with a passion for sustainable architecture, Anjali brings international design sensibilities to every project. Her designs seamlessly blend modern aesthetics with functional efficiency, earning recognition from industry bodies across India.",
    social: {
      linkedin: "https://linkedin.com",
      email: "anjali@nainainfra.com",
    },
  },
  {
    id: "team-003",
    name: "Suresh Prasad",
    role: "Head of Construction",
    image: "/images/hero.png",
    bio: "Suresh leads all on-site operations with military precision. A civil engineering veteran with 20+ years of hands-on experience, he ensures every project meets the highest structural and safety standards while maintaining strict adherence to timelines.",
    social: {
      linkedin: "https://linkedin.com",
      email: "suresh@nainainfra.com",
    },
  },
  {
    id: "team-004",
    name: "Meera Jha",
    role: "Interior Design Director",
    image: "/images/hero.png",
    bio: "Meera transforms spaces into experiences. With a degree from NIFT and extensive experience in luxury residential and commercial interiors, she curates design solutions that reflect each client's unique personality while maintaining timeless elegance.",
    social: {
      linkedin: "https://linkedin.com",
      email: "meera@nainainfra.com",
    },
  },
  {
    id: "team-005",
    name: "Arun Verma",
    role: "Business Development Manager",
    image: "/images/hero.png",
    bio: "Arun drives Naina Infra's growth strategy with a keen eye for market opportunities. His deep understanding of Patna's real estate dynamics and investor relations expertise has been instrumental in expanding the company's project portfolio.",
    social: {
      linkedin: "https://linkedin.com",
      email: "arun@nainainfra.com",
    },
  },
];

/* ── Awards & Recognition ── */
export const awards: Award[] = [
  {
    id: "award-001",
    title: "Best Construction Company in Bihar",
    year: "2023",
    description:
      "Recognized by the Bihar Chamber of Commerce for outstanding construction quality and innovative project delivery across commercial and residential segments.",
    icon: "Trophy",
  },
  {
    id: "award-002",
    title: "Excellence in Green Building",
    year: "2022",
    description:
      "Awarded for implementing sustainable construction practices, including rainwater harvesting, solar integration, and eco-friendly material sourcing in residential projects.",
    icon: "Leaf",
  },
  {
    id: "award-003",
    title: "Most Trusted Real Estate Developer",
    year: "2024",
    description:
      "Honored by the Patna Real Estate Association for maintaining the highest standards of transparency, timely delivery, and client satisfaction across all projects.",
    icon: "Shield",
  },
  {
    id: "award-004",
    title: "Infrastructure Innovation Award",
    year: "2023",
    description:
      "Recognized for pioneering the use of modern construction technologies including BIM modeling and pre-engineered building systems in Bihar's construction sector.",
    icon: "Zap",
  },
];

/* ── Frequently Asked Questions ── */
export const faqs: FAQ[] = [
  {
    id: "faq-001",
    question: "What types of projects does Naina Infra undertake?",
    answer:
      "We handle a wide range of projects including commercial complexes, residential apartments, independent villas, industrial facilities, warehouses, and interior design. Our expertise covers everything from land acquisition to project handover.",
  },
  {
    id: "faq-002",
    question: "Which areas in Patna do you operate in?",
    answer:
      "We operate across Patna and surrounding areas including Danapur, Khagaul, Bailey Road, Boring Road, Fraser Road, Bihta, Sampatchak, and Didarganj. We also take projects across Bihar on a case-by-case basis.",
  },
  {
    id: "faq-003",
    question: "How can I invest in your upcoming projects?",
    answer:
      "You can invest by contacting our business development team at 8102771518 or emailing info@nainainfra.com. We offer various investment options including pre-launch bookings, land investments, and commercial space investments with attractive ROI projections.",
  },
  {
    id: "faq-004",
    question: "Do you provide home loan assistance?",
    answer:
      "Yes, we have tie-ups with leading banks including SBI, HDFC, ICICI, and PNB for hassle-free home loan processing. Our team assists you with documentation, application, and approval for the best interest rates available.",
  },
  {
    id: "faq-005",
    question: "What is the typical timeline for a residential project?",
    answer:
      "A typical residential apartment project takes 18-24 months from foundation to handover. Independent villas may take 12-18 months. We provide detailed project timelines at the time of booking with milestone-based progress updates.",
  },
  {
    id: "faq-006",
    question: "Are your projects RERA registered?",
    answer:
      "Yes, all our eligible projects are registered under RERA (Real Estate Regulatory Authority) Bihar. We maintain complete transparency in project details, timelines, and financial matters as mandated by RERA guidelines.",
  },
  {
    id: "faq-007",
    question: "What quality standards do you follow?",
    answer:
      "We follow IS (Indian Standards) codes for all construction work, use ISI-marked materials, and conduct regular quality audits through independent third-party inspectors. Our structures are designed to meet seismic zone requirements and all relevant building codes.",
  },
  {
    id: "faq-008",
    question: "Can I customize the interior of my flat before possession?",
    answer:
      "Absolutely! We offer customization options including modular kitchen designs, flooring choices, bathroom fittings, paint colors, and electrical layout modifications. Our interior design team works closely with you to personalize your space within the project timeline.",
  },
];
