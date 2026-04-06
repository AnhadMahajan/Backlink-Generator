# Vercel Deployment Guide

## 1. Create the external services

### Supabase

1. Create a Supabase project.
2. Run [0001_initial.sql](C:\Users\amanm\OneDrive\Desktop\setup\supabase\migrations\0001_initial.sql) in the SQL editor.
3. In Auth settings:
   - Set the site URL to your Vercel production domain.
   - Add redirect URLs for:
     - `https://<your-domain>/login`
     - `https://<your-preview-domain>.vercel.app/login`
     - `https://*.vercel.app/login`
4. Copy:
   - project URL
   - publishable/anon key
   - service role key

### Stripe

1. Create three recurring prices for Starter, Growth, and Scale.
2. Copy the `price_...` ids.
3. Add a webhook endpoint:
   - `https://<your-domain>/api/webhooks/stripe`
4. Subscribe to:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`

### Nylas

1. Create a Nylas application.
2. Set the OAuth redirect URI to:
   - `https://<your-domain>/api/nylas/callback`
3. Add the webhook endpoint:
   - `https://<your-domain>/api/webhooks/nylas`
4. Copy:
   - API key
   - client id
   - webhook secret

### Other providers

- DataForSEO: create API credentials.
- Hunter: create an API key.
- Resend: create an API key if you plan to enable transactional email immediately.

## 2. Create the Vercel project

1. Import the repository into Vercel.
2. Use the root directory of the repo.
3. Let Vercel detect the project as Next.js.
4. Set Node.js version to `22.x` to match [package.json](C:\Users\amanm\OneDrive\Desktop\setup\package.json).

## 3. Configure environment variables

### Production

- `NEXT_PUBLIC_ENABLE_DEMO_MODE=false`
- `NEXT_PUBLIC_APP_URL=https://<your-domain>`
- `NEXT_PUBLIC_APP_NAME=Backlink Generator`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_STARTER_PRICE_ID`
- `STRIPE_GROWTH_PRICE_ID`
- `STRIPE_SCALE_PRICE_ID`
- `DATAFORSEO_LOGIN`
- `DATAFORSEO_PASSWORD`
- `HUNTER_API_KEY`
- `NYLAS_API_KEY`
- `NYLAS_CLIENT_ID`
- `NYLAS_WEBHOOK_SECRET`
- `NYLAS_API_URI=https://api.us.nylas.com`
- `NYLAS_PROVIDER=google`
- `RESEND_API_KEY`

### Preview

Recommended default:

- `NEXT_PUBLIC_ENABLE_DEMO_MODE=true`
- `NEXT_PUBLIC_APP_URL=https://<preview-domain>.vercel.app`

Keep Preview in demo mode unless you also want live billing and provider calls in preview deployments.

## 4. Validate before deploy

Run:

```bash
npm run deploy:check
```

This validates the env surface expected by the app for demo or live mode.

## 5. Verify after deployment

1. Open `https://<your-domain>/api/health`
2. Confirm `mode`, `deployment`, and provider readiness are correct.
3. Sign up and create the first workspace.
4. Trigger a Stripe checkout from `/app/billing`.
5. Connect a mailbox from `/app/inboxes`.

## 6. Production notes

- Keep Preview deployments in demo mode unless you explicitly want preview environments to call paid providers.
- Stripe webhook updates rely on subscription metadata added during checkout creation in [billing.ts](C:\Users\amanm\OneDrive\Desktop\setup\src\lib\actions\billing.ts).
- Inbox OAuth callback persistence is implemented in [route.ts](C:\Users\amanm\OneDrive\Desktop\setup\src\app\api\nylas\callback\route.ts).
