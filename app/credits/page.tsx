import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { createClient } from "@/lib/supabase/server";
import { AppHeader } from "@/components/AppHeader";
import { BuyButtons, type Tier } from "@/components/BuyButtons";

export const metadata: Metadata = { title: "Credits — Video Speed Reader" };
export const dynamic = "force-dynamic";

const txColor: Record<string, string> = {
  purchase: "text-[oklch(0.8_0.1_145)]",
  signup_bonus: "text-yellow-400",
  admin_grant: "text-yellow-400",
  deduction: "text-muted-foreground",
};

export default async function CreditsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  const [{ data: profile }, { data: products }, { data: transactions }] = await Promise.all([
    supabase.from("profiles").select("credits_balance").eq("id", user.id).maybeSingle(),
    supabase.from("credit_products").select("id, name, credits, price_usd").eq("active", true).order("price_usd"),
    supabase
      .from("credit_transactions")
      .select("id, amount, type, description, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(50),
  ]);

  const rows = (products ?? []).map((p) => ({ ...p, credits: Number(p.credits), price_usd: Number(p.price_usd) }));
  const baseline = [...rows].sort((a, b) => a.credits - b.credits)[0];
  const baseRate = baseline ? baseline.price_usd / baseline.credits : 0;
  const tiers: Tier[] = rows.map((p) => ({
    ...p,
    bonusPct: baseRate ? Math.round((baseRate / (p.price_usd / p.credits) - 1) * 100) : 0,
  }));

  return (
    <div className="min-h-screen">
      <AppHeader userId={user.id} />
      <main className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
        <section className="sticker rounded-2xl bg-card p-6">
          <p className="text-sm text-muted-foreground">Your balance</p>
          <p className="font-display mt-1 text-5xl">{Number(profile?.credits_balance ?? 0)} credits</p>
          <p className="mt-2 text-sm text-muted-foreground">1 credit = 1 minute of video</p>
        </section>

        <section>
          <h2 className="font-display mb-4 text-2xl">Buy credits</h2>
          <BuyButtons tiers={tiers} />
          <p className="mt-3 text-xs text-muted-foreground">Sandbox mode — pay with test card 4242 4242 4242 4242.</p>
        </section>

        <section className="sticker rounded-2xl bg-card p-6">
          <h2 className="font-display text-2xl">History</h2>
          {!transactions?.length ? (
            <p className="mt-4 text-muted-foreground">No transactions yet.</p>
          ) : (
            <table className="mt-4 w-full text-left text-sm">
              <thead className="text-muted-foreground">
                <tr>
                  <th className="py-2 pr-4 font-medium">When</th>
                  <th className="py-2 pr-4 font-medium">Description</th>
                  <th className="py-2 text-right font-medium">Credits</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => {
                  const amt = Number(t.amount);
                  return (
                    <tr key={t.id} className="border-t border-border">
                      <td className="py-2 pr-4 whitespace-nowrap">{formatDistanceToNow(new Date(t.created_at), { addSuffix: true })}</td>
                      <td className="py-2 pr-4">{t.description ?? t.type}</td>
                      <td className={`py-2 text-right font-semibold ${txColor[t.type] ?? ""}`}>{amt > 0 ? `+${amt}` : amt}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>
      </main>
    </div>
  );
}
