"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

export function SummaryCell({ jobId, initialSummary }: { jobId: string; initialSummary: string | null }) {
  const [summary, setSummary] = useState(initialSummary);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  async function generate() {
    setLoading(true);
    setError(null);
    const res = await fetch(`/api/jobs/${jobId}/summary`, { method: "POST" });
    const body = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok || !body.summary) return setError(body.error ?? `Failed (${res.status})`);
    setSummary(body.summary);
    setOpen(true);
  }

  if (!summary) {
    return (
      <div>
        <button onClick={generate} disabled={loading}
          className="inline-flex items-center gap-1 whitespace-nowrap text-primary hover:underline disabled:opacity-60">
          <Sparkles className="h-4 w-4" />
          {loading ? "Summarizing…" : "Summarize"}
        </button>
        {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
      </div>
    );
  }

  return (
    <div className="max-w-xs">
      <p className={`whitespace-pre-line ${open ? "" : "line-clamp-2"}`}>{summary}</p>
      <button onClick={() => setOpen(!open)} className="mt-1 text-xs text-primary hover:underline">
        {open ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
