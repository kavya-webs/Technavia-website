/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "framerusercontent.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.technaviatechnology.com",
          },
        ],
        destination: "https://technaviatechnology.com/:path*",
        statusCode: 301,
      },
      {
        source: "/services/llm-visibility",
        destination: "/services/seo",
        statusCode: 301,
      },
      {
        source: "/services/web-development-seo",
        destination: "/services/web-development",
        statusCode: 301,
      },
      {
        source: "/workflows/web-dev-seo",
        destination: "/services/web-development",
        statusCode: 301,
      },
      {
        source: "/workflows/llm-visibility",
        destination: "/services/seo",
        statusCode: 301,
      },
      {
        source: "/workflows/ai-automations",
        destination: "/services/ai-automations",
        permanent: true,
      },
      {
        source: "/workflows",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/workflows/:slug*",
        destination: "/services/:slug*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/.well-known/llms.txt",
        destination: "/llms.txt",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Link",
            value: '<https://technaviatechnology.com/llms.txt>; rel="describedby"',
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/:icon(favicon\\.ico|icon\\.svg|icon-48x48\\.png|icon-96x96\\.png|icon-192x192\\.png|apple-touch-icon\\.png)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
