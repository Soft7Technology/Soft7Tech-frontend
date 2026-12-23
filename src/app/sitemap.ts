import type { MetadataRoute } from "next";
import { ALL_SERVICES } from "@/data/capabilities";
import { PROJECTS } from "@/data/projects";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://soft7.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    ...ALL_SERVICES.map((s) => `/services/${s.slug}`),
    "/work",
    ...PROJECTS.map((p) => `/work/${p.slug}`),
    "/products",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
