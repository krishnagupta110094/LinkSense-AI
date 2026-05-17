import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pbs.twimg.com", // Twitter Images ke liye
      },
      {
        protocol: "https",
        hostname: "media.licdn.com", 
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // Placeholder Mockup images ke liye
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com", // Placeholder Mockup images ke liye
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com", // YouTube Images ke liye
      }
      // Bhai baki platforms (jaise i.ytimg.com YouTube ke liye) bhi yahan add kar lena jab unka data aaye
    ],
  },
};

export default nextConfig;
