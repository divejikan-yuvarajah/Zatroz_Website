import { HeroMotionAccent } from "@/components/motion/hero-motion-accent";
import { HeroScenarioPanel } from "@/components/sections/hero-scenario-panel";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { PublicHomeHero } from "@/server/home";
import { cn } from "@/lib/cn";

export type HomeHeroProps = {
  hero: PublicHomeHero;
  /** Use 2 in the gallery so the page keeps a single H1. */
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
};

const CAPABILITY_PILLS = [
  "Websites & E-commerce",
  "Web & Mobile Apps",
  "Business Systems",
  "Reviewed AI Automation",
  "Custom Software",
  "UI/UX Design",
] as const;

export function HomeHero({
  hero,
  headingLevel = 1,
  idPrefix = "",
  className,
}: HomeHeroProps) {
  const HeadingTag = headingLevel === 1 ? "h1" : "h2";
  const headingId = `${idPrefix}${hero.id}-heading`;
  const sectionId = `${idPrefix}${hero.id}`;
  const hasActions = Boolean(hero.primaryCta || hero.secondaryCta);
  const otherScenarios = hero.scenarios.filter(
    (scenario) => scenario.id !== hero.defaultScenarioId,
  );

  return (
    <Section
      as="section"
      surface="light"
      id={sectionId}
      aria-labelledby={headingId}
      className={cn("bg-grid-pattern pt-10 pb-16 sm:pt-14 sm:pb-20", className)}
    >
      <Container>
        <div className="flex flex-col gap-10">
          {/* SEYVIXA signature asymmetric 2-column enterprise hero header */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12">
              <div className="min-w-0 flex-1 max-w-[44rem]">
                <div className="mb-3 flex items-center gap-3">
                  <HeroMotionAccent className="mb-0" />
                  {hero.eyebrow ? (
                    <span className="t-eyebrow">{hero.eyebrow}</span>
                  ) : null}
                </div>
                <HeadingTag
                  id={headingId}
                  className="m-0 text-4xl font-extrabold tracking-[-0.035em] text-ink leading-[1.07] text-balance sm:text-5xl lg:text-[3.5rem]"
                >
                  {hero.headline}
                </HeadingTag>
              </div>

              <div className="min-w-0 lg:max-w-[27rem] lg:pb-1">
                <p className="m-0 text-[1.0625rem] leading-[1.58] tracking-[-0.01em] text-text-body">
                  {hero.supporting}
                </p>
              </div>
            </div>

            {hasActions ? (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {hero.primaryCta ? (
                  <ButtonLink
                    href={hero.primaryCta.href}
                    className="w-full sm:w-auto"
                  >
                    {hero.primaryCta.label}
                  </ButtonLink>
                ) : null}
                {hero.secondaryCta ? (
                  <ButtonLink
                    href={hero.secondaryCta.href}
                    variant="secondary"
                    className="w-full sm:w-auto"
                  >
                    {hero.secondaryCta.label}
                  </ButtonLink>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* SEYVIXA full-width dark showcase frame with interactive workflow scenarios */}
          <div className="min-w-0">
            <HeroScenarioPanel
              scenarios={hero.scenarios}
              defaultScenarioId={hero.defaultScenarioId}
              workflowCaption={hero.workflowCaption}
              scenarioServiceLinks={hero.scenarioServiceLinks}
              idPrefix={idPrefix}
            />
            {otherScenarios.length > 0 ? (
              <noscript>
                <div className="mt-6 rounded-lg border border-border-subtle bg-surface p-5 shadow-soft">
                  <p className="m-0 text-sm font-semibold text-ink">
                    Other illustrative examples
                  </p>
                  <ul className="mt-3 list-disc space-y-3 pl-5">
                    {otherScenarios.map((scenario) => (
                      <li key={scenario.id} className="text-sm text-text-body">
                        <span className="font-semibold text-ink">
                          {scenario.title}.{" "}
                        </span>
                        {scenario.explanation}
                      </li>
                    ))}
                  </ul>
                </div>
              </noscript>
            ) : null}
          </div>

          {/* SEYVIXA bottom monospace capability strip */}
          <div className="pt-2 text-center">
            <p className="m-0 font-mono text-[11px] font-semibold tracking-[0.11em] text-text-muted uppercase">
              Practical delivery across core business capabilities
            </p>
            <ul className="mt-4 flex list-none flex-wrap items-center justify-center gap-2 p-0">
              {CAPABILITY_PILLS.map((pill) => (
                <li
                  key={pill}
                  className="rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-xs font-medium text-ink shadow-soft"
                >
                  {pill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
