import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";

const items = [
  {
    title: "Projects",
    description: "A project page with status, tags, links, and a crisp narrative."
  },
  {
    title: "Updates",
    description: "Short build logs: what shipped, what changed, and what we learned."
  },
  {
    title: "Publishing flow",
    description: "A lightweight way to draft and publish without ceremony."
  }
];

export default function RoadmapPage() {
  return (
    <section className="pt-14 md:pt-20">
      <Container>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <h1 className="text-3xl font-semibold tracking-tight text-white/95 md:text-4xl">
              Roadmap
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/65">
              The next dots are all about turning this UI into a real product
              surface: projects, updates, and a simple publishing loop.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/" variant="secondary">
                Back home
              </ButtonLink>
              <ButtonLink href="/about" variant="ghost">
                Why this exists →
              </ButtonLink>
            </div>
          </div>

          <div className="w-full max-w-xl space-y-3">
            {items.map((i) => (
              <div
                key={i.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="text-sm font-semibold text-white/90">{i.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {i.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}


