import type { NextConfig } from "next";

/**
 * GitHub Pages serves a project site under /<repo>/, so when building in CI
 * (GITHUB_PAGES=true) we static-export and prefix asset/base paths. Local dev
 * and `npm run build` without that env stay at the root path.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const repo = "zivon-interface";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isPages
    ? {
        output: "export",
        basePath: `/${repo}`,
        assetPrefix: `/${repo}/`,
        images: { unoptimized: true },
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
