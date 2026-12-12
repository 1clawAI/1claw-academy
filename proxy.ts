import { NextResponse, type NextRequest } from "next/server";

/**
 * A script policy for every page.
 *
 * The academy is served at 1claw.co/academy, the same origin as the signed-in
 * 1Claw app, so a script that ran here could act as a signed-in reader. Each
 * response names the scripts it may run with a one-time nonce: Next.js reads
 * the nonce from the request's policy header and puts it on its own scripts,
 * and the layout puts it on the theme script. Nothing else runs.
 *
 * A nonce needs a fresh render per request, so the layout reads the header
 * and pages are rendered on demand rather than at build time.
 */
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const dev = process.env.NODE_ENV === "development";
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    `connect-src 'self'${dev ? " ws:" : ""}`,
    "frame-src https://www.youtube-nocookie.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "object-src 'none'",
    "form-action 'self'",
  ].join("; ");

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: [
    // The site root on its own: with a basePath the pattern below does not
    // match it, and the front page would go out with no policy.
    "/",
    {
      source: "/((?!_next/static|_next/image|favicon.ico|icon.svg).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
