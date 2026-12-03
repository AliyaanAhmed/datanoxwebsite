import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The route/build status badge is useful in development but obscures the
  // page while clicking between routes during local review.
  devIndicators: false,
  // Keep the Next.js runtime enabled so the lead Route Handler can accept
  // POST requests on Vercel. Pages remain prerendered where they can be.
  trailingSlash: true,
  images: {
    // The site serves its prepared image assets directly rather than routing
    // them through the Next.js image optimizer.
    unoptimized: true,
  },
  typedRoutes: true,
};

export default nextConfig;
