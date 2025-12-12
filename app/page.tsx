import { Container } from "@/components/Container";
import { FeatureCard } from "@/components/FeatureCard";
import { ButtonLink } from "@/components/ButtonLink";

function DotIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
    >
      <circle cx="12" cy="12" r="6.5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function OrbitIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
    >
      <path
        d="M4 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8-8-3.6-8-8Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M7 7c4.5 1.2 8.3 5 10 10"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.7"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
    >
      <path
        d="M12 2l1.4 5.3L19 9l-5.6 1.7L12 16l-1.4-5.3L5 9l5.6-1.7L12 2Z"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M4 14l.8 3L8 18l-3.2 1-.8 3-.8-3L0 18l3.2-1L4 14Z"
        fill="currentColor"
        opacity="0.55"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div>
      <section className="pt-14 md:pt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                <span className="size-1.5 rounded-full bg-emerald-400/90" />
                New project: Project dot world
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-white/95 md:text-5xl">
                A place to ship ideas, share progress, and connect the dots.
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/65">
                Project dot world is a lightweight home for projects-in-motion:
                clear goals, visible momentum, and a simple narrative from “first
                spark” to “shipped.”
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href="/roadmap" variant="primary">
                  View the roadmap
                </ButtonLink>
                <ButtonLink href="/about" variant="secondary">
                  What is this?
                </ButtonLink>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-white/60">Focus</p>
                  <p className="mt-1 text-sm font-medium text-white/90">
                    Clarity
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-white/60">Cadence</p>
                  <p className="mt-1 text-sm font-medium text-white/90">
                    Momentum
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-white/60">Signal</p>
                  <p className="mt-1 text-sm font-medium text-white/90">
                    Impact
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-violet-500/25 via-sky-500/10 to-emerald-500/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/25 p-6 shadow-glow">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-white/85">
                    This week’s build
                  </p>
                  <p className="text-xs text-white/55">v0.1</p>
                </div>
                <div className="mt-6 space-y-3">
                  {[
                    { t: "Define the narrative", s: "done" },
                    { t: "Ship the UI foundation", s: "in progress" },
                    { t: "Add projects + updates", s: "next" }
                  ].map((item) => (
                    <div
                      key={item.t}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <p className="text-sm text-white/80">{item.t}</p>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-white/65">
                        {item.s}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5">
                  <p className="text-xs uppercase tracking-wide text-white/60">
                    Principle
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    Keep the UI minimal and expressive: every page should answer
                    three questions — what, why, and what’s next.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pt-16 md:pt-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white/95">
                Designed for building in public
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/65">
                Ship fast, stay coherent, and make it easy for people to follow
                along — without turning your project into a social network.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <FeatureCard
              title="A single source of truth"
              description="A clean project page with the essentials: intent, status, and next steps."
              icon={<DotIcon />}
            />
            <FeatureCard
              title="Momentum, not noise"
              description="Short updates that focus on progress, decisions, and learnings."
              icon={<OrbitIcon />}
            />
            <FeatureCard
              title="Make it feel alive"
              description="Beautiful defaults that still leave room for your voice and taste."
              icon={<SparkIcon />}
            />
          </div>
        </Container>
      </section>

      <section className="pt-16 md:pt-20">
        <Container>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 shadow-glow md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white/95">
                  Ready to ship the first dot?
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/65">
                  This UI is the foundation. Next up: projects, updates, and a
                  lightweight publishing flow.
                </p>
              </div>
              <div className="flex gap-3">
                <ButtonLink href="/roadmap" variant="primary">
                  See what’s next
                </ButtonLink>
                <ButtonLink href="/about" variant="secondary">
                  Learn more
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}


