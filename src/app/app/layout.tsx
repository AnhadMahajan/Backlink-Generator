import Link from "next/link";
import { redirect } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getWorkspaceRuntime } from "@/lib/workspace-data";

export default async function PlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const runtime = await getWorkspaceRuntime();

  if (runtime.status === "needs_auth") {
    redirect("/login");
  }

  const viewer = runtime.session?.user ?? {
    name: "Workspace Viewer",
    email: "viewer@example.com",
  };
  const workspaceName = runtime.workspace?.workspace ?? "No workspace yet";

  return (
    <div className="mx-auto flex min-h-screen max-w-[1600px] gap-5 px-4 py-4 md:px-6">
      <AppSidebar
        user={viewer}
        isDemo={runtime.session?.isDemo ?? true}
        workspaceName={runtime.workspace?.workspace}
      />
      <div className="min-w-0 flex-1">
        <div className="surface-panel mb-5 flex flex-col gap-4 rounded-[2rem] px-5 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="eyebrow">Workspace</div>
            <div className="mt-1 font-display text-3xl text-white">{workspaceName}</div>
            {runtime.reason ? (
              <div className="mt-2 text-sm text-copper-400">{runtime.reason}</div>
            ) : null}
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/32" />
              <Input className="pl-10" placeholder="Search prospects, contacts, campaigns" />
            </div>
            <Button asChild variant="secondary">
              <Link href="/app/onboarding">New workspace brief</Link>
            </Button>
            <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white">
              <Bell className="h-4 w-4" />
            </button>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
