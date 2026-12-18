import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AppHeader } from "@/components/AppHeader";
import { BalancePoller } from "@/components/BalancePoller";

export const metadata: Metadata = { title: "Payment received — Video Speed Reader" };
export const dynamic = "force-dynamic";

// UX only: this page never grants credits. The Stripe webhook does.
export default async function CreditsSuccessPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="min-h-screen">
      <AppHeader userId={user.id} />
      <main className="mx-auto max-w-xl px-4 py-20 sm:px-6">
        <div className="sticker rounded-2xl bg-card p-8 text-center">
          <h1 className="font-display text-3xl">Thanks for your purchase!</h1>
          <BalancePoller />
          <Link href="/credits" className="btn-coral mt-6 inline-block rounded-lg px-5 py-2.5 font-semibold">Back to credits</Link>
        </div>
      </main>
    </div>
  );
}
