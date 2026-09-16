export interface WritingPost {
  title: string;
  date: string;
  url: string;
}

const MEDIUM_BASE = "https://santoshpandeynepal.medium.com";

export const writingIntro =
  "Santosh keeps a monthly journal on Medium, reflections on leadership, entrepreneurship, travel, and the work of building civic institutions in Nepal.";

// [TODO: Replace MEDIUM_BASE URLs below with individual post URLs from Medium]
export const posts: WritingPost[] = [
  {
    title: "July: Beginning of Leadership and Advocacy",
    date: "November 2023",
    url: MEDIUM_BASE,
  },
  {
    title: "June Journeys: From Empowerment to Appointments",
    date: "October 2023",
    url: MEDIUM_BASE,
  },
  {
    title: "May Memoirs: Exploring, Connecting, and Creating Waves of Change",
    date: "August 2023",
    url: MEDIUM_BASE,
  },
  {
    title: "April Ambitions and Accomplishments",
    date: "June 2023",
    url: MEDIUM_BASE,
  },
  {
    title: "My March Musings",
    date: "April 2023",
    url: MEDIUM_BASE,
  },
  {
    title: "Leadership, Learning, and Fun: A Recap of February 2023",
    date: "March 2023",
    url: MEDIUM_BASE,
  },
  {
    title: "Social January: Retreats, Expansions and Inspirations",
    date: "February 2023",
    url: MEDIUM_BASE,
  },
  {
    title: "And with that, the 2022 season comes to an end; a year-in-review",
    date: "January 2023",
    url: MEDIUM_BASE,
  },
];
