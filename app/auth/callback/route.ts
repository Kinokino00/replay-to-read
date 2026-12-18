import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Email links (sign-up confirmation, password reset) land here with ?code=...;
// trade it for a session cookie, then go to ?next= (same-site paths only).
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "";
  const next = nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/app";
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  }
  if (next === "/reset-password") return NextResponse.redirect(`${origin}/forgot-password?expired=1`);
  return NextResponse.redirect(`${origin}/sign-in`);
}
