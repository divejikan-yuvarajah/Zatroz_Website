import { FaqDisclosure } from "@/components/ui/faq-disclosure";
import { TrackedButtonLink } from "@/components/observability/tracked-button-link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import {
  ServiceHeroBrowserVisual,
  ServiceHeroDevicePairVisual,
  ServiceHeroModulesLinkVisual,
  ServiceHeroOpsSummaryVisual,
  ServiceHeroReviewWorkflowVisual,
  ServiceHeroWireframeStackVisual,
} from "@/components/sections/service-browser-frame";
import { AiAutomationWorkflow } from "@/components/sections/ai-automation-workflow";
import { BusinessOpsPanel } from "@/components/sections/business-ops-panel";
import { CustomSoftwareGuide } from "@/components/sections/custom-software-guide";
import { UiUxFormStatesExample } from "@/components/sections/ui-ux-form-states-example";
import { WebMobileTaskComparison } from "@/components/sections/web-mobile-task-comparison";
import { WebsitesCatalogueComparison } from "@/components/sections/websites-catalogue-comparison";
import type { PublicServiceDetail } from "@/server/service-detail";
import { cn } from "@/lib/cn";

export type ServiceDetailPageProps = {
  detail: PublicServiceDetail;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
  showBreadcrumb?: boolean;
};

function sid(prefix: string, id: string): string {
  return `${prefix}${id}`;
}

/**
 * Modern SEYVIXA-style enterprise service detail template.
 * Server-rendered; optional sections omit empty headings.
 */
export function ServiceDetailPage({
  detail,
  headingLevel = 1,
  idPrefix = "",
  className,
  showBreadcrumb = true,
}: ServiceDetailPageProps) {
  const heroId = sid(idPrefix, "hero");
  const headingId = sid(idPrefix, "hero-heading");
  const showContents = detail.sectionIds.length > 4;

  return (
    <div className={cn(className)}>
      {/* Split Enterprise Hero */}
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
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: detail.serviceTitle },
              ]}
            />
          ) : null}

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <SectionHeading
                level={headingLevel}
                visualLevel={1}
                id={headingId}
                eyebrow={detail.serviceTitle}
                description={detail.introduction}
              >
                {detail.heroTitle}
              </SectionHeading>
              {detail.enquiryAction ? (
                <p className="mt-8 m-0">
                  <ButtonLink
                    href={detail.enquiryAction.href}
                    variant="primary"
                    newTab={detail.enquiryAction.href.startsWith("https://")}
                  >
                    {detail.enquiryAction.label}
                  </ButtonLink>
                </p>
              ) : null}
            </div>

            <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
              <div className="rounded-xl border border-border-subtle bg-surface-muted p-5 shadow-card">
                {detail.heroVisual === "browser-frame" ? (
                  <ServiceHeroBrowserVisual />
                ) : null}
                {detail.heroVisual === "device-pair" ? (
                  <ServiceHeroDevicePairVisual />
                ) : null}
                {detail.heroVisual === "ops-summary" ? (
                  <ServiceHeroOpsSummaryVisual />
                ) : null}
                {detail.heroVisual === "review-workflow" ? (
                  <ServiceHeroReviewWorkflowVisual />
                ) : null}
                {detail.heroVisual === "modules-link" ? (
                  <ServiceHeroModulesLinkVisual />
                ) : null}
                {detail.heroVisual === "wireframe-stack" ? (
                  <ServiceHeroWireframeStackVisual />
                ) : null}
              </div>

              {showContents ? (
                <nav
                  aria-label="On this page"
                  className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5 text-sm shadow-soft"
                >
                  <p className="m-0 font-mono text-xs font-bold tracking-wider text-ink uppercase">
                    On this page
                  </p>
                  <ol className="mt-3 flex list-none flex-wrap gap-2 p-0">
                    {detail.sectionIds
                      .filter((id) => id !== "hero" && id !== "enquire")
                      .map((id) => (
                        <li key={id}>
                          <a
                            href={`#${sid(idPrefix, id)}`}
                            className="ds-transition inline-flex rounded-full border border-border-subtle bg-surface-muted px-3 py-1 text-xs font-medium text-ink no-underline hover:border-brand-border hover:bg-brand-soft hover:text-brand-strong"
                          >
                            {sectionLabel(id)}
                          </a>
                        </li>
                      ))}
                  </ol>
                </nav>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      {/* Audience & Problems Side-by-Side Bento Cards */}
      {(detail.audienceItems.length > 0 || detail.problemItems.length > 0) && (
        <Section
          as="section"
          surface="muted"
          id={sid(idPrefix, "who-it-suits")}
          aria-labelledby={sid(idPrefix, "who-it-suits-heading")}
        >
          <Container>
            <div className="grid gap-8 lg:grid-cols-2">
              {detail.audienceItems.length > 0 ? (
                <div className="rounded-xl border border-border-subtle bg-surface p-7 shadow-card">
                  <SectionHeading
                    level={headingLevel === 1 ? 2 : 3}
                    visualLevel={3}
                    id={sid(idPrefix, "who-it-suits-heading")}
                    eyebrow="Fit & Context"
                  >
                    Who it suits
                  </SectionHeading>
                  <ul className="mt-5 list-none space-y-3 p-0 text-sm text-text-body">
                    {detail.audienceItems.map((item) => (
                      <li key={item.id} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand-strong"
                        >
                          ✓
                        </span>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {detail.problemItems.length > 0 ? (
                <div className="rounded-xl border border-border-subtle bg-surface p-7 shadow-card">
                  <p className="t-eyebrow mb-2">Challenges Addressed</p>
                  <h3
                    className="ds-h3 m-0"
                    id={
                      detail.audienceItems.length === 0
                        ? sid(idPrefix, "who-it-suits-heading")
                        : sid(idPrefix, "problems-heading")
                    }
                  >
                    Problems we help with
                  </h3>
                  <ul className="mt-5 list-none space-y-3 p-0 text-sm text-text-body">
                    {detail.problemItems.map((item) => (
                      <li key={item.id} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                        />
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Container>
        </Section>
      )}

      {/* Scope Options Bento Cards */}
      {detail.scopeOptions.length > 0 ? (
        <Section
          as="section"
          surface="light"
          id={sid(idPrefix, "scope-options")}
          aria-labelledby={sid(idPrefix, "scope-options-heading")}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={sid(idPrefix, "scope-options-heading")}
              eyebrow="Scoping Flexibility"
              description="These are scoping options for discussion — not fixed packages. Exact inclusions are agreed in the proposal."
            >
              Scope options
            </SectionHeading>
            <ul className="mt-10 grid list-none gap-6 p-0 lg:grid-cols-2">
              {detail.scopeOptions.map((option, index) => (
                <li
                  key={option.id}
                  className="ds-transition flex min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-surface p-7 shadow-card hover:border-brand-border-hover"
                >
                  <div>
                    <span className="t-eyebrow">Option 0{index + 1}</span>
                    <h3 className="ds-h3 mt-2 m-0">{option.title}</h3>
                    <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                      {option.purpose}
                    </p>
                    {option.examples.length > 0 ? (
                      <ul className="mt-4 list-none space-y-2 p-0 text-sm text-text-body">
                        {option.examples.map((example) => (
                          <li key={example} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 font-bold text-success-vivid"
                            >
                              ✓
                            </span>
                            <span>{example}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                  <p className="mt-5 m-0 rounded-md border border-border-subtle bg-surface-muted p-3 text-xs leading-relaxed text-text-muted">
                    <span className="font-bold text-ink">Not automatic: </span>
                    {option.notIncluded}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Deliverable Groups */}
      {detail.deliverableGroups.length > 0 ? (
        <Section
          as="section"
          surface="muted"
          id={sid(idPrefix, "deliverables")}
          aria-labelledby={sid(idPrefix, "deliverables-heading")}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={sid(idPrefix, "deliverables-heading")}
              eyebrow="Tangible Outputs"
            >
              What you may receive
            </SectionHeading>
            <ul className="mt-10 grid list-none gap-6 p-0 lg:grid-cols-2">
              {detail.deliverableGroups.map((group) => (
                <li
                  key={group.id}
                  className="min-w-0 rounded-xl border border-border-subtle bg-surface p-7 shadow-soft"
                >
                  <h3 className="m-0 text-base font-bold text-ink">
                    {group.title}
                  </h3>
                  <ul className="mt-4 list-none space-y-2.5 p-0 text-sm text-text-body">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-bold text-success-vivid"
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Illustrative Studio Showcase Example */}
      {detail.illustrativeExample ? (
        <Section
          as="section"
          surface="light"
          id={sid(idPrefix, "example")}
          aria-labelledby={sid(idPrefix, "example-heading")}
        >
          <Container>
            <div className="rounded-xl border border-border-subtle bg-surface-muted p-6 shadow-card sm:p-8 lg:p-10">
              <SectionHeading
                level={headingLevel === 1 ? 2 : 3}
                visualLevel={2}
                id={sid(idPrefix, "example-heading")}
                eyebrow={detail.illustrativeExample.label}
                description={detail.illustrativeExample.description}
              >
                {detail.illustrativeExample.title}
              </SectionHeading>
              {detail.illustrativeExample.points.length > 0 ? (
                <ul className="mt-5 grid list-none gap-3 p-0 text-sm text-text-body sm:grid-cols-2">
                  {detail.illustrativeExample.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 rounded-md border border-border-subtle bg-surface p-3.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-bold text-brand-strong"
                      >
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {detail.illustrativeExample.visualVariant ===
              "websites-catalogue-comparison" ? (
                <WebsitesCatalogueComparison />
              ) : null}
              {detail.illustrativeExample.visualVariant ===
              "web-mobile-task-comparison" ? (
                <WebMobileTaskComparison />
              ) : null}
              {detail.illustrativeExample.visualVariant ===
              "business-ops-panel" ? (
                <BusinessOpsPanel />
              ) : null}
              {detail.illustrativeExample.visualVariant ===
              "ai-automation-workflow" ? (
                <AiAutomationWorkflow />
              ) : null}
              {detail.illustrativeExample.visualVariant ===
              "custom-software-guide" ? (
                <CustomSoftwareGuide />
              ) : null}
              {detail.illustrativeExample.visualVariant ===
              "ui-ux-form-states" ? (
                <UiUxFormStatesExample />
              ) : null}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Related Work */}
      {detail.relatedWork.length > 0 ? (
        <Section
          as="section"
          surface="muted"
          id={sid(idPrefix, "related-work")}
          aria-labelledby={sid(idPrefix, "related-work-heading")}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={sid(idPrefix, "related-work-heading")}
              eyebrow="Portfolio Evidence"
            >
              Related work
            </SectionHeading>
            <ul className="mt-8 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {detail.relatedWork.map((item) => (
                <li
                  key={item.id}
                  className="rounded-xl border border-border-subtle bg-surface p-6 shadow-soft"
                >
                  {item.href ? (
                    <TextLink href={item.href}>{item.title}</TextLink>
                  ) : (
                    <span className="font-bold text-ink">{item.title}</span>
                  )}
                  <span className="mt-2 block font-mono text-xs text-text-muted">
                    {item.workStatusLabel}
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Delivery Stages */}
      {detail.deliveryStages.length > 0 ? (
        <Section
          as="section"
          surface="light"
          id={sid(idPrefix, "delivery")}
          aria-labelledby={sid(idPrefix, "delivery-heading")}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={sid(idPrefix, "delivery-heading")}
              eyebrow="Execution Path"
            >
              How delivery usually works
            </SectionHeading>
            <ol className="mt-10 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {detail.deliveryStages.map((stage, index) => (
                <li
                  key={stage.id}
                  className="min-w-0 rounded-xl border border-border-subtle bg-surface p-6 shadow-soft"
                >
                  <span className="inline-flex size-8 items-center justify-center rounded-sm border border-brand-border bg-brand-tint font-mono text-xs font-bold text-brand-strong">
                    0{index + 1}
                  </span>
                  <h3 className="ds-h3 mt-4 m-0">{stage.title}</h3>
                  <p className="mt-2.5 m-0 text-sm leading-relaxed text-text-body">
                    {stage.description}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      ) : null}

      {/* Inputs & Boundaries */}
      {(detail.clientInputs.length > 0 ||
        detail.boundaries.length > 0 ||
        detail.recurringCostNotes.length > 0) && (
        <Section
          as="section"
          surface="muted"
          id={
            detail.clientInputs.length > 0
              ? sid(idPrefix, "inputs")
              : sid(idPrefix, "boundaries")
          }
          aria-labelledby={
            detail.clientInputs.length > 0
              ? sid(idPrefix, "inputs-heading")
              : sid(idPrefix, "boundaries-heading")
          }
        >
          <Container>
            <div className="grid gap-8 lg:grid-cols-2">
              {detail.clientInputs.length > 0 ? (
                <div className="rounded-xl border border-border-subtle bg-surface p-7 shadow-soft">
                  <SectionHeading
                    level={headingLevel === 1 ? 2 : 3}
                    visualLevel={3}
                    id={sid(idPrefix, "inputs-heading")}
                    eyebrow="Preparation"
                  >
                    What we need from you
                  </SectionHeading>
                  <ul className="mt-5 list-none space-y-2.5 p-0 text-sm text-text-body">
                    {detail.clientInputs.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-bold text-brand-strong"
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {(detail.boundaries.length > 0 ||
                detail.recurringCostNotes.length > 0) && (
                <div
                  id={
                    detail.clientInputs.length > 0
                      ? sid(idPrefix, "boundaries")
                      : undefined
                  }
                  className="scroll-mt-28 rounded-xl border border-border-subtle bg-surface p-7 shadow-soft"
                >
                  <SectionHeading
                    level={headingLevel === 1 ? 2 : 3}
                    visualLevel={3}
                    id={sid(idPrefix, "boundaries-heading")}
                    eyebrow="Honest Scope"
                  >
                    Boundaries and ongoing costs
                  </SectionHeading>
                  {detail.boundaries.length > 0 ? (
                    <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-text-body">
                      {detail.boundaries.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {detail.recurringCostNotes.length > 0 ? (
                    <ul className="mt-4 list-disc space-y-2 border-t border-border-subtle pt-4 pl-5 text-sm text-text-muted">
                      {detail.recurringCostNotes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              )}
            </div>
          </Container>
        </Section>
      )}

      {/* FAQs */}
      {detail.faqs.length > 0 ? (
        <Section
          as="section"
          surface="light"
          id={sid(idPrefix, "faqs")}
          aria-labelledby={sid(idPrefix, "faqs-heading")}
        >
          <Container>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <SectionHeading
                  level={headingLevel === 1 ? 2 : 3}
                  visualLevel={2}
                  id={sid(idPrefix, "faqs-heading")}
                  eyebrow="Service FAQ"
                >
                  Questions
                </SectionHeading>
              </div>
              <div className="space-y-3 lg:col-span-8">
                {detail.faqs.map((faq) => (
                  <FaqDisclosure
                    key={faq.id}
                    id={sid(idPrefix, faq.id)}
                    question={faq.question}
                  >
                    <p className="m-0 text-wrap">{faq.answer}</p>
                  </FaqDisclosure>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Related Services */}
      {detail.relatedServices.length > 0 ? (
        <Section
          as="section"
          surface="muted"
          id={sid(idPrefix, "related-services")}
          aria-labelledby={sid(idPrefix, "related-services-heading")}
        >
          <Container>
            <SectionHeading
              level={headingLevel === 1 ? 2 : 3}
              visualLevel={2}
              id={sid(idPrefix, "related-services-heading")}
              eyebrow="Adjacent Capabilities"
            >
              Related services
            </SectionHeading>
            <ul className="mt-8 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {detail.relatedServices.map((item) => (
                <li
                  key={item.id}
                  className="ds-transition min-w-0 rounded-xl border border-border-subtle bg-surface p-6 shadow-soft hover:border-brand-border-hover"
                >
                  {item.href ? (
                    <TextLink href={item.href}>{item.title} →</TextLink>
                  ) : (
                    <span className="font-bold text-ink">{item.title}</span>
                  )}
                  <p className="mt-2.5 m-0 text-sm leading-relaxed text-text-body">
                    {item.summary}
                  </p>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Dark Closing CTA */}
      {detail.enquiryAction ? (
        <Section
          as="section"
          surface="dark"
          id={sid(idPrefix, "enquire")}
          aria-labelledby={sid(idPrefix, "enquire-heading")}
          className="bg-grid-pattern-dark"
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading
                level={headingLevel === 1 ? 2 : 3}
                visualLevel={2}
                id={sid(idPrefix, "enquire-heading")}
                eyebrow="Start A Project"
                tone="inverse"
                align="center"
                description="Share the business need you want to improve. Exact scope is agreed after we understand your situation."
              >
                Next step
              </SectionHeading>
              <p className="mt-8 m-0">
                <TrackedButtonLink
                  href={detail.enquiryAction.href}
                  variant="primary"
                  newTab={detail.enquiryAction.href.startsWith("https://")}
                  event={{
                    name: "service_cta_clicked",
                    routePath: `/services/${detail.slug}`,
                    properties: {
                      serviceKey: detail.slug,
                      routeTemplate: "/services/[slug]",
                      placement: "service-detail",
                      outcome: "click",
                    },
                  }}
                >
                  {detail.enquiryAction.label}
                </TrackedButtonLink>
              </p>
              {(detail.enquiryAction.href.startsWith("mailto:") ||
                detail.enquiryAction.href.startsWith("https://wa.me/")) && (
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

function sectionLabel(id: string): string {
  switch (id) {
    case "who-it-suits":
      return "Who it suits";
    case "scope-options":
      return "Scope options";
    case "deliverables":
      return "Deliverables";
    case "example":
      return "Example";
    case "related-work":
      return "Related work";
    case "delivery":
      return "Delivery";
    case "inputs":
      return "Inputs";
    case "boundaries":
      return "Boundaries";
    case "faqs":
      return "Questions";
    case "related-services":
      return "Related services";
    default:
      return id;
  }
}
