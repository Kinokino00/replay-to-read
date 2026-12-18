"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/** Polls /api/credits a few times so the balance updates once the webhook lands. */
export function BalancePoller() {
  const router = useRouter();
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    let tries = 0;
    let last: number | null = null;
    const id = setInterval(async () => {
      tries += 1;
      const res = await fetch("/api/credits", { cache: "no-store" });
      if (res.ok) {
        const { credits_balance } = await res.json();
        if (last !== null && credits_balance !== last) router.refresh();
        last = credits_balance;
        setBalance(credits_balance);
      }
      if (tries >= 10) clearInterval(id);
    }, 1500);
    return () => clearInterval(id);
  }, [router]);

  return (
    <p className="mt-4 text-muted-foreground">
      {balance === null ? "Updating your balance…" : <>Current balance: <span className="font-semibold text-foreground">{balance}</span> credits</>}
    </p>
  );
}
