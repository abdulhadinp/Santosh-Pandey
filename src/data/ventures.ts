export interface Venture {
  name: string;
  role: string;
  current?: boolean;
  description: string;
  highlights?: string[];
  link?: string;
  linkPlaceholder?: string;
}

export const ventures: Venture[] = [
  {
    name: "Yango Ride Nepal",
    role: "Country Manager",
    current: true,
    description:
      "Yango is a global ride-hailing and delivery platform. Santosh leads its Nepal market end-to-end — partner-driver growth, safety programs with Nepal Traffic Police, financial-literacy programs for female drivers, regional expansion into cities like Chitwan, and brand partnerships including title sponsorship of the Lumbini Lions in the Nepal Premier League.",
    linkPlaceholder: "[TODO: link to yango.com/nepal or press page]",
  },
  {
    name: "Offering Happiness",
    role: "Co-Founder",
    description:
      "Nepal's largest experiential-gifting platform — surprise planning, experiential gifting, and corporate gifting — built to connect Nepalis at home and abroad. Winner, GSEA Nepal 2018. Best Startup, Seedstars Kathmandu 2019. Featured in the National Geographic documentary \"Own the Room.\"",
    linkPlaceholder: "[TODO: link to offeringhappiness.com if live]",
  },
  {
    name: "Oho Cake",
    role: "Co-Founder & Director",
    description: "One of Nepal's fastest-growing cake brands.",
    linkPlaceholder: "[TODO: link if live]",
  },
  {
    name: "Nepal Center for Political Leadership",
    role: "Founder",
    description:
      'A platform connecting aspiring young Nepali leaders with experienced political figures through mentorship and the "Leaders Lounge" speaker series. Goal: 1,000 young people running for elected office by 2027.',
    linkPlaceholder: "[TODO: link if live]",
  },
];
