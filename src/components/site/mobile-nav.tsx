"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { marketingNav } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function MobileNav() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          aria-label="Open navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md" />
        <Dialog.Content className="fixed inset-x-4 top-4 z-50 rounded-[2rem] border border-white/10 bg-ink-950/96 p-6 text-white shadow-2xl">
          <div className="mb-8 flex items-center justify-between">
            <Dialog.Title className="font-display text-2xl">Navigate</Dialog.Title>
            <Dialog.Close asChild>
              <button
                aria-label="Close navigation"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/6"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>
          <div className="space-y-4">
            {marketingNav.map((item) => (
              <Dialog.Close asChild key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-2xl border border-white/8 bg-white/4 px-4 py-4 text-lg"
                >
                  {item.title}
                </Link>
              </Dialog.Close>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <Button asChild className="flex-1">
              <Link href="/signup">Start Trial</Link>
            </Button>
            <Button asChild variant="secondary" className="flex-1">
              <Link href="/app">Open App</Link>
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
