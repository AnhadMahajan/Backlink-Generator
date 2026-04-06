import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { env } from "@/lib/env";

export const runtime = "nodejs";
export const maxDuration = 30;

function verifySignature(payload: string, signature: string, secret: string) {
  const expected = createHmac("sha256", secret).update(payload).digest("hex");
  const left = Buffer.from(expected);
  const right = Buffer.from(signature);

  if (left.length !== right.length) {
    return false;
  }

  return timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  if (!env.NYLAS_WEBHOOK_SECRET) {
    return NextResponse.json({ ok: true, mode: "demo" });
  }

  const signature = (await headers()).get("x-nylas-signature");
  const payload = await request.text();

  if (!signature || !verifySignature(payload, signature, env.NYLAS_WEBHOOK_SECRET)) {
    return NextResponse.json({ error: "Invalid Nylas signature" }, { status: 400 });
  }

  return NextResponse.json({ received: true });
}
