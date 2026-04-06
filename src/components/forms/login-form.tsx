"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInAction } from "@/lib/actions/auth";
import { loginSchema, type LoginInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState(
    "Use demo mode or wire Supabase auth to activate real sessions.",
  );
  const [isPending, startTransition] = useTransition();
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <form
      onSubmit={form.handleSubmit((values) => {
        startTransition(async () => {
          const response = await signInAction(values);
          setMessage(response.message);

          if (response.success && response.redirectTo) {
            router.push(response.redirectTo);
          }
        });
      })}
      className="space-y-4"
    >
      <Input type="email" placeholder="you@agency.com" {...form.register("email")} />
      <Input type="password" placeholder="Password" {...form.register("password")} />
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Signing in..." : "Continue"}
      </Button>
      <p className="text-sm leading-6 text-white/52">{message}</p>
    </form>
  );
}
