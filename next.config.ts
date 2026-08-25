import type { NextConfig } from "next";
import path from "path";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/Chosky-24" : "";

const nextConfig: NextConfig = {
  turbopack: { root: path.resolve(__dirname) },
  images: { unoptimized: true },
  // Static export for GitHub Pages (no API routes there)
  ...(isGithubPages ? { output: "export" as const, basePath, assetPrefix: `${basePath}/`, trailingSlash: true } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
