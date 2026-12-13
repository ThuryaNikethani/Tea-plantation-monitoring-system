import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the project root: a stray package-lock.json higher up (e.g. D:\Download Folder)
  // otherwise makes Next.js treat that whole folder as the workspace.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
