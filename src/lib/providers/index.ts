import { DataForSeoProvider } from "@/lib/providers/dataforseo";
import { HunterProvider } from "@/lib/providers/hunter";
import { NylasProvider } from "@/lib/providers/nylas";

export const seoDataProvider = new DataForSeoProvider();
export const contactProvider = new HunterProvider();
export const mailboxProvider = new NylasProvider();
