import type { Metadata } from "next";
import Link from "next/link";
import { AudioLines, Timer, BadgeCheck } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { Skateboard, Star, StarField } from "@/components/Doodles";

const features = [
  { icon: AudioLines, title: "高準確度逐字稿", en: "High-accuracy transcripts", body: "Powered by OpenAI Whisper. Supports Chinese and English." },
  { icon: Timer, title: "三分鐘交付", en: "Three-minute turnaround", body: "Processed in the background — you get an email when it's ready." },
  { icon: BadgeCheck, title: "可商用授權", en: "Commercial-use ready", body: "You own the output. Use it however you like." },
];

export const metadata: Metadata = {
  title: "Video Speed Reader — 上傳影片，三分鐘內拿到逐字稿",
  description: "Upload your video, get a clean transcript in three minutes. Built for creators, educators and engineers.",
};

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-background/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
          <Logo />
          <Link href="/sign-in" className="btn-coral shrink-0 rounded-lg px-4 py-2 text-sm font-semibold">
            Sign in / 登入
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="hero-glow relative overflow-hidden">
          <StarField />
          <div className="mx-auto max-w-4xl px-4 pb-24 pt-24 text-center sm:px-6 sm:pt-32">
            <p className="animate-fade-up mb-6 inline-block rounded-full border-2 border-wizard/50 bg-card px-3 py-1 text-xs text-muted-foreground">
              For creators · educators · engineers
            </p>
            <h1 className="font-display animate-fade-up text-5xl sm:text-7xl" style={{ animationDelay: "80ms" }}>
              Video Speed{" "}
              <span className="relative inline-block text-primary">
                Reader
                <Star className="animate-twinkle absolute -right-6 -top-4 h-7 w-7 sm:-right-8 sm:h-9 sm:w-9" />
              </span>
            </h1>
            <p className="animate-fade-up mt-6 text-2xl font-semibold text-wizard sm:text-3xl" style={{ animationDelay: "160ms" }}>
              上傳影片，三分鐘內拿到逐字稿。
            </p>
            <p className="animate-fade-up mt-3 text-lg text-muted-foreground" style={{ animationDelay: "240ms" }}>
              Upload your video, get a clean transcript in three minutes.
            </p>
            <div className="animate-fade-up mt-10" style={{ animationDelay: "320ms" }}>
              <Link href="/sign-in" className="btn-coral inline-flex rounded-xl px-7 py-3 text-lg font-semibold">
                Get started free
              </Link>
            </div>
            <Skateboard className="animate-float mx-auto mt-14 h-14 w-36 sm:h-16 sm:w-44" />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.en} delay={i * 100}>
                <div className="sticker h-full rounded-2xl bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60">
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl border-2 border-wizard/40 bg-accent text-primary-glow">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl">{f.title}</h3>
                  <p className="text-sm text-primary">{f.en}</p>
                  <p className="mt-3 text-muted-foreground">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-primary/40 bg-primary/10 py-8 text-center text-sm text-muted-foreground">
        © 2026 Video Speed Reader
      </footer>
    </div>
  );
}
