import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },

  // Security: Hide the "X-Powered-By: Next.js" header
  poweredByHeader: false,

  // Performance: Enable Gzip compression
  compress: true,

  // Security: Disable source maps in production
  productionBrowserSourceMaps: false,

  // Friendly URL redirects to canonical school sections
  async redirects() {
    return [
      {
        source: "/admission-procedure",
        destination: "/admissions#process",
        permanent: true,
      },
      {
        source: "/fee-structure",
        destination: "/admissions#fee-offer",
        permanent: true,
      },
      {
        source: "/fees",
        destination: "/admissions#fee-offer",
        permanent: true,
      },
      {
        source: "/support",
        destination: "/contact#support",
        permanent: true,
      },
      {
        source: "/educators",
        destination: "/about#faculty",
        permanent: true,
      },
      {
        source: "/faculty",
        destination: "/about#faculty",
        permanent: true,
      },
      {
        source: "/curriculum",
        destination: "/academics#curriculum",
        permanent: true,
      },
    ];
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // DNS prefetch for performance
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          // HTTPS enforcement (HSTS)
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // Prevent clickjacking
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          // Prevent MIME type sniffing
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          // XSS Protection (legacy browsers)
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          // Referrer policy
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          // Permissions policy - disable dangerous features
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=(), payment=(), usb=(), bluetooth=(), serial=(), hid=()",
          },
          // Content Security Policy
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: blob: https://res.cloudinary.com https://*.googleapis.com https://*.gstatic.com https:",
              "font-src 'self' https://fonts.gstatic.com",
              "media-src 'self' data: blob: https://res.cloudinary.com",
              "connect-src 'self' https://res.cloudinary.com https://maps.googleapis.com",
              "frame-src 'self' https://www.google.com https://google.com",
              "frame-ancestors 'none'",
              "form-action 'self'",
              "base-uri 'self'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
          // Prevent embedding in iframes from other origins
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin",
          },
          // Allow loading of cross-origin resources (needed for Cloudinary)
          {
            key: "Cross-Origin-Resource-Policy",
            value: "cross-origin",
          },
        ],
      },
      // Additional security for API routes
      {
        source: "/api/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, max-age=0",
          },
          {
            key: "Pragma",
            value: "no-cache",
          },
        ],
      },
      // Prevent caching of admin pages
      {
        source: "/admin/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, max-age=0",
          },
          {
            key: "Pragma",
            value: "no-cache",
          },
        ],
      },
      // Security for login page
      {
        source: "/login",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, max-age=0",
          },
        ],
      },
    ];
  },

  // Image optimization configuration
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90, 95, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
    dangerouslyAllowSVG: false,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
