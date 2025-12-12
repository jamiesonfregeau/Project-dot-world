import Link from "next/link";

import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";

const links = [
  { href: "/about", label: "About" },
  { href: "/roadmap", label: "Roadmap" }
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/20 backdrop-blur supports-[backdrop-filter]:bg-black/10">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo />
            <nav className="hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm text-white/70 transition hover:text-white hover:bg-white/5",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <ButtonLink href="/roadmap" variant="secondary" size="sm">
              Explore
            </ButtonLink>
            <ButtonLink href="/" variant="primary" size="sm">
              Get started
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}


