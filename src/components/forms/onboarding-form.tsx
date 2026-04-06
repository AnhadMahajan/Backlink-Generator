"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitOnboardingAction } from "@/lib/actions/onboarding";
import { onboardingSchema, type OnboardingInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function OnboardingForm() {
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<OnboardingInput>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      agencyName: "Northstar Growth",
      workspaceName: "Lighthouse SEO",
      primaryDomain: "lighthouseseo.io",
      competitorDomains: "ahrefs.com, semrush.com, surferseo.com",
      targetPages: "/backlink-strategy, /link-building-outsourcing",
      goals: "Acquire 15 links/month, improve category authority, raise non-brand pipeline traffic",
    },
  });

  function onSubmit(values: OnboardingInput) {
    startTransition(async () => {
      const response = await submitOnboardingAction(values);
      setMessage(response.message);

      if (response.success) {
        router.push("/app");
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input placeholder="Agency name" {...form.register("agencyName")} />
        <Input placeholder="Workspace name" {...form.register("workspaceName")} />
      </div>
      <Input placeholder="Primary domain" {...form.register("primaryDomain")} />
      <Textarea placeholder="Competitor domains" {...form.register("competitorDomains")} />
      <Textarea placeholder="Target pages" {...form.register("targetPages")} />
      <Textarea placeholder="Commercial goals" {...form.register("goals")} />
      <Button type="submit" disabled={isPending}>
        {isPending ? "Creating workspace..." : "Create workspace"}
      </Button>
      {message ? <p className="text-sm leading-6 text-acid-300">{message}</p> : null}
    </form>
  );
}
