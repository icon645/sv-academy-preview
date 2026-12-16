/**
 * Central, editable site configuration.
 * Anything not verified by the academy is explicitly marked.
 * Update these values (or set the matching NEXT_PUBLIC_* env vars)
 * once the academy confirms them — no other file needs to change.
 */
export const site = {
  name: "S.V. Academy",
  legalName: "S.V. Academy",
  tagline: "LEARN. ANALYSE. UNDERSTAND. GROW.",
  founder: "CA Dheeraj Rawlani",
  founderDesignation: "Founder – S.V. Academy",
  city: "Nagpur",
  region: "Maharashtra",
  country: "India",
  description:
    "S.V. Academy is a financial market education and professional learning institute in Nagpur offering structured education in stock markets, technical analysis, futures & options, risk management and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Supplied for initial setup — verify before publishing.
  address: {
    line1: "Plot No. 577/U1, Block 1, NIT Building",
    line2: "Above Kutz Salon, East High Court Road",
    line3: "Ramdas Peth, Nagpur – 440010",
    verified: false,
  },
  hours: {
    label: "9:00 AM – 9:00 PM",
    verified: false,
  },
  // Intentionally empty until verified. Never invent contact details.
  phone: process.env.NEXT_PUBLIC_ACADEMY_PHONE ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  email: process.env.NEXT_PUBLIC_ACADEMY_EMAIL ?? "",
  socials: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  },
  mapsQuery: encodeURIComponent(
    "S.V. Academy, NIT Building, East High Court Road, Ramdas Peth, Nagpur 440010"
  ),
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Founder", href: "/founder" },
  {
    label: "Courses",
    href: "/courses",
    children: [
      { label: "Course Directory", href: "/courses", description: "All financial market education areas" },
      { label: "Curriculum", href: "/curriculum", description: "Our four-phase learning journey" },
      { label: "Learning Programs", href: "/learning-programs", description: "IT, management, soft skills & vocational" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLearningLinks = [
  { label: "Stock Market", href: "/courses/stock-market-fundamentals" },
  { label: "Technical Analysis", href: "/courses/technical-analysis" },
  { label: "Futures & Options", href: "/courses/futures-and-options" },
  { label: "Forex Education", href: "/courses/forex" },
  { label: "Commodities", href: "/courses/commodities" },
  { label: "Risk Management", href: "/courses/risk-management" },
];

export const disclaimer =
  "Financial markets involve risk. Educational content provided by S.V. Academy is intended for learning and informational purposes only and does not constitute investment advice or a recommendation to buy or sell any financial instrument. Market outcomes are not guaranteed.";

export function whatsappLink(message: string) {
  const number = site.whatsapp.replace(/[^\d]/g, "");
  if (!number) return "";
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function mapsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${site.mapsQuery}`;
}

export function mapsEmbed() {
  return `https://www.google.com/maps?q=${site.mapsQuery}&output=embed`;
}

export const verificationNote =
  "Address and business hours were supplied for initial setup and are subject to verification by the academy. Please confirm before visiting.";