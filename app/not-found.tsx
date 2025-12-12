import { Container } from "@/components/Container";
import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="pt-14 md:pt-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-sm text-white/60">404</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white/95 md:text-4xl">
            Page not found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/65">
            That dot doesn’t exist (yet). Head back home.
          </p>
          <div className="mt-8">
            <ButtonLink href="/" variant="primary">
              Back home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}


