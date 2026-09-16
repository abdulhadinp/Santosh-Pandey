import type { MetadataRoute } from "next";

// [TODO: Replace with actual domain once deployed]
const BASE_URL = "https://santoshpandey.com.np";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
