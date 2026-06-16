import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/movies-website",
  images: { unoptimized: true },
};

export default nextConfig;
