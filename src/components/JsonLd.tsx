export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Santosh Pandey",
    jobTitle: "Country Manager at Yango Nepal",
    email: "syodeen@gmail.com",
    url: "https://santoshpandey.com.np",
    sameAs: [
      "https://www.linkedin.com/in/santoshpandeynepal/",
      "https://santoshpandeynepal.medium.com/",
      "https://x.com/santoshpandey__",
      "https://www.weforum.org/people/santosh-pandey/",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
    alumniOf: [
      { "@type": "Organization", name: "Tribhuvan University" },
      { "@type": "Organization", name: "Kathmandu University" },
    ],
    award: [
      "Forbes 30 Under 30 Asia 2022",
      "Global Student Entrepreneur Award Nepal 2018",
      "Best Startup Seedstars Kathmandu 2019",
    ],
    knowsAbout: [
      "Entrepreneurship",
      "E-commerce",
      "Ride-hailing",
      "Political Leadership",
      "Digital Marketing",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Yango Nepal",
    },
    description:
      "Award-winning entrepreneur and business leader. Country Manager at Yango Nepal, co-founder of Offering Happiness, Oho Cake, and Nepal Center for Political Leadership. Forbes 30 Under 30 Asia 2022.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
