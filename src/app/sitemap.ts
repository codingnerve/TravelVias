import type { MetadataRoute } from "next";
import { serviceLinks } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/radio-plans",
    "/services",
    ...serviceLinks.map((link) => link.href),
    "/support",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
