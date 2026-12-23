import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/systems/baremetal-k8s", "/systems/ha-cluster-spike"].map(
    (path) => ({ url: `${SITE_URL}${path}` })
  );
}
