import { env } from "@/lib/env";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function getViewerSession() {
  if (env.isDemoMode) {
    return {
      user: {
        name: "Avery Sloan",
        email: "avery@northstargrowth.com",
      },
      isDemo: true,
    };
  }

  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  return {
    user: {
      name: user.user_metadata.full_name ?? user.email ?? "Workspace User",
      email: user.email ?? "",
    },
    isDemo: false,
  };
}
