"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();
  async function handleSignOut() {
    await createClient().auth.signOut();
    router.replace("/sign-in");
    router.refresh();
  }
  return (
    <button onClick={handleSignOut} className="shrink-0 rounded-lg border-2 border-wizard/50 px-4 py-2 text-sm transition hover:bg-accent">
      Sign Out
    </button>
  );
}
