import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      {
        source: "/systems/baremetal-k8s",
        destination: "/systems/self-managed-k8s",
        permanent: true,
      },
      {
        source: "/systems/ha-cluster-spike",
        destination: "/systems/ha-cluster-evaluation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
