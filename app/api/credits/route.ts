import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Current user's balance (used by /credits/success to poll for the webhook). */
export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const { data } = await supabase.from("profiles").select("credits_balance").eq("id", user.id).maybeSingle();
  return NextResponse.json({ credits_balance: Number(data?.credits_balance ?? 0) });
}
