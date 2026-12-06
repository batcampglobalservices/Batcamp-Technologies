import type { MetadataRoute } from "next";
import { site, nav } from "@/lib/site";
import { products } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...nav.map((n) => ({ url: `${site.url}${n.href === "/" ? "" : n.href}`, lastModified: now })),
    ...products.map((p) => ({ url: `${site.url}/products/${p.slug}`, lastModified: now })),
  ];
}
