"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { signUpAction } from "@/lib/actions/auth";
import { signupSchema, type SignupInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SignupForm() {
  const router = useRouter();
  const [result, setResult] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      agency: "",
      website: "https://",
      plan: "growth",
    },
  });

  function onSubmit(values: SignupInput) {
    startTransition(async () => {
      const response = await signUpAction(values);
      setResult(response.message);

      if (response.success && response.redirectTo) {
        router.push(response.redirectTo);
        return;
      }

      if (response.success) {
        form.reset({
          fullName: "",
          email: "",
          password: "",
          agency: "",
          website: "https://",
          plan: "growth",
        });
      }
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Input placeholder="Full name" {...form.register("fullName")} />
      <Input placeholder="Work email" {...form.register("email")} />
      <Input type="password" placeholder="Password" {...form.register("password")} />
      <Input placeholder="Agency name" {...form.register("agency")} />
      <Input placeholder="Agency website" {...form.register("website")} />
      <select
        className="h-12 w-full rounded-2xl border border-white/10 bg-white/4 px-4 text-sm text-white outline-none"
        {...form.register("plan")}
      >
        <option value="starter">Starter</option>
        <option value="growth">Growth</option>
        <option value="scale">Scale</option>
      </select>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Holding your trial..." : "Start 14-day trial"}
      </Button>
      {result ? (
        <div className="flex items-start gap-3 rounded-2xl border border-acid-400/20 bg-acid-400/10 px-4 py-3 text-sm text-acid-300">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{result}</span>
        </div>
      ) : null}
    </form>
  );
}
