import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { FaqDisclosure } from "@/components/ui/faq-disclosure";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import type { PublicProcessPage } from "@/server/process";
import { cn } from "@/lib/cn";

export type ProcessPageProps = {
  process: PublicProcessPage;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
  showBreadcrumb?: boolean;
};

/**
 * Modern SEYVIXA-style How We Work page. Server Component.
 * Stages stay visible in a semantic ordered list — no accordion gate.
 */
export function ProcessPage({
  process,
  headingLevel = 1,
  idPrefix = "",
  className,
  showBreadcrumb = true,
}: ProcessPageProps) {
  const heroId = `${idPrefix}process-hero`;
  const headingId = `${idPrefix}process-heading`;

  return (
    <div className={cn(className)}>
      <Section
        as="section"
        surface="light"
        id={heroId}
        aria-labelledby={headingId}
        className="bg-grid-pattern"
      >
        <Container>
          {showBreadcrumb ? (
            <PageBreadcrumb
              className="mb-8"
              items={[{ label: "Home", href: "/" }, { label: "Process" }]}
            />
          ) : null}

          <div className="max-w-reading">
            <SectionHeading
              level={headingLevel}
              visualLevel={1}
              id={headingId}
              eyebrow="Delivery Methodology"
              description={process.introduction}
            >
              {process.heroTitle}
            </SectionHeading>

            <div className="mt-8 flex flex-wrap gap-3">
              {process.enquiryAction ? (
                <ButtonLink
                  href={process.enquiryAction.href}
                  variant="primary"
                  newTab={process.enquiryAction.href.startsWith("https://")}
                >
                  {process.enquiryAction.label}
                </ButtonLink>
              ) : null}
              {process.workAction ? (
                <ButtonLink href={process.workAction.href} variant="secondary">
                  {process.workAction.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      {/* Numbered Delivery Stage Bento Cards */}
      <Section
        as="section"
        surface="muted"
        id={`${idPrefix}stages`}
        aria-labelledby={`${idPrefix}stages-heading`}
      >
        <Container>
          <SectionHeading
            level={2}
            visualLevel={2}
            id={`${idPrefix}stages-heading`}
            eyebrow="Step-By-Step Flow"
            description={process.stagesSupporting}
          >
            {process.stagesHeading}
          </SectionHeading>

          <ol className="mt-10 list-none space-y-6 p-0">
            {process.stages.map((stage) => {
              const stageHeadingId = `${idPrefix}${stage.id}-heading`;

              return (
                <li
                  key={stage.id}
                  id={`${idPrefix}${stage.id}`}
                  className="scroll-mt-28 rounded-xl border border-border-subtle bg-surface p-6 shadow-card sm:p-8"
                >
                  <article aria-labelledby={stageHeadingId}>
                    <div className="flex flex-wrap items-center gap-3.5 border-b border-border-subtle pb-5">
                      <span
                        className="inline-flex size-10 items-center justify-center rounded-sm border border-brand-border bg-brand-tint font-mono text-sm font-extrabold text-brand-strong"
                        aria-hidden="true"
                      >
                        {String(stage.number).padStart(2, "0")}
                      </span>
                      <h3 id={stageHeadingId} className="ds-h3 m-0">
                        {stage.title}
                      </h3>
                    </div>

                    <dl className="mt-6 m-0 grid gap-6 lg:grid-cols-3">
                      <div className="rounded-lg border border-border-subtle bg-surface-muted p-4">
                        <dt className="m-0 font-mono text-[11px] font-bold tracking-wider text-brand-strong uppercase">
                          What we do
                        </dt>
                        <dd className="mt-2 m-0 text-sm leading-relaxed text-text-body">
                          {stage.whatWeDo}
                        </dd>
                      </div>
                      <div className="rounded-lg border border-border-subtle bg-surface-muted p-4">
                        <dt className="m-0 font-mono text-[11px] font-bold tracking-wider text-ink uppercase">
                          What we need from you
                        </dt>
                        <dd className="mt-2 m-0 text-sm leading-relaxed text-text-body">
                          {stage.whatWeNeed}
                        </dd>
                      </div>
                      <div className="rounded-lg border border-brand-border bg-brand-soft/40 p-4">
                        <dt className="m-0 font-mono text-[11px] font-bold tracking-wider text-success uppercase">
                          What you receive
                        </dt>
                        <dd className="mt-2 m-0 text-sm leading-relaxed text-ink">
                          {stage.whatYouReceive}
                        </dd>
                      </div>
                    </dl>
                  </article>
                </li>
              );
            })}
          </ol>
        </Container>
      </Section>

      {/* Collaboration, Dependencies & Acceptance */}
      <Section
        as="section"
        surface="light"
        id={`${idPrefix}collaboration`}
        aria-labelledby={`${idPrefix}collaboration-heading`}
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-border-subtle bg-surface p-7 shadow-card lg:col-span-7 sm:p-8">
              <p className="t-eyebrow mb-2">Working Rhythm</p>
              <h2 id={`${idPrefix}collaboration-heading`} className="ds-h2 m-0">
                {process.collaborationHeading}
              </h2>
              <div className="mt-5 space-y-4 text-text-body">
                {process.collaborationBody.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="m-0 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-xl border border-border-subtle bg-surface-muted p-6 shadow-soft">
                <h3
                  id={`${idPrefix}dependencies-heading`}
                  className="ds-h3 m-0"
                >
                  {process.dependenciesHeading}
                </h3>
                <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                  {process.dependenciesBody}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-muted p-6 shadow-soft">
                <h3 id={`${idPrefix}acceptance-heading`} className="ds-h3 m-0">
                  {process.acceptanceHeading}
                </h3>
                <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                  {process.acceptanceBody}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Preparation Checklist */}
      <Section
        as="section"
        surface="muted"
        id={`${idPrefix}prepare`}
        aria-labelledby={`${idPrefix}prepare-heading`}
      >
        <Container>
          <div className="rounded-xl border border-border-subtle bg-surface p-7 shadow-card sm:p-10">
            <SectionHeading
              level={2}
              visualLevel={2}
              id={`${idPrefix}prepare-heading`}
              eyebrow="Before You Enquire"
              description={process.prepareSupporting}
            >
              {process.prepareHeading}
            </SectionHeading>
            <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2">
              {process.prepareItems.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-muted p-4 text-sm text-text-body"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-ink"
                  >
                    ✓
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 m-0 text-xs text-text-muted">
              {process.prepareSensitiveNote}
            </p>
          </div>
        </Container>
      </Section>

      {/* FAQs */}
      <Section
        as="section"
        surface="light"
        id={`${idPrefix}faqs`}
        aria-labelledby={`${idPrefix}faqs-heading`}
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <SectionHeading
                level={2}
                visualLevel={2}
                id={`${idPrefix}faqs-heading`}
                eyebrow="Process FAQ"
              >
                {process.faqHeading}
              </SectionHeading>
            </div>
            <div className="space-y-3 lg:col-span-8">
              {process.faqs.map((faq) => (
                <FaqDisclosure
                  key={faq.id}
                  id={`${idPrefix}${faq.id}`}
                  question={faq.question}
                >
                  <p className="m-0">{faq.answer}</p>
                </FaqDisclosure>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {process.enquiryAction ? (
        <Section
          as="section"
          surface="dark"
          id={`${idPrefix}enquire`}
          aria-labelledby={`${idPrefix}enquire-heading`}
          className="bg-grid-pattern-dark"
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="t-eyebrow mb-3 text-brand-on-dark">Start Here</p>
              <h2
                id={`${idPrefix}enquire-heading`}
                className="ds-h2 m-0 text-text-inverse"
              >
                Ready to talk through a project?
              </h2>
              <p className="mt-4 m-0 text-base text-text-inverse-body">
                An early idea is enough to start. We reply with a clear next
                step — not a packaged price list on this page.
              </p>
              <p className="mt-8 m-0">
                <ButtonLink
                  href={process.enquiryAction.href}
                  variant="primary"
                  newTab={process.enquiryAction.href.startsWith("https://")}
                >
                  {process.enquiryAction.label}
                </ButtonLink>
              </p>
            </div>
          </Container>
        </Section>
      ) : null}
    </div>
  );
}
