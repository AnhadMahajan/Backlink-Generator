const rawEnv = {
  APP_NAME: process.env.NEXT_PUBLIC_APP_NAME ?? "Backlink Generator",
  APP_URL: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  DEMO_MODE: process.env.NEXT_PUBLIC_ENABLE_DEMO_MODE ?? "true",
  SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  DATABASE_URL: process.env.DATABASE_URL,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  STRIPE_STARTER_PRICE_ID: process.env.STRIPE_STARTER_PRICE_ID,
  STRIPE_GROWTH_PRICE_ID: process.env.STRIPE_GROWTH_PRICE_ID,
  STRIPE_SCALE_PRICE_ID: process.env.STRIPE_SCALE_PRICE_ID,
  DATAFORSEO_LOGIN: process.env.DATAFORSEO_LOGIN,
  DATAFORSEO_PASSWORD: process.env.DATAFORSEO_PASSWORD,
  HUNTER_API_KEY: process.env.HUNTER_API_KEY,
  NYLAS_API_KEY: process.env.NYLAS_API_KEY,
  NYLAS_CLIENT_ID: process.env.NYLAS_CLIENT_ID,
  NYLAS_API_URI: process.env.NYLAS_API_URI ?? "https://api.us.nylas.com",
  NYLAS_WEBHOOK_SECRET: process.env.NYLAS_WEBHOOK_SECRET,
  NYLAS_PROVIDER: process.env.NYLAS_PROVIDER ?? "google",
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
  POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://app.posthog.com",
} as const;

export const env = {
  ...rawEnv,
  isDemoMode: rawEnv.DEMO_MODE !== "false",
  hasSupabase: Boolean(rawEnv.SUPABASE_URL && rawEnv.SUPABASE_PUBLISHABLE_KEY),
  hasSupabaseAdmin: Boolean(
    rawEnv.SUPABASE_URL && rawEnv.SUPABASE_SERVICE_ROLE_KEY,
  ),
  hasStripe: Boolean(rawEnv.STRIPE_SECRET_KEY && rawEnv.STRIPE_PUBLISHABLE_KEY),
  hasNylas: Boolean(rawEnv.NYLAS_API_KEY),
  hasDataForSeo: Boolean(rawEnv.DATAFORSEO_LOGIN && rawEnv.DATAFORSEO_PASSWORD),
  hasHunter: Boolean(rawEnv.HUNTER_API_KEY),
};
