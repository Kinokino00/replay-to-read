import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/Logo";
import { SignOutButton } from "@/components/SignOutButton";

/** Shared signed-in header: nav + live credit balance pill. */
export async function AppHeader({ userId }: { userId: string }) {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("credits_balance").eq("id", userId).maybeSingle();
  const balance = Number(data?.credits_balance ?? 0);
  const link = "text-sm text-muted-foreground hover:text-foreground";

  return (
    <header className="border-b border-border bg-background/60 backdrop-blur-md">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
        <Logo />
        <div className="flex items-center gap-3">
          <Link href="/app" className={`hidden sm:inline ${link}`}>Dashboard</Link>
          <Link href="/upload" className={`hidden sm:inline ${link}`}>Upload</Link>
          <Link href="/credits" className="rounded-full border border-border px-3 py-1.5 text-sm whitespace-nowrap hover:bg-accent">
            Credits: <span className="font-semibold">{balance}</span>{" "}
            <span className="text-primary">Buy more</span>
          </Link>
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}
