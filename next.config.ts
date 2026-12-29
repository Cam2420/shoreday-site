import type { NextConfig } from "next";
import { PAYMENT_LINK_URL, PREVIEW_BOT_UA } from "./lib/checkout";

const CATCH_PLATFORMS = {
  x: "x",
  f: "facebook",
  i: "instagram",
  r: "reddit",
  l: "linkedin",
  t: "tiktok",
  y: "youtube",
  h: "threads",
  p: "pinterest",
};

// Collect violations before enforcing resource restrictions. Keep the
// framing and MIME protections active during the observation period.
const reportPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "script-src 'self' 'unsafe-inline' https://www.redditstatic.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.tacdn.com https://*.reddit.com",
  "connect-src 'self' https://*.reddit.com https://*.mixpanel.com https://in.heycatch.ai",
  "report-uri /api/csp-report",
  "report-to csp",
].join("; ");

const nextConfig: NextConfig = {
  images: {
    qualities: [40, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dynamic-media.tacdn.com",
      },
      {
        protocol: "https",
        hostname: "media.tacdn.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/pricing",
        destination: "/#price",
        permanent: true,
      },
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/android.html",
        destination: "/nassau-cruise-app",
        permanent: true,
      },
      {
        source: "/privacy.html",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/terms.html",
        destination: "/terms",
        permanent: true,
      },
      {
        source: "/nassau-cheat-sheet.html",
        destination: "/nassau-cheat-sheet",
        permanent: true,
      },
      {
        source: "/nassau-survival-card.html",
        destination: "/nassau-survival-card",
        permanent: true,
      },
      // Retire the free planner journey while keeping previously shared links
      // useful. These redirects run before the legacy pages can render.
      // Incoming query parameters are retained for campaign attribution.
      {
        source: "/nassau",
        destination: "/#top",
        permanent: false,
      },
      {
        source: "/nassau/plan",
        destination: "/#top",
        permanent: false,
      },
      {
        source: "/nassau/results/:path*",
        destination: "/#top",
        permanent: false,
      },
      // Social links now enter the paid WhatsApp Concierge journey. Preserve
      // existing campaign tags so historical attribution remains comparable.
      {
        source: "/tiktok",
        destination:
          "/?utm_source=tiktok&utm_medium=social&utm_campaign=nassau_planner_bio#top",
        permanent: false,
      },
      // ShoreDay concierge checkout: people go straight to the payment link;
      // link-preview bots are let through to /checkout so chats show a
      // ShoreDay preview card. See lib/checkout.ts.
      {
        source: "/checkout",
        missing: [{ type: "header", key: "user-agent", value: PREVIEW_BOT_UA }],
        destination: PAYMENT_LINK_URL,
        permanent: false,
      },
      {
        source: "/ig",
        destination:
          "/?utm_source=instagram&utm_medium=social&utm_campaign=nassau_planner_bio#top",
        permanent: false,
      },
      // Reserve only single-character paths. Named channels must win over the fallback.
      ...Object.entries(CATCH_PLATFORMS).map(([letter, platform]) => ({
        source: `/${letter}`,
        destination: `/?utm_source=${platform}&utm_campaign=heycatch&utm_content=${letter}`,
        statusCode: 302 as const,
      })),
      {
        source: "/:l([a-z0-9])",
        destination: "/?utm_campaign=heycatch&utm_content=:l",
        statusCode: 302,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Reporting-Endpoints", value: 'csp="/api/csp-report"' },
          { key: "Content-Security-Policy-Report-Only", value: reportPolicy },
        ],
      },
      {
        // Apple App Site Association must be served as JSON without a file
        // extension. This sets the correct Content-Type for the static file
        // located at public/.well-known/apple-app-site-association.
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
