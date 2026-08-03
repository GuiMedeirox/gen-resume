import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root so Next doesn't get confused by parent lockfiles.
  outputFileTracingRoot: path.resolve(__dirname),
  // @react-pdf/renderer ships Node-only modules (fs, etc.). Webpack needs to
  // leave them as requires instead of trying to bundle them for the browser.
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.fallback = {
      ...(config.resolve.fallback || {}),
      fs: false,
      path: false,
      stream: false,
      crypto: false,
      zlib: false,
    };
    return config;
  },
};

export default nextConfig;
