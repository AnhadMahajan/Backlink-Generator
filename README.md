# Backlink Generator

Backlink Generator is a Next.js App Router SaaS scaffold for SEO agencies. It is designed around white-hat backlink prospecting, outreach execution, client workspaces, and a visually distinctive editorial-tech landing page.

## Stack

- Next.js 16 App Router
- TypeScript + Tailwind CSS v4
- Motion + React Three Fiber for premium motion and 3D
- Supabase Auth/Postgres architecture hooks
- Drizzle schema and SQL migration scaffold
- Stripe, Nylas, Hunter, DataForSEO provider adapters
- Automated smoke tests with optional Vitest scaffolding

## Local Development

1. Copy `.env.example` to `.env.local`.
2. Add the keys you want to wire up now. The app runs in demo mode if provider keys are missing.
3. Install dependencies with `npm install`.
4. Start the app with `npm run dev`.

## Live Mode

- Set `NEXT_PUBLIC_ENABLE_DEMO_MODE=false` to switch the product into live mode.
- Supabase auth/session refresh is handled through `proxy.ts`.
- The first authenticated user can create a workspace through `/app/onboarding`.
- Stripe checkout buttons on `/app/billing` require the three `STRIPE_*_PRICE_ID` env vars.
- Nylas inbox connection uses `/api/nylas/callback`.

## Scripts

- `npm run dev` starts the local app
- `npm run build` builds for production
- `npm run lint` runs ESLint
- `npm run typecheck` runs TypeScript checks
- `npm run test` runs the smoke test suite
- `npm run deploy:check` validates the current environment for demo or live deployment
- `npm run db:generate` generates Drizzle SQL
- `npm run db:push` pushes schema changes

## Deployment

The scaffold is optimized for Vercel deployment with Supabase and Stripe. Before going live:

- Set all `NEXT_PUBLIC_*` and provider secrets in Vercel project settings
- Create the Supabase schema from `supabase/migrations/0001_initial.sql`
- Point Stripe and Nylas webhooks at the exposed route handlers
- Verify `NEXT_PUBLIC_APP_URL` matches the production domain
- Turn off demo mode with `NEXT_PUBLIC_ENABLE_DEMO_MODE=false`
- Follow the full runbook in [docs/vercel-deployment.md](C:\Users\amanm\OneDrive\Desktop\setup\docs\vercel-deployment.md)

## Notes

- The current implementation includes a real product shell, seeded workspace data, provider contracts, webhook placeholders, and deploy-ready structure.
- External providers gracefully fall back to demo-mode responses until credentials are configured.
