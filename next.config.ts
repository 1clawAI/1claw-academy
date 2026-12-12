import type { NextConfig } from "next";

import { BASE_PATH } from "./lib/site";

const nextConfig: NextConfig = {
  // Served at 1claw.co/academy through a rewrite from the 1claw.co project.
  basePath: BASE_PATH,
  // These pages bypass the 1claw.co app's middleware (its nonce CSP would block
  // this app's scripts), so the academy sends its own baseline headers. The
  // Content-Security-Policy, with a per-request nonce, is set in proxy.ts.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
