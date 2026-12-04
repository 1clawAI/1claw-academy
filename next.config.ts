import type { NextConfig } from "next";

import { BASE_PATH } from "./lib/site";

const nextConfig: NextConfig = {
  // Served at 1claw.co/academy through a rewrite from the 1claw.co project.
  basePath: BASE_PATH,
  // These pages bypass the 1claw.co app's middleware (its nonce CSP would block
  // this app's scripts), so the academy sends its own baseline headers.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
