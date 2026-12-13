import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No `output: "export"` any more: the contact form needs one server route
  // (/api/contact, Resend). Every page is still prerendered as static HTML
  // at build time; only that route runs on the server (docs/DECISIONS.md).
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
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
