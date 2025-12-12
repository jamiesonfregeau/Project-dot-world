import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://project.world/", lastModified: new Date() },
    { url: "https://project.world/about", lastModified: new Date() },
    { url: "https://project.world/roadmap", lastModified: new Date() }
  ];
}


