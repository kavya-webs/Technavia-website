import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/private/", "/lp/", "/blogs/drafts/"],
    },
    sitemap: "https://technaviatechnology.com/sitemap.xml",
  };
}
