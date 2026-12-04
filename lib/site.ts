/**
 * Where the academy lives. It is served at 1claw.co/academy (a rewrite from
 * the 1claw.co project to this one, with basePath "/academy"), so every
 * absolute URL it emits (canonicals, sitemap, llms.txt, share text) uses this.
 * academy.1claw.co permanently redirects here, path for path (vercel.json).
 */
export const SITE_ORIGIN = "https://1claw.co";
export const BASE_PATH = "/academy";
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;

/**
 * A meta description search engines show whole: 110 to 160 characters (what
 * Ahrefs flags outside of). Too short: add the context. Too long: cut at a
 * word boundary.
 */
export function metaDescription(main: string, context: string): string {
  let d = main.replace(/\s+/g, " ").trim();
  if (d.length < 110) d = `${d.replace(/[.\s]*$/, ".")} ${context}`.trim();
  if (d.length > 160) {
    const cut = d.slice(0, 157);
    d = `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}...`;
  }
  return d;
}

export const COURSE_CONTEXT = "From 1Claw Academy, a free hands-on course on securing AI agents and their secrets.";
