export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  description?: string;
  placeholder?: boolean;
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery-5.webp",
    alt: "Santosh Pandey at NYEF Kathmandu Chapter Rise Up event",
    caption: "NYEF Kathmandu Chapter, Rise Up",
    description: "Executive Committee member at the Nepalese Young Entrepreneurs Forum, Kathmandu Chapter.",
  },
  {
    src: "/images/gallery-1.webp",
    alt: "Santosh Pandey with the Yango Nepal team and delivery fleet",
    caption: "With the Yango Nepal team",
    description: "Team selfie with the Yango delivery fleet during operations expansion across Kathmandu.",
  },
  {
    src: "/images/gallery-2.webp",
    alt: "Santosh Pandey speaking on a panel at The Doers event",
    caption: "Panel speaker, The Doers",
    description: "Sharing perspectives on entrepreneurship and leadership at The Doers panel discussion.",
  },
  {
    src: "/images/gallery-3.webp",
    alt: "Santosh Pandey at FNCCI Startup and Innovation Committee",
    caption: "FNCCI Startup & Innovation Committee",
    description: "At the Federation of Nepalese Chambers of Commerce and Industry for the Startup and Innovation Committee handover ceremony.",
  },
  {
    src: "/images/gallery-4.webp",
    alt: "Santosh Pandey speaking at Little Angels College Freshers Welcome Program 2026",
    caption: "Keynote, Little Angels' College GCE A Level",
    description: "Delivering the keynote address at the Freshers' Welcome Program 2026 at Hotel Himalaya.",
  },
  {
    src: "/images/gallery-6.webp",
    alt: "Santosh Pandey speaking at Adhyayan Talks",
    caption: "Speaker, Adhyayan Talks",
    description: "Speaking with students at the Adhyayan Talks series on entrepreneurship and civic leadership.",
  },
  {
    src: "/images/gallery-7.webp",
    alt: "Santosh Pandey speaking at JCI Area Conference",
    caption: "JCI Area Conference",
    description: "Addressing attendees at the JCI Area Conference on youth leadership and community impact.",
  },
  {
    src: "/images/portrait.webp",
    alt: "Santosh Pandey portrait",
    caption: "Santosh Pandey",
    description: "Entrepreneur, business leader, and civic advocate based in Kathmandu, Nepal.",
  },
  {
    src: "/images/about-event.webp",
    alt: "Santosh Pandey receiving an award at a JCI event",
    caption: "Receiving an award at JCI Nepal",
    description: "Recognized by JCI Nepal for contributions to youth entrepreneurship and community leadership.",
  },
];
