import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { StarField } from "@/components/Doodles";

/** Shared page frame for the auth screens. */
export function AuthShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="hero-glow relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      <StarField />
      <div className="relative mb-8">
        <Logo />
      </div>
      <div className="sticker animate-fade-up relative w-full max-w-sm rounded-2xl bg-card p-6 sm:p-8">
        <h1 className="font-display text-2xl">{title}</h1>
        {children}
      </div>
    </div>
  );
}

export const authInput =
  "w-full rounded-lg border border-input bg-background/80 px-3 py-2.5 outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/30";
