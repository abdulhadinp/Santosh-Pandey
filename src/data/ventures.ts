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
    linkPlaceholder: "[TODO: link to yango.com/nepal or press page]",
  },
  {
    name: "Oho Cake",
    role: "CEO & Co-Founder",
    period: "Jan 2021 - Present",
    current: true,
    description:
      "One of Nepal's fastest-growing online cake and bakery brands, specializing in delivering a diverse range of cakes for all occasions.",
    linkPlaceholder: "[TODO: link if live]",
  },
  {
    name: "Nepal Center for Political Leadership",
    role: "Co-Founder",
    period: "Aug 2024 - Present",
    current: true,
    description:
      "Dedicated to empowering young and aspiring political leaders with the knowledge, skills, and ethical foundations needed to drive positive change in Nepal. Runs the \"Leaders Lounge\" speaker series. Goal: 1,000 young people running for elected office by 2027.",
    linkPlaceholder: "[TODO: link if live]",
  },
  {
    name: "Offering Happiness",
    role: "Co-Founder",
    period: "Jan 2017 - Apr 2023",
    description:
      "Nepal's largest experiential-gifting platform: surprise planning, experiential gifting, and corporate gifting, built to connect Nepalis at home and abroad. Winner, GSEA Nepal 2018. Best Startup, Seedstars Kathmandu 2019. Featured in the National Geographic documentary \"Own the Room.\"",
    linkPlaceholder: "[TODO: link to offeringhappiness.com if live]",
  },
];
