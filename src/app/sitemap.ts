import type { MetadataRoute } from "next";

const routes = ["", "/about", "/rentals", "/residents", "/contact", "/apply", "/privacy-policy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://www.perrinspeakproperties.com${route || "/"}`,
    lastModified: new Date("2026-11-30"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
