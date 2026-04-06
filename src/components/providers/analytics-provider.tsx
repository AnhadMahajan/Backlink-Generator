"use client";

import { useEffect } from "react";
import posthog from "posthog-js";
import { env } from "@/lib/env";

type AnalyticsProviderProps = {
  children: React.ReactNode;
};

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  useEffect(() => {
    if (!env.POSTHOG_KEY) {
      return;
    }

    posthog.init(env.POSTHOG_KEY, {
      api_host: env.POSTHOG_HOST,
      person_profiles: "identified_only",
      capture_pageview: true,
    });
  }, []);

  return children;
}
