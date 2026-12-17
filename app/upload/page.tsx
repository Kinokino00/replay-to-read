import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { Download } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/Logo";
import { SignOutButton } from "@/components/SignOutButton";
import { UploadForm } from "@/components/UploadForm";
import { SummaryCell } from "@/components/SummaryCell";

export const metadata: Metadata = { title: "Upload — Video Speed Reader" };
export const dynamic = "force-dynamic";

type Job = {
  id: string;
  created_at: string;
  video_source_url: string;
  status: string;
  current_session: { summary: string | null } | null;
};

const badge: Record<string, string> = {
  pending: "bg-muted text-muted-foreground",
  downloading: "bg-muted text-muted-foreground",
  transcribe: "bg-wizard/20 text-wizard",
  done: "bg-tile/25 text-[oklch(0.8_0.1_145)]",
};

function truncate(s: string, n: number) {
  return s.length > n ? `${s.slice(0, n)}…` : s;
}

export default async function UploadPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in");

  // RLS limits this to the signed-in user's own rows.
  const { data } = await supabase
    .from("jobs")
    .select("id, created_at, video_source_url, status, current_session:job_sessions!fk_current_session(summary)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);
  const jobs = (data ?? []) as unknown as Job[];

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-background/60 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
          <Logo />
          <div className="flex items-center gap-3">
            <Link href="/app" className="text-sm text-muted-foreground hover:text-foreground">Dashboard</Link>
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
        <section className="sticker rounded-2xl bg-card p-6">
          <h1 className="font-display text-2xl">Your transcriptions</h1>
          {jobs.length === 0 ? (
            <p className="mt-4 text-muted-foreground">No transcriptions yet. Submit your first video below.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-muted-foreground">
                  <tr>
                    <th className="py-2 pr-4 font-medium">Created</th>
                    <th className="py-2 pr-4 font-medium">URL</th>
                    <th className="py-2 pr-4 font-medium">Status</th>
                    <th className="py-2 pr-4 font-medium">Transcript</th>
                    <th className="py-2 font-medium">Summary</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => (
                    <tr key={job.id} className="border-t border-border">
                      <td className="py-2 pr-4 whitespace-nowrap">{formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</td>
                      <td className="py-2 pr-4 break-all" title={job.video_source_url}>{truncate(job.video_source_url, 50)}</td>
                      <td className="py-2 pr-4">
                        <span className={`rounded-full px-2 py-0.5 text-xs ${badge[job.status] ?? badge["pending"]}`}>{job.status}</span>
                      </td>
                      <td className="py-2 pr-4">
                        {job.status === "done" ? (
                          <a href={`/api/jobs/${job.id}/transcript`} download={`transcript-${job.id.slice(0, 8)}.txt`}
                            className="inline-flex items-center gap-1 text-primary hover:underline">
                            <Download className="h-4 w-4" />.txt
                          </a>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="py-2 align-top">
                        {job.status === "done" ? (
                          <SummaryCell jobId={job.id} initialSummary={job.current_session?.summary ?? null} />
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <UploadForm />
      </main>
    </div>
  );
}
