import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["nodemailer"],
  // Lets verification builds run in a separate folder while the dev server keeps using .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
