const production = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.SITE_URL ??
  (production ? `https://${production}` : "http://localhost:3000");
