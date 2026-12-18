"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { AuthShell, authInput } from "@/components/AuthShell";

export function ResetPasswordForm({ email }: { email: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (password !== confirm) return setError("兩次輸入的密碼不一樣。 Passwords don't match.");
    setError(null);
    setLoading(true);
    const { error } = await createClient().auth.updateUser({ password });
    setLoading(false);
    if (error) return setError(error.message);
    router.replace("/app");
    router.refresh();
  }

  return (
    <AuthShell title="Set a new password / 設定新密碼">
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <p className="text-sm text-muted-foreground">
          帳號：<span className="text-foreground">{email}</span>
        </p>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">New password / 新密碼</span>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={authInput}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted-foreground">Confirm / 再輸入一次</span>
          <input
            type="password"
            required
            minLength={6}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={authInput}
          />
        </label>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <button
          disabled={loading}
          className="btn-coral w-full rounded-lg py-2.5 font-semibold disabled:opacity-60"
        >
          {loading ? "Please wait…" : "Update password / 更新密碼"}
        </button>
      </form>
      <Link
        href="/sign-in"
        className="mt-5 block w-full text-center text-sm text-muted-foreground hover:text-foreground"
      >
        Back to sign in / 回到登入
      </Link>
    </AuthShell>
  );
}
