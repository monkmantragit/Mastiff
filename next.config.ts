import type { NextConfig } from "next";
import { DUPLICATE_SERVICE_REDIRECTS, DUPLICATE_STATIC_SERVICE_REDIRECTS } from "./src/lib/service-redirects";
import { LEGACY_REDIRECTS } from "./src/lib/legacy-redirects";

const nextConfig: NextConfig = {
  // Enable production optimizations
  reactStrictMode: true,
  compress: true,
  productionBrowserSourceMaps: false,

  // Optimize large package imports
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },

  // Create a standalone folder with a minimal node_modules for production
  output: 'standalone',

  images: {
    // ✅ Image optimization ENABLED (removed unoptimized: true)
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // 1 year
    dangerouslyAllowSVG: false,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'directus-production-bc75.up.railway.app',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'whitemassif.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.whitemassif.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'directus.whitemassif.com',
        port: '',
        pathname: '/**',
      }
    ]
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },

  // Cache static assets aggressively
  async headers() {
    return [
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // /work duplicated /portfolio.
      {
        source: '/work',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/rolls-royce',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/empower-celebration',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/dtici-awards',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/our-work-8',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/withum-summit-2024',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/brigade-fiesta-2023',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/our-work-10',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/our-work-hitachi',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/micelio-mobility-summit',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/our-work-9',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/seasonal-and-festive-content',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/our-work-6-copy',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/our-work-3-copy',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/home-wm',
        destination: '/',
        permanent: true,
      },
      {
        source: '/our-team-corporate-events',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/event-planners-for-companies',
        destination: '/',
        permanent: true,
      },
      {
        source: '/corporate-event-theme-and-ideas',
        destination: '/',
        permanent: true,
      },
      // Old URLs that returned 404. Case-only renames live in src/middleware.ts.
      ...Object.entries(LEGACY_REDIRECTS).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // Duplicate CMS service pages -> the Bangalore page that targets the same queries.
      ...Object.entries(DUPLICATE_SERVICE_REDIRECTS).map(([slug, destination]) => ({
        source: `/services/${slug}`,
        destination,
        permanent: true,
      })),
      // Duplicate hand-built service pages -> the Bangalore page that wins that intent.
      ...Object.entries(DUPLICATE_STATIC_SERVICE_REDIRECTS).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
