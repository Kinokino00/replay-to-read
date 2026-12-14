import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2 font-semibold tracking-tight">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-linear-to-br from-primary to-primary-glow text-sm font-bold text-primary-foreground">V</span>
      <span className="truncate">Video Speed Reader</span>
    </Link>
  );
}
