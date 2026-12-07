import type { NextConfig } from "next";

// GitHub Pages serves this repo from /photography-website
export const basePath = "/photography-website";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
