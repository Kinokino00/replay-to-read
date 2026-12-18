"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { AuthShell, authInput } from "@/components/AuthShell";

export function ForgotPasswordForm({ expired }: { expired: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(
    expired
      ? "重設連結已失效或在不同瀏覽器開啟，請重新寄一次。 The reset link expired — request a new one."
      : null,
  );
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await createClient().auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
    });
    setLoading(false);
    if (error) return setError(error.message);
    setSent(true);
  }

  return (
    <AuthShell title="Forgot password / 忘記密碼">
      {sent ? (
        <p className="mt-6 text-sm text-muted-foreground">
          如果這個 Email 有註冊，重設密碼的信已經寄出。請在<strong>同一個瀏覽器</strong>
          打開信裡的連結（也看一下垃圾信件匣）。
          <br />
          If an account exists for <span className="text-foreground">{email}</span>, a reset link is
          on its way. Open it in this same browser.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <p className="text-sm text-muted-foreground">
            輸入註冊時的 Email，我們會寄一封重設密碼的信給你。
          </p>
          <label className="block text-sm">
            <span className="mb-1.5 block text-muted-foreground">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={authInput}
            />
          </label>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <button
            disabled={loading}
            className="btn-coral w-full rounded-lg py-2.5 font-semibold disabled:opacity-60"
          >
            {loading ? "Please wait…" : "Send reset link / 寄出重設信"}
          </button>
        </form>
      )}
      <Link
        href="/sign-in"
        className="mt-5 block w-full text-center text-sm text-muted-foreground hover:text-foreground"
      >
        Back to sign in / 回到登入
      </Link>
    </AuthShell>
  );
}
