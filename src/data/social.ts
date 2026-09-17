export interface SocialLink {
  label: string;
  url: string;
  placeholder?: boolean;
}

export const EMAIL = "syodeen@gmail.com";

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/santoshpandeynepal/",
  },
  {
    label: "Medium",
    url: "https://santoshpandeynepal.medium.com/",
  },
  {
    label: "X (Twitter)",
    url: "https://x.com/santoshpandey__",
  },
  // [TODO: Uncomment and add URLs when client provides them]
  // { label: "Instagram", url: "[TODO]", placeholder: true },
  // { label: "Facebook", url: "[TODO]", placeholder: true },
  // { label: "YouTube", url: "[TODO]", placeholder: true },
];
