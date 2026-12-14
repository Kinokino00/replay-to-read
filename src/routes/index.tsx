import { createFileRoute, Link } from "@tanstack/react-router";
import { AudioLines, Timer, BadgeCheck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Video Speed Reader — 上傳影片，三分鐘內拿到逐字稿" },
      { name: "description", content: "Upload your video, get a clean transcript in three minutes. Built for creators, educators and engineers." },
      { property: "og:title", content: "Video Speed Reader" },
      { property: "og:description", content: "Upload your video, get a clean transcript in three minutes." },
    ],
  }),
  component: Index,
});

const features = [
  { icon: AudioLines, title: "高準確度逐字稿", en: "High-accuracy transcripts", body: "Powered by OpenAI Whisper. Supports Chinese and English." },
  { icon: Timer, title: "三分鐘交付", en: "Three-minute turnaround", body: "Processed in the background — you get an email when it's ready." },
  { icon: BadgeCheck, title: "可商用授權", en: "Commercial-use ready", body: "You own the output. Use it however you like." },
];

function Index() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-background/70 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
          <Logo />
          <Link to="/auth" className="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90">
            Sign in / 登入
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="hero-glow relative">
          <div className="mx-auto max-w-4xl px-4 pb-24 pt-24 text-center sm:px-6 sm:pt-32">
            <p className="animate-fade-up mb-6 inline-block rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
              For creators · educators · engineers
            </p>
            <h1 className="animate-fade-up text-5xl font-bold tracking-tight sm:text-7xl" style={{ animationDelay: "80ms" }}>
              Video Speed{" "}
              <span className="bg-linear-to-r from-primary to-primary-glow bg-clip-text text-transparent">Reader</span>
            </h1>
            <p className="animate-fade-up mt-6 text-2xl font-medium sm:text-3xl" style={{ animationDelay: "160ms" }}>
              上傳影片，三分鐘內拿到逐字稿。
            </p>
            <p className="animate-fade-up mt-3 text-lg text-muted-foreground" style={{ animationDelay: "240ms" }}>
              Upload your video, get a clean transcript in three minutes.
            </p>
            <div className="animate-fade-up mt-10" style={{ animationDelay: "320ms" }}>
              <Link to="/auth" className="inline-flex rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] transition hover:bg-primary/90">
                Get started free
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.en} delay={i * 100}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50">
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary-glow">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="text-sm text-primary-glow">{f.en}</p>
                  <p className="mt-3 text-muted-foreground">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 Video Speed Reader
      </footer>
    </div>
  );
}
