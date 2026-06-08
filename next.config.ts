import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Puppeteer & sharp are server-only — exclude from client bundle
  serverExternalPackages: ["sharp", "archiver", "@react-pdf/renderer"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
