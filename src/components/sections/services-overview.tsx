import { ServiceMark } from "@/components/sections/service-mark";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { PublicServicesOverview } from "@/content/services-overview";
import { cn } from "@/lib/cn";

export type ServicesOverviewProps = {
  overview: PublicServicesOverview;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
  showBreadcrumb?: boolean;
};

/**
 * Modern SEYVIXA-style enterprise Services overview page.
 */
export function ServicesOverview({
  overview,
  headingLevel = 1,
  idPrefix = "",
  className,
  showBreadcrumb = true,
}: ServicesOverviewProps) {
  const headingId = `${idPrefix}${overview.id}-heading`;
  const NeedsHeadingTag = headingLevel === 1 ? "h2" : "h3";
  const RowHeadingTag = headingLevel === 1 ? "h2" : "h3";
  const SubHeadingTag = headingLevel === 1 ? "h3" : "h4";

  return (
    <div className={cn(className)}>
      {/* Hero Banner */}
      <Section
        as="section"
        surface="light"
        aria-labelledby={headingId}
        className="bg-grid-pattern pb-section"
      >
        <Container>
          {showBreadcrumb ? (
            <PageBreadcrumb
              className="mb-8"
              items={[{ label: "Home", href: "/" }, { label: "Services" }]}
            />
          ) : null}

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              level={headingLevel}
              visualLevel={1}
              id={headingId}
              eyebrow="Studio Capabilities"
              description={overview.supporting}
            >
              {overview.heading}
            </SectionHeading>

            {overview.enquiryAction ? (
              <div className="shrink-0">
                <ButtonLink
                  href={overview.enquiryAction.href}
                  variant="primary"
                  newTab={overview.enquiryAction.href.startsWith("https://")}
                >
                  {overview.enquiryAction.label}
                </ButtonLink>
              </div>
            ) : null}
          </div>
        </Container>
      </Section>

      {/* Business Needs 2x2 Bento Grid */}
      {overview.needs.length > 0 ? (
        <Section
          as="section"
          surface="muted"
          aria-labelledby={`${idPrefix}needs-heading`}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={`${idPrefix}needs-heading`}
              eyebrow="Start From Outcome"
              description={overview.needsSupporting}
              align="center"
            >
              {overview.needsHeading}
            </SectionHeading>

            <ul className="mt-12 grid list-none gap-6 p-0 sm:grid-cols-2">
              {overview.needs.map((need, index) => (
                <li
                  key={need.id}
                  id={`${idPrefix}${need.id}`}
                  className="ds-transition flex min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-surface p-7 shadow-card hover:border-brand-border-hover"
                >
                  <div>
                    <span className="t-eyebrow">
                      Business Need 0{index + 1}
                    </span>
                    <NeedsHeadingTag className="ds-h3 mt-2.5 m-0">
                      {need.title}
                    </NeedsHeadingTag>
                    <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                      {need.explanation}
                    </p>
                  </div>

                  {need.serviceAnchors.length > 0 ? (
                    <ul className="mt-5 flex list-none flex-wrap gap-2 border-t border-border-subtle pt-4 p-0">
                      {need.serviceAnchors.map((anchor) => (
                        <li key={anchor.id}>
                          <a
                            href={`#${idPrefix}${anchor.anchorId}`}
                            className="ds-transition inline-flex items-center gap-1 rounded-full border border-brand-border bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-strong no-underline hover:bg-brand hover:text-ink"
                          >
                            <span>{anchor.title}</span>
                            <span aria-hidden="true">↓</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* 6 Specialized Service Capability Cards (SEYVIXA AiCapabilitiesSection style) */}
      {overview.services.length > 0 ? (
        <Section
          as="section"
          surface="light"
          aria-labelledby={`${idPrefix}services-list-heading`}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={`${idPrefix}services-list-heading`}
              eyebrow="Six Core Services"
              description="Each engagement is scoped around your practical workflow, roles, and agreed deliverables."
              align="center"
            >
              Service groups
            </SectionHeading>

            <ul className="mt-12 grid list-none grid-cols-1 gap-7 p-0 md:grid-cols-2 lg:grid-cols-3">
              {overview.services.map((service, index) => {
                const titleId = `${idPrefix}${service.anchorId}-title`;

                return (
                  <li
                    key={service.id}
                    id={`${idPrefix}${service.anchorId}`}
                    className="min-w-0 flex scroll-mt-[6.5rem]"
                  >
                    <article
                      aria-labelledby={titleId}
                      className="ds-transition flex w-full flex-col justify-between rounded-xl border border-border-subtle bg-surface p-7 shadow-card hover:border-brand-border-hover"
                    >
                      <div className="flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-3">
                          <ServiceMark slug={service.slug} />
                          <span className="rounded-full border border-border-subtle bg-surface-muted px-3 py-1 font-mono text-xs font-semibold text-text-muted">
                            0{index + 1}
                          </span>
                        </div>

                        <div>
                          <RowHeadingTag id={titleId} className="ds-h3 m-0">
                            {service.title}
                          </RowHeadingTag>
                          <p className="mt-2 m-0 text-sm leading-relaxed text-text-body">
                            {service.outcome}
                          </p>
                        </div>

                        {service.whoItSuits ? (
                          <div className="rounded-md border border-border-subtle bg-surface-muted p-3.5 text-xs leading-relaxed text-text-body">
                            <span className="font-mono text-[10px] font-bold tracking-wider text-brand-strong uppercase block mb-1">
                              Who it helps
                            </span>
                            {service.whoItSuits}
                          </div>
                        ) : null}

                        {service.deliverables.length > 0 ? (
                          <div className="border-t border-border-subtle pt-4">
                            <SubHeadingTag className="m-0 font-mono text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                              Representative deliverables
                            </SubHeadingTag>
                            <ul className="mt-3 list-none space-y-2.5 p-0 text-sm text-ink">
                              {service.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-0.5 text-sm font-bold text-success-vivid"
                                  >
                                    ✓
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </div>

                      {service.detailAction ? (
                        <div className="mt-6 border-t border-border-subtle pt-5">
                          <ButtonLink
                            href={service.detailAction.href}
                            variant="secondary"
                            size="compact"
                            className="w-full"
                            newTab={service.detailAction.href.startsWith(
                              "https://",
                            )}
                          >
                            {service.detailAction.label}
                          </ButtonLink>
                        </div>
                      ) : null}
                    </article>
                  </li>
                );
              })}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Decision Guidance Bento Cards */}
      {overview.notSureItems.length > 0 ? (
        <Section
          as="section"
          surface="muted"
          aria-labelledby={`${idPrefix}not-sure-heading`}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={`${idPrefix}not-sure-heading`}
              eyebrow="Decision Guide"
              description={overview.notSureBody}
            >
              {overview.notSureHeading}
            </SectionHeading>
            <ul className="mt-10 grid list-none gap-6 p-0 md:grid-cols-2">
              {overview.notSureItems.map((item) => (
                <li
                  key={item.id}
                  className="min-w-0 rounded-xl border border-border-subtle bg-surface p-6 shadow-soft"
                >
                  <p className="m-0 text-base font-bold text-ink">
                    {item.situation}
                  </p>
                  <p className="mt-2.5 m-0 text-sm leading-relaxed text-text-body">
                    {item.guidance}
                  </p>
                  {item.serviceLabels.length > 0 ? (
                    <p className="mt-4 m-0 border-t border-border-subtle pt-3 font-mono text-xs text-brand-strong">
                      Related: {item.serviceLabels.join(" · ")}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {overview.delivery ? (
        <Section
          as="section"
          surface="light"
          aria-labelledby={`${idPrefix}delivery-heading`}
        >
          <Container>
            <div className="rounded-xl border border-border-subtle bg-surface-muted p-8 shadow-soft sm:p-10">
              <SectionHeading
                level={headingLevel === 1 ? 2 : 3}
                visualLevel={2}
                id={`${idPrefix}delivery-heading`}
                eyebrow="Engagement Model"
                description={overview.delivery.body}
              >
                {overview.delivery.heading}
              </SectionHeading>
            </div>
          </Container>
        </Section>
      ) : null}

      {overview.work ? (
        <Section
          as="section"
          surface="muted"
          aria-labelledby={`${idPrefix}work-heading`}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={`${idPrefix}work-heading`}
              eyebrow="Portfolio Evidence"
              description={overview.work.supporting}
            >
              {overview.work.heading}
            </SectionHeading>
            <ul className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {overview.work.items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-border-subtle bg-surface p-5 shadow-soft"
                >
                  {item.href ? (
                    <TextLink href={item.href}>{item.title}</TextLink>
                  ) : (
                    <span className="font-semibold text-ink">{item.title}</span>
                  )}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Dark Enterprise Closing CTA */}
      {overview.finalAction ? (
        <Section
          as="section"
          surface="dark"
          aria-labelledby={`${idPrefix}final-cta-heading`}
          className="bg-grid-pattern-dark"
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading
                level={headingLevel === 1 ? 2 : 3}
                visualLevel={2}
                id={`${idPrefix}final-cta-heading`}
                eyebrow="Next Step"
                tone="inverse"
                align="center"
                description="Tell us what you need. Scope, timing, and commercial terms are agreed for your project."
              >
                Ready to talk about a project?
              </SectionHeading>
              <p className="mt-8 m-0">
                <ButtonLink
                  href={overview.finalAction.href}
                  variant="primary"
                  newTab={overview.finalAction.href.startsWith("https://")}
                >
                  {overview.finalAction.label}
                </ButtonLink>
              </p>
              {(overview.finalAction.href.startsWith("mailto:") ||
                overview.finalAction.href.startsWith("https://wa.me/")) && (
                <p className="mt-4 m-0 text-xs text-text-inverse-muted">
                  Opening email or WhatsApp starts a conversation. It does not
                  submit an enquiry form or book a meeting.
                </p>
              )}
            </div>
          </Container>
        </Section>
      ) : null}
    </div>
  );
}
