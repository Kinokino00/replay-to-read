import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AppHeader } from "@/components/AppHeader";

export const metadata: Metadata = { title: "Dashboard — Video Speed Reader" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="min-h-screen">
      <AppHeader userId={user.id} />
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
