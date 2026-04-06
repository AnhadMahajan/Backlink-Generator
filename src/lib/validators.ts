import { z } from "zod";

export const signupSchema = z.object({
  fullName: z.string().min(2),
  email: z.email(),
  password: z.string().min(8),
  agency: z.string().min(2),
  website: z.string().url(),
  plan: z.enum(["starter", "growth", "scale"]),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export const onboardingSchema = z.object({
  agencyName: z.string().min(2),
  workspaceName: z.string().min(2),
  primaryDomain: z.string().min(3),
  competitorDomains: z.string().min(3),
  targetPages: z.string().min(3),
  goals: z.string().min(3),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type OnboardingInput = z.infer<typeof onboardingSchema>;
