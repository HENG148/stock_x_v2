import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // basePath: "/admin",
  // async redirects() {
  //   return [{
  //     source: "/",
  //     destination: "/admin",
  //     basePath: false, // match "/" itself, not "/admin/"
  //     permanent: false
  //   }]
  // },
  experimental: {
    agentFeedback: true,
    instantInsights: {
      validationLevel: "manual-warning",
    }
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
