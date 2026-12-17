import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

// OpenAI calls on long transcripts can take a while.
export const maxDuration = 60;

const MODEL = process.env.OPENAI_SUMMARY_MODEL || "gpt-4o-mini";
// Keep the prompt well inside the model's context window.
const MAX_TRANSCRIPT_CHARS = 60_000;

const LANGUAGE_NAME: Record<string, string> = {
  zh: "Traditional Chinese (繁體中文, Taiwan usage)",
  en: "English",
  ja: "Japanese",
};

async function summarize(transcript: string, language: string, topic: string | null) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY is not configured");

  const text = transcript.length > MAX_TRANSCRIPT_CHARS ? transcript.slice(0, MAX_TRANSCRIPT_CHARS) : transcript;
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: "system",
          content:
            `You summarize video transcripts so a reader can grasp the video in under a minute. ` +
            `Write in ${LANGUAGE_NAME[language] ?? LANGUAGE_NAME.zh}. ` +
            `Start with a one-sentence overview, then 3-5 short bullet points ("- ") with the key takeaways. ` +
            `Plain text only, no headings, no markdown other than the bullets.`,
        },
        {
          role: "user",
          content: `${topic ? `Topic: ${topic}\n\n` : ""}Transcript:\n${text}`,
        },
      ],
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`OpenAI ${res.status}: ${detail.slice(0, 300)}`);
  }
  const data = await res.json();
  const summary: string | undefined = data.choices?.[0]?.message?.content?.trim();
  if (!summary) throw new Error("OpenAI returned an empty summary");
  return summary;
}

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  // Secret key bypasses RLS, so re-impose ownership explicitly.
  const admin = createAdminClient();
  const { data: job } = await admin
    .from("jobs")
    .select("id, status, topic, language, current_session_id")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!job) return NextResponse.json({ error: "not found" }, { status: 404 });
  if (job.status !== "done" || !job.current_session_id) return NextResponse.json({ error: "not ready" }, { status: 409 });

  const { data: session } = await admin
    .from("job_sessions")
    .select("subtitle_txt_content, summary")
    .eq("id", job.current_session_id)
    .single();
  if (session?.summary) return NextResponse.json({ summary: session.summary });
  if (!session?.subtitle_txt_content) return NextResponse.json({ error: "transcript missing" }, { status: 500 });

  try {
    const summary = await summarize(session.subtitle_txt_content, job.language, job.topic);
    await admin.from("job_sessions").update({ summary }).eq("id", job.current_session_id);
    return NextResponse.json({ summary });
  } catch (e) {
    console.error("summary failed", e);
    return NextResponse.json({ error: "Summary generation failed" }, { status: 502 });
  }
}
