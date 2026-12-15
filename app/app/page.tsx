import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/Logo";
import { SignOutButton } from "@/components/SignOutButton";

export const metadata: Metadata = { title: "Dashboard — Video Speed Reader" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-background/60 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
          <Logo />
          <div className="flex items-center gap-3">
            <Link href="/upload" className="btn-coral rounded-lg px-4 py-2 text-sm font-semibold">Upload</Link>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <div className="animate-fade-up sticker rounded-2xl bg-card p-8">
          <h1 className="font-display break-all text-3xl">Hi {user.email}</h1>
          <p className="mt-4 text-muted-foreground">
            Paste a video URL on the Upload page and get a transcript back in a few minutes.
          </p>
        </div>
      </main>
    </div>
  );
}
