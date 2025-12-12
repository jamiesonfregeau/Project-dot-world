import Link from "next/link";

import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2 rounded-xl px-2 py-1",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        className
      )}
      aria-label="Project dot world home"
    >
      <span className="relative grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5">
        <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500/35 via-sky-500/20 to-emerald-500/10 opacity-0 transition group-hover:opacity-100" />
        <span className="relative size-2.5 rounded-full bg-white/90" />
      </span>
      <span className="text-sm font-semibold tracking-tight text-white/95">
        Project dot world
      </span>
    </Link>
  );
}


