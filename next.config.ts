import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Avoid Vercel Image Optimization transformations on the Hobby quota.
  // Images are served as authored; optimize assets before committing them.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
