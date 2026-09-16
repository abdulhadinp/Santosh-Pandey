export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  description?: string;
  placeholder?: boolean;
}

// [TODO: Replace placeholder entries with real photos as client supplies them]
export const galleryImages: GalleryImage[] = [
  {
    src: "/images/portrait.jpg",
    alt: "Santosh Pandey speaking on stage",
    caption: "Speaking at a startup and entrepreneurship event",
    description: "Sharing insights on entrepreneurship and building businesses in Nepal at a regional startup summit.",
  },
  {
    src: "/images/about-event.jpg",
    alt: "Santosh Pandey receiving an award at a JCI event",
    caption: "Receiving an award at a JCI Nepal event",
    description: "Recognized by JCI Nepal for contributions to youth entrepreneurship and community leadership.",
  },
  {
    src: "",
    alt: "Santosh at Summer Davos 2023",
    caption: "Representing Nepal at WEF Summer Davos, 2023",
    description: "As a Global Shaper, represented Nepal at the World Economic Forum's Annual Meeting of the New Champions in Tianjin, China.",
    placeholder: true,
  },
  {
    src: "",
    alt: "Yango Nepal launch event",
    caption: "Yango Ride Nepal launch event, May 2025",
    description: "Leading the launch of Yango's ride-hailing service in Nepal's mobility market.",
    placeholder: true,
  },
  {
    src: "",
    alt: "Santosh with Lumbini Lions team",
    caption: "Yango x Lumbini Lions, Nepal Premier League",
    description: "Yango Nepal's partnership with Lumbini Lions during the Nepal Premier League cricket season.",
    placeholder: true,
  },
  {
    src: "",
    alt: "Leaders Lounge session with Dr. Baburam Bhattarai",
    caption: "Leaders Lounge series, Nepal Center for Political Leadership",
    description: "Hosting a dialogue on governance and leadership with prominent political figures through NCPL.",
    placeholder: true,
  },
  {
    src: "",
    alt: "Santosh teaching at Tribhuvan University",
    caption: "Visiting lecture at Tribhuvan University",
    description: "Guest lecturing on entrepreneurship and innovation at Nepal's oldest university.",
    placeholder: true,
  },
  {
    src: "",
    alt: "Offering Happiness team",
    caption: "Offering Happiness, Nepal's largest experiential-gifting platform",
    description: "The team behind Offering Happiness, one of Nepal's pioneering e-commerce platforms.",
    placeholder: true,
  },
];
