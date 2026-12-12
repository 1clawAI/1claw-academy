import { SITE_URL } from "@/lib/site";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono, Bakbak_One } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/lib/progress";
import { Nav } from "@/components/Nav";
import { CommandPalette } from "@/components/CommandPalette";
import { themeScript } from "@/components/ThemeToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bakbak = Bakbak_One({
  variable: "--font-bakbak",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "1Claw Academy: A course on AI security",
  description:
    "A free, hands-on course on securing AI agents: access-control foundations, the agent threat model and prompt injection, then defences built with 1Claw.",
  // Origin plus base path, with the trailing slash so relative URLs resolve
  // under /academy. Canonicals are set absolute per page anyway.
  metadataBase: new URL(`${SITE_URL}/`),
  alternates: { canonical: SITE_URL },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The per-request nonce from proxy.ts. Reading it also makes every page
  // render per request, which a nonce requires.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bakbak.variable} h-full antialiased`}
    >
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ProgressProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
          >
            Skip to content
          </a>
          <Nav />
          <CommandPalette />
          <main id="content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <footer className="border-t border-[var(--border)] px-5 py-8 text-center text-xs text-[var(--muted)]">
            <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              {[
                ["1claw.co", "https://1claw.co"],
                ["Docs", "https://docs.1claw.co"],
                ["For AI", "https://1claw.co/for-ai"],
                ["Brand kit", "https://1claw.co/brand-kit"],
                ["llms.txt", "https://1claw.co/llms.txt"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="transition hover:text-[var(--foreground)]"
                >
                  {label}
                </a>
              ))}
            </nav>
            <p className="mt-4">
              1Claw Academy · An unofficial interactive course · 1Claw is
              HSM-backed secret management for AI agents.
            </p>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
