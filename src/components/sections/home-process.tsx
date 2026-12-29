import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PublicHomeProcess } from "@/content/process";
import { cn } from "@/lib/cn";

export type HomeProcessProps = {
  process: PublicHomeProcess;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
};

/**
 * SEYVIXA CoreFeatures-style numbered bento process grid.
 * All steps visible — no interaction required.
 */
export function HomeProcess({
  process,
  headingLevel = 2,
  idPrefix = "",
  className,
}: HomeProcessProps) {
  const headingId = `${idPrefix}${process.id}-heading`;
  const sectionId = `${idPrefix}${process.id}`;

  return (
    <Section
      as="section"
      surface="light"
      id={sectionId}
      aria-labelledby={headingId}
      className={cn(className)}
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-28">
            <SectionHeading
              level={headingLevel}
              visualLevel={2}
              id={headingId}
              eyebrow="Delivery Process"
              description={process.supporting}
            >
              {process.heading}
            </SectionHeading>
            {process.action ? (
              <p className="mt-8 m-0">
                <ButtonLink href={process.action.href} variant="secondary">
                  {process.action.label}
                </ButtonLink>
              </p>
            ) : null}
          </div>

          <ol className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:col-span-8">
            {process.steps.map((step) => {
              const stepHeadingId = `${idPrefix}${step.id}-title`;

              return (
                <li key={step.id} className="min-w-0 flex">
                  <article
                    aria-labelledby={stepHeadingId}
                    className="ds-transition flex w-full flex-col justify-between rounded-xl border border-border-subtle bg-surface p-7 shadow-card hover:border-brand-border-hover"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex size-10 items-center justify-center rounded-sm border border-brand-border bg-brand-tint font-mono text-xs font-extrabold text-brand-strong">
                          0{step.number}
                        </span>
                        <span className="font-mono text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                          Step 0{step.number}
                        </span>
                      </div>

                      <h3 id={stepHeadingId} className="ds-h3 mt-5 m-0">
                        {step.title}
                      </h3>
                      <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                        {step.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-start gap-2.5 border-t border-border-subtle pt-4 text-xs text-text-body">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-ink text-[9px] font-bold text-white"
                      >
                        ✓
                      </span>
                      <p className="m-0">
                        <span className="font-bold text-ink">
                          You leave with:{" "}
                        </span>
                        {step.customerOutput}
                      </p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
