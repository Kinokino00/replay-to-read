"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl text-foreground">This page didn&apos;t load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={reset} className="btn-coral rounded-md px-4 py-2 text-sm font-semibold">Try again</button>
          <Link href="/" className="rounded-md border-2 border-wizard/50 px-4 py-2 text-sm hover:bg-accent">Go home</Link>
        </div>
      </div>
    </div>
  );
}
