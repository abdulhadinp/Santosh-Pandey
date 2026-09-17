export function JsonLd() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://santoshpandey.com.np/#person",
    name: "Santosh Pandey",
    givenName: "Santosh",
    familyName: "Pandey",
    jobTitle: "Country Manager",
    email: "syodeen@gmail.com",
    url: "https://santoshpandey.com.np",
    image: "https://santoshpandey.com.np/images/portrait.webp",
    sameAs: [
      "https://www.linkedin.com/in/santoshpandeynepal/",
      "https://santoshpandeynepal.medium.com/",
      "https://x.com/santoshpandey__",
      "https://www.weforum.org/people/santosh-pandey/",
    ],
    nationality: {
      "@type": "Country",
      name: "Nepal",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati",
      addressCountry: "NP",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Tribhuvan University",
        address: { "@type": "PostalAddress", addressCountry: "NP" },
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Kathmandu University",
        address: { "@type": "PostalAddress", addressCountry: "NP" },
      },
      {
        "@type": "Organization",
        name: "Konrad Adenauer School for Young Politicians",
      },
    ],
    award: [
      "Forbes 30 Under 30 Asia 2022 (Retail & eCommerce)",
      "Global Student Entrepreneur Award Nepal 2018",
      "Best Startup Seedstars Kathmandu 2019",
      "Featured in National Geographic Documentary 'Own the Room' 2021",
      "Global Shaper, World Economic Forum, Kathmandu Hub",
      "Nepal Representative, WEF Summer Davos 2023",
    ],
    knowsAbout: [
      "Entrepreneurship",
      "E-commerce",
      "Ride-hailing",
      "Mobility platforms",
      "Political Leadership",
      "Digital Marketing",
      "Social Media Strategy",
      "Startup ecosystem Nepal",
      "Youth empowerment",
      "Civic leadership",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Yango Nepal",
      url: "https://yango.com/en_np/",
      parentOrganization: {
        "@type": "Organization",
        name: "Yango Group",
      },
    },
    memberOf: [
      {
        "@type": "Organization",
        name: "Nepalese Young Entrepreneurs Forum (NYEF)",
      },
      {
        "@type": "Organization",
        name: "Global Shapers Community, Kathmandu Hub",
        parentOrganization: {
          "@type": "Organization",
          name: "World Economic Forum",
        },
      },
    ],
    founder: [
      { "@type": "Organization", name: "Offering Happiness", url: "https://offeringhappiness.com" },
      { "@type": "Organization", name: "Oho Cake", url: "https://ohocake.com" },
      { "@type": "Organization", name: "Nepal Center for Political Leadership" },
    ],
    description:
      "Santosh Pandey is a Forbes 30 Under 30 Asia 2022 entrepreneur and Country Manager at Yango Nepal. He has co-founded Offering Happiness, Oho Cake, and the Nepal Center for Political Leadership. Based in Kathmandu, he is a visiting lecturer, civic advocate, and business leader building the systems that will define Nepal's next decade.",
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://santoshpandey.com.np/#website",
    url: "https://santoshpandey.com.np",
    name: "Santosh Pandey",
    description:
      "Official website of Santosh Pandey, Forbes 30 Under 30 Asia entrepreneur and Country Manager at Yango Nepal.",
    author: { "@id": "https://santoshpandey.com.np/#person" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
