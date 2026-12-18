"use client";

import { useState } from "react";

export type Tier = { id: string; name: string; credits: number; price_usd: number; bonusPct: number };

export function BuyButtons({ tiers }: { tiers: Tier[] }) {
  const [purchasingId, setPurchasingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function buy(productId: string) {
    setError(null);
    setPurchasingId(productId);
    const res = await fetch("/api/credits/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product_id: productId }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.url) {
      setPurchasingId(null);
      return setError(body.error ?? "Checkout failed");
    }
    window.location.href = body.url;
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.id} className="sticker flex flex-col rounded-2xl bg-card p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xl">{t.name}</h3>
              {t.bonusPct > 0 && (
                <span className="rounded-full bg-tile/25 px-2 py-0.5 text-xs font-semibold text-[oklch(0.8_0.1_145)]">+{t.bonusPct}%</span>
              )}
            </div>
            <p className="mt-3 text-3xl font-semibold">${t.price_usd.toFixed(2)}</p>
            <p className="mt-1 text-sm text-muted-foreground">${(t.price_usd / t.credits).toFixed(3)} / credit</p>
            <button
              onClick={() => buy(t.id)}
              disabled={purchasingId !== null}
              className="btn-coral mt-6 rounded-lg px-4 py-2 font-semibold disabled:opacity-60"
            >
              {purchasingId === t.id ? "Redirecting…" : "Buy"}
            </button>
          </div>
        ))}
      </div>
      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
    </>
  );
}
