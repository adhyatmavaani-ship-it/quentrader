import type { MetadataRoute } from "next";
const routes = ["", "/markets", "/ai-signals", "/news"];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map(route => ({ url: `https://quentrader.com${route}`, lastModified: new Date(), changeFrequency: "weekly", priority: route === "" ? 1 : .7 })); }
