import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ShipYard",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
