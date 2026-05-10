/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "connect-src 'self' https://rinkun1.app.n8n.cloud",
              "img-src 'self' data: blob:",
            ].join("; "),
          },
        ],
      },
    ];
  },

  // n8n webhook rewrites for clean URLs in production
  async rewrites() {
    return [
      {
        source: "/api/webhook/:path*",
        destination: "https://rinkun1.app.n8n.cloud/webhook/:path*",
      },
    ];
  },
};

module.exports = nextConfig;
