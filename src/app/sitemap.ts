import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/systems/self-managed-k8s",
    "/systems/ha-cluster-evaluation",
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
