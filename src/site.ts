export function siteUrl() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return new URL(process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"));
}
