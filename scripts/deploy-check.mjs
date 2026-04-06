import fs from "node:fs";
import path from "node:path";

for (const file of [
  ".env.local",
  ".env.production.local",
  ".env.production",
  ".env",
  ".env.example",
]) {
  const fullPath = path.resolve(process.cwd(), file);

  if (!fs.existsSync(fullPath)) {
    continue;
  }

  const contents = fs.readFileSync(fullPath, "utf8");

  for (const line of contents.split(/\r?\n/)) {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const separatorIndex = trimmed.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, "");

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

const liveMode = process.env.NEXT_PUBLIC_ENABLE_DEMO_MODE === "false";

const alwaysRequired = ["NEXT_PUBLIC_APP_NAME", "NEXT_PUBLIC_APP_URL"];

const liveRequired = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "SUPABASE_SERVICE_ROLE_KEY",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
  "STRIPE_STARTER_PRICE_ID",
  "STRIPE_GROWTH_PRICE_ID",
  "STRIPE_SCALE_PRICE_ID",
  "DATAFORSEO_LOGIN",
  "DATAFORSEO_PASSWORD",
  "HUNTER_API_KEY",
  "NYLAS_API_KEY",
  "NYLAS_CLIENT_ID",
  "NYLAS_WEBHOOK_SECRET",
];

const missing = [...alwaysRequired, ...(liveMode ? liveRequired : [])].filter(
  (key) => !process.env[key],
);

if (
  liveMode &&
  !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
) {
  missing.push(
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY",
  );
}

const checks = [];

if (liveMode && process.env.NEXT_PUBLIC_APP_URL) {
  const isHttps = process.env.NEXT_PUBLIC_APP_URL.startsWith("https://");
  checks.push({
    ok: isHttps,
    label: "NEXT_PUBLIC_APP_URL should use https:// in live mode",
  });
}

for (const key of ["STRIPE_STARTER_PRICE_ID", "STRIPE_GROWTH_PRICE_ID", "STRIPE_SCALE_PRICE_ID"]) {
  if (liveMode && process.env[key]) {
    checks.push({
      ok: process.env[key].startsWith("price_"),
      label: `${key} should look like a Stripe price id`,
    });
  }
}

if (missing.length > 0) {
  console.error("Missing required environment variables:");
  for (const key of missing) {
    console.error(`- ${key}`);
  }
  process.exit(1);
}

const failedChecks = checks.filter((check) => !check.ok);

if (failedChecks.length > 0) {
  console.error("Environment validation failed:");
  for (const check of failedChecks) {
    console.error(`- ${check.label}`);
  }
  process.exit(1);
}

console.log(
  `Deployment environment looks valid for ${liveMode ? "live mode" : "demo mode"}.`,
);
