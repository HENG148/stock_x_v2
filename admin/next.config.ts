import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  basePath: "/admin",
  async redirects() {
    return [{
      source: "/",
      destination: "/admin",
      basePath: false, // match "/" itself, not "/admin/"
      permanent: false
    }]
  },
  // async rewrites() {
  //   const admin = "https://YOUR-ADMIN-DOMAIN.vercel.app"; 
  //   return [
  //     { source: "/admin", destination: `${admin}/admin` },
  //     { source: "/admin/:path*", destination: `${admin}/admin/:path*` },
  //   ];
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
