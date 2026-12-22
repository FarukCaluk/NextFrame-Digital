import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./src/lib/image-widths.mjs";

const nextConfig: NextConfig = {
  // No Vercel image optimization: the copies are made at build time (scripts/images.mjs).
  // An empty localPatterns also makes the old /_next/image address refuse every picture.
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", deviceSizes, imageSizes, localPatterns: [] },
  async headers() {
    return [{ source: "/_img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }] }];
  },
};

export default nextConfig;
