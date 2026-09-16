export interface RecognitionItem {
  title: string;
  year: string;
  detail?: string;
}

export const recognition: RecognitionItem[] = [
  {
    title: "Forbes 30 Under 30 Asia",
    year: "2022",
    detail: "Retail & eCommerce",
  },
  {
    title: "Global Student Entrepreneur Award",
    year: "2018",
    detail: "Nepal Winner",
  },
  {
    title: "Best Startup, Seedstars Kathmandu",
    year: "2019",
  },
  {
    title: "National Geographic \"Own the Room\"",
    year: "2021",
    detail: "Documentary Feature",
  },
  {
    title: "Global Shaper, World Economic Forum",
    year: "2022–23",
    detail: "Kathmandu Hub, Former Curator",
  },
  {
    title: "Nepal Representative, Summer Davos",
    year: "2023",
  },
];

export const pressOutlets = [
  "Forbes",
  "World Economic Forum",
  "National Geographic",
  "The Himalayan Times",
  "Technology Khabar",
];
