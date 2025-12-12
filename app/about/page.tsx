import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";

export default function AboutPage() {
  return (
    <section className="pt-14 md:pt-20">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-3xl font-semibold tracking-tight text-white/95 md:text-4xl">
            About Project dot world
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/65">
            Project dot world is a simple, modern UI foundation for publishing
            projects-in-progress. The goal is clarity: what you’re building, why
            it matters, and what you’re doing next.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/roadmap" variant="primary">
              View the roadmap
            </ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Back home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}


