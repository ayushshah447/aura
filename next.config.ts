import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "export", // ❌ Comment this out

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "*.unsplash.com", pathname: "/**" },
    ],
  },

  reactStrictMode: true,
};

export default nextConfig;
