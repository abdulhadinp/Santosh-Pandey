export interface Venture {
  name: string;
  role: string;
  period?: string;
  current?: boolean;
  description: string;
  link?: string;
  linkPlaceholder?: string;
}

export const ventures: Venture[] = [
  {
    name: "Yango Nepal",
    role: "Country Manager",
    period: "Feb 2026 - Present",
    current: true,
    description:
      "Global ride-hailing and delivery platform. Santosh leads Nepal operations end-to-end: market expansion, growth strategy, partner-driver network, government/traffic-police relations, brand partnerships (title sponsor of Lumbini Lions, Nepal Premier League), and community programs (driver safety, financial literacy for female drivers, regional expansion into Chitwan). Previously served as City Manager from May 2025.",
    link: "https://yango.com/en_np/",
  },
  {
    name: "Oho Cake",
    role: "CEO & Co-Founder",
    period: "Jan 2021 - Present",
    current: true,
    description:
      "One of Nepal's fastest-growing online cake and bakery brands, specializing in delivering a diverse range of cakes for all occasions.",
    link: "https://ohocake.com",
  },
  {
    name: "Nepal Center for Political Leadership",
    role: "Co-Founder",
    period: "Aug 2024 - Present",
    current: true,
    description:
      "Dedicated to empowering young and aspiring political leaders with the knowledge, skills, and ethical foundations needed to drive positive change in Nepal. Runs the \"Leaders Lounge\" speaker series. Goal: 1,000 young people running for elected office by 2027.",
    link: "https://www.facebook.com/libertycollegenepal/posts/-we-are-thrilled-to-announce-that-mr-santosh-pandey-head-yango-nepal-co-founder-/1266743135496803/",
  },
  {
    name: "Offering Happiness",
    role: "Co-Founder",
    period: "Jan 2017 - Apr 2023",
    description:
      "Nepal's largest experiential-gifting platform: surprise planning, experiential gifting, and corporate gifting, built to connect Nepalis at home and abroad. Winner, GSEA Nepal 2018. Best Startup, Seedstars Kathmandu 2019. Featured in the National Geographic documentary \"Own the Room.\"",
    link: "https://offeringhappiness.com",
  },
];
