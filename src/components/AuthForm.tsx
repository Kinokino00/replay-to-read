"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/Logo";
import { StarField } from "@/components/Doodles";

export function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const supabase = createClient();
    const res = mode === "signin"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
        });
    setLoading(false);
    if (res.error) return setError(res.error.message);
    // Supabase answers a sign-up for an already-registered email with a fake
    // user that has no identities, and sends no email.
    if (mode === "signup" && res.data.user && res.data.user.identities?.length === 0) {
      return setError("這個 Email 已經註冊過了，請直接登入；忘記密碼的話請用「忘記密碼」重設。 This email is already registered — sign in or reset your password.");
    }
    if (!res.data.session) return setError("Please check your email to confirm your account. 請到信箱點確認連結。");
    router.replace("/app");
    router.refresh();
  }

  const input = "w-full rounded-lg border border-input bg-background/80 px-3 py-2.5 outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/30";
  return (
    <div className="hero-glow relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4">
      <StarField />
      <div className="relative mb-8"><Logo /></div>
      <div className="sticker animate-fade-up relative w-full max-w-sm rounded-2xl bg-card p-6 sm:p-8">
        <h1 className="font-display text-2xl">{mode === "signin" ? "Sign in / 登入" : "Create account / 註冊"}</h1>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block text-muted-foreground">Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block text-muted-foreground">Password</span>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
          </label>
          {mode === "signin" && (
            <div className="-mt-2 text-right">
              <Link href="/forgot-password" className="text-xs text-muted-foreground hover:text-foreground">
                Forgot password? / 忘記密碼
              </Link>
            </div>
          )}
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button disabled={loading} className="btn-coral w-full rounded-lg py-2.5 font-semibold disabled:opacity-60">
            {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Sign up"}
          </button>
        </form>
        <button type="button" onClick={() => { setError(null); router.push(mode === "signin" ? "/sign-up" : "/sign-in"); }} className="mt-5 w-full text-sm text-muted-foreground hover:text-foreground">
          {mode === "signin" ? "No account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}
