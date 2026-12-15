import Link from "next/link";
import { WizardHat } from "@/components/Doodles";

export function Logo() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2 font-semibold tracking-tight">
      <WizardHat className="h-9 w-9 shrink-0 -rotate-6" />
      <span className="font-display truncate text-lg">Video Speed Reader</span>
    </Link>
  );
}
