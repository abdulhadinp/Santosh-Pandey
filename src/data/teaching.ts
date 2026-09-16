export interface TeachingItem {
  role: string;
  organization: string;
  detail?: string;
  period?: string;
}

export const teaching: TeachingItem[] = [
  {
    role: "Visiting Lecturer",
    organization: "Central Department of Management, Tribhuvan University",
    detail: "Social Media & Digital Marketing for MBA students",
    period: "Dec 2022 - Aug 2023",
  },
  {
    role: "Visiting Lecturer",
    organization: "Kathmandu University",
    detail: "Social Media & Digital Marketing",
  },
  {
    role: "Former Curator",
    organization: "Global Shapers Community, Kathmandu Hub",
    detail: "World Economic Forum initiative",
    period: "2022-2023",
  },
  {
    role: "Speaker / Representative",
    organization: "World Economic Forum Summer Davos",
    period: "2023",
  },
  {
    role: "Co-Founder & Host",
    organization: '"Leaders Lounge" Series',
    detail: "Nepal Center for Political Leadership",
  },
  {
    role: "Executive Committee Member",
    organization: "Nepalese Young Entrepreneurs Forum (NYEF)",
    detail: "Kathmandu",
  },
];
