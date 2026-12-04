/**
 * Where the academy lives. It is served at 1claw.co/academy (a rewrite from
 * the 1claw.co project to this one, with basePath "/academy"), so every
 * absolute URL it emits (canonicals, sitemap, llms.txt, share text) uses this.
 * academy.1claw.co permanently redirects here, path for path (vercel.json).
 */
export const SITE_ORIGIN = "https://1claw.co";
export const BASE_PATH = "/academy";
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`;
