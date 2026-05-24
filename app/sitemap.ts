import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blogPosts";
import { toolPages } from "@/lib/toolPages";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alttextseotools.com";

const staticRoutes = [
  "",
  "/pricing",
  "/blog",
  "/wcag-color-contrast-checker",
  "/ai-crawler-checker",
  "/schema-markup-generator"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const toolRoutes = Object.keys(toolPages).map((slug) => `/${slug}`);
  const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);
  const routes = [...staticRoutes, ...toolRoutes, ...blogRoutes];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.78
  }));
}
