import legacyRedirects from "./src/data/legacy-redirects.json";
import type { NextConfig } from "next";
const isDev = process.env.NODE_ENV === "development";
// Public pages remain prerendered. Next.js hydration and existing inline styles need
// unsafe-inline; this baseline is not a nonce-based strict XSS policy.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self' https://cloudflareinsights.com${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");
const nextConfig: NextConfig = {
  experimental: { agentUpgrade: "security" },
  poweredByHeader: false,
  async redirects() {
    return [
      ...[
        ...legacyRedirects.paths,
        ...[...legacyRedirects.countries, ...legacyRedirects.countryCodes].map(
          (country) => `/${country}/:path*`,
        ),
      ].map((source) => ({ source, destination: "https://www.intorza.com/", permanent: true })),
      {
        source: "/:path*",
        has: [{ type: "host", value: "intorza.com" }],
        destination: "https://www.intorza.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          ...(!isDev ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
        ],
      },
      {
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};
export default nextConfig;
