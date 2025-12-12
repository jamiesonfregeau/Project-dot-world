import type { PropsWithChildren, ReactNode } from "react";

import { cn } from "@/lib/cn";

export function FeatureCard({
  title,
  description,
  icon,
  children,
  className
}: PropsWithChildren<{
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
}>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_0_0_1px_rgba(255,255,255,.04)]",
        "backdrop-blur",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="grid size-10 place-items-center rounded-xl border border-white/10 bg-black/30 text-white/90">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-base font-semibold text-white/90">{title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-white/65">
            {description}
          </p>
        </div>
      </div>
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  );
}


