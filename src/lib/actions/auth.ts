"use server";

import { loginSchema, signupSchema, type LoginInput, type SignupInput } from "@/lib/validators";
import { env } from "@/lib/env";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export type AuthActionState = {
  success: boolean;
  message: string;
  redirectTo?: string;
};

async function syncUserProfile(input: {
  id: string;
  email?: string | null;
  fullName?: string;
}) {
  const admin = getSupabaseAdminClient();

  if (!admin || !input.email) {
    return;
  }

  await admin.from("users").upsert(
    {
      auth_user_id: input.id,
      email: input.email,
      full_name: input.fullName ?? input.email,
    },
    {
      onConflict: "auth_user_id",
    },
  );
}

export async function signUpAction(input: SignupInput): Promise<AuthActionState> {
  const parsed = signupSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Use a valid work email, website, and password with at least 8 characters.",
    };
  }

  if (env.isDemoMode) {
    return {
      success: true,
      message: "Demo mode is enabled. Set NEXT_PUBLIC_ENABLE_DEMO_MODE=false to activate live Supabase signup.",
    };
  }

  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return {
      success: false,
      message: "Supabase credentials are missing. Add them in `.env.local` before enabling live auth.",
    };
  }

  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${env.APP_URL}/login`,
      data: {
        full_name: parsed.data.fullName,
        agency: parsed.data.agency,
        website: parsed.data.website,
        requested_plan: parsed.data.plan,
      },
    },
  });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  if (data.user && data.session) {
    await syncUserProfile({
      id: data.user.id,
      email: data.user.email,
      fullName: parsed.data.fullName,
    });

    return {
      success: true,
      message: "Account created. Continue to onboarding to create the first client workspace.",
      redirectTo: "/app/onboarding",
    };
  }

  return {
    success: true,
    message: "Check your inbox to confirm the account, then sign in to continue.",
    redirectTo: "/login",
  };
}

export async function signInAction(input: LoginInput): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Enter a valid email and password.",
    };
  }

  if (env.isDemoMode) {
    return {
      success: true,
      message: "Demo mode is active. Open the app directly to continue.",
      redirectTo: "/app",
    };
  }

  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return {
      success: false,
      message: "Supabase credentials are missing. Add them in `.env.local` before signing in.",
    };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  if (data.user) {
    await syncUserProfile({
      id: data.user.id,
      email: data.user.email,
      fullName: data.user.user_metadata.full_name,
    });
  }

  return {
    success: true,
    message: "Signed in successfully.",
    redirectTo: "/app",
  };
}

export async function signOutAction() {
  const supabase = await getSupabaseServerClient();

  if (supabase) {
    await supabase.auth.signOut();
  }
}
