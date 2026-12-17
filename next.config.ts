import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // O login e as páginas protegidas usam a sessão do Hub, em outro domínio.
  async redirects() {
    const hub = "https://gasplab-hub.vercel.app";
    return [
      { source: "/login", destination: `${hub}/login`, permanent: false },
      { source: "/operacao/:path*", destination: `${hub}/operacao/:path*`, permanent: false },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
