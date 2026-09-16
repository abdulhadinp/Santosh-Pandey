import { posts } from "@/data/writing";

// [TODO: Replace with actual domain once deployed]
const BASE_URL = "https://santoshpandey.com.np";

export function GET() {
  const items = posts
    .map(
      (post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(post.url)}</link>
      <pubDate>${new Date(post.date + " 1").toUTCString()}</pubDate>
      <description>${escapeXml(post.title)} by Santosh Pandey</description>
    </item>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Santosh Pandey - Writing</title>
    <link>${BASE_URL}/writing</link>
    <description>Monthly reflections on leadership, entrepreneurship, travel, and building civic institutions in Nepal.</description>
    <language>en</language>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
