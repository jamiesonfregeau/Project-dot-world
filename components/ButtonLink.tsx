import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";

type Props = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
};

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: Props) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-5 text-sm",
        variant === "primary" &&
          "bg-white/95 text-black hover:bg-white shadow-glow",
        variant === "secondary" &&
          "bg-white/10 text-white hover:bg-white/15 border border-white/15",
        variant === "ghost" && "text-white/80 hover:text-white",
        className
      )}
      {...props}
    />
  );
}


