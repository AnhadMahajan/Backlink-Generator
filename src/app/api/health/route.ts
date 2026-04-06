import { NextResponse } from "next/server";
import { env } from "@/lib/env";

export const runtime = "nodejs";
export const maxDuration = 10;

export async function GET() {
  return NextResponse.json({
    ok: true,
    mode: env.isDemoMode ? "demo" : "live",
    deployment: {
      environment: process.env.VERCEL_ENV ?? "local",
      region: process.env.VERCEL_REGION ?? "local",
      url: process.env.VERCEL_URL ?? env.APP_URL,
      gitCommitSha: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
    },
    providers: {
      supabase: env.hasSupabase,
      supabaseAdmin: env.hasSupabaseAdmin,
      stripe: env.hasStripe,
      dataforseo: env.hasDataForSeo,
      hunter: env.hasHunter,
      nylas: env.hasNylas,
    },
  });
}
