export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  placeholder?: boolean;
}

// [TODO: Replace placeholder entries with real photos as client supplies them]
export const galleryImages: GalleryImage[] = [
  {
    src: "/images/portrait.jpg",
    alt: "Santosh Pandey speaking on stage",
    caption: "Speaking at a startup and entrepreneurship event",
  },
  {
    src: "/images/about-event.jpg",
    alt: "Santosh Pandey receiving an award at a JCI event",
    caption: "Receiving an award at a JCI Nepal event",
  },
  {
    src: "",
    alt: "Santosh at Summer Davos 2023",
    caption: "Representing Nepal at WEF Summer Davos, 2023",
    placeholder: true,
  },
  {
    src: "",
    alt: "Yango Nepal launch event",
    caption: "Yango Ride Nepal launch event, May 2025",
    placeholder: true,
  },
  {
    src: "",
    alt: "Santosh with Lumbini Lions team",
    caption: "Yango x Lumbini Lions, Nepal Premier League",
    placeholder: true,
  },
  {
    src: "",
    alt: "Leaders Lounge session with Dr. Baburam Bhattarai",
    caption: "Leaders Lounge series, Nepal Center for Political Leadership",
    placeholder: true,
  },
  {
    src: "",
    alt: "Santosh teaching at Tribhuvan University",
    caption: "Visiting lecture at Tribhuvan University",
    placeholder: true,
  },
  {
    src: "",
    alt: "Offering Happiness team",
    caption: "Offering Happiness, Nepal's largest experiential-gifting platform",
    placeholder: true,
  },
];
