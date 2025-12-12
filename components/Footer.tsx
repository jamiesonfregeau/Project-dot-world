import Link from "next/link";

import { Container } from "@/components/Container";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 py-10">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} Project dot world. Build in public.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <Link className="text-white/70 hover:text-white" href="/about">
              About
            </Link>
            <Link className="text-white/70 hover:text-white" href="/roadmap">
              Roadmap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}


