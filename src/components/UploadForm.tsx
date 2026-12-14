"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export function UploadForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("zh");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await fetch("/api/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ video_source_url: url, topic, language }),
    });
    setLoading(false);
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return setError(body.error ?? `Request failed (${res.status})`);
    }
    setUrl("");
    setTopic("");
    router.refresh();
  }

  const input = "w-full rounded-lg border border-input bg-background px-3 py-2.5 outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/30";
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold">New transcription</h2>
      <label className="block text-sm">
        <span className="mb-1.5 block text-muted-foreground">Video URL</span>
        <input type="url" required value={url} onChange={(e) => setUrl(e.target.value)} className={input}
          placeholder="Direct mp4 / mp3 URL (e.g. CloudFront, Vimeo, Internet Archive)" />
        <span className="mt-1 block text-xs text-muted-foreground">YouTube links are not supported yet.</span>
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-muted-foreground">Topic (optional)</span>
        <input value={topic} onChange={(e) => setTopic(e.target.value)} className={input}
          placeholder="e.g. Tech podcast — useful context for the model" />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-muted-foreground">Language</span>
        <select value={language} onChange={(e) => setLanguage(e.target.value)} className={input}>
          <option value="zh">zh</option>
          <option value="en">en</option>
          <option value="ja">ja</option>
        </select>
      </label>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <button disabled={loading} className="rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">
        {loading ? "Submitting…" : "Transcribe"}
      </button>
    </form>
  );
}
