import type { ReactNode } from "react";
import { TrackedButtonLink } from "@/components/observability/tracked-button-link";
import { Container } from "@/components/ui/container";
import { FaqDisclosure } from "@/components/ui/faq-disclosure";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { PublicContactPage } from "@/server/contact";
import { cn } from "@/lib/cn";

export type ContactPageProps = {
  contact: PublicContactPage;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
  showBreadcrumb?: boolean;
  /** Optional form slot — public route must pass null until submission-ready. */
  formSlot?: ReactNode;
};

/**
 * Modern SEYVIXA-style enterprise Contact page composition. Server Component.
 * Actions resolve to external channels only — never back to /contact.
 */
export function ContactPage({
  contact,
  headingLevel = 1,
  idPrefix = "",
  className,
  showBreadcrumb = true,
  formSlot = null,
}: ContactPageProps) {
  const headingId = `${idPrefix}contact-heading`;

  return (
    <div className={cn(className)}>
      <Section
        as="section"
        surface="light"
        id={`${idPrefix}contact-intro`}
        aria-labelledby={headingId}
        className="bg-grid-pattern"
      >
        <Container>
          {showBreadcrumb ? (
            <PageBreadcrumb
              className="mb-8"
              items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
            />
          ) : null}

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <SectionHeading
                level={headingLevel}
                visualLevel={1}
                id={headingId}
                eyebrow="Start A Project"
                description={contact.introduction}
              >
                {contact.heroTitle}
              </SectionHeading>

              {contact.serviceContext ? (
                <p className="mt-5 m-0 inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-soft px-3.5 py-1.5 font-mono text-xs font-semibold text-brand-strong">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-brand"
                  />
                  <span>Interested in {contact.serviceContext.title}</span>
                </p>
              ) : null}
            </div>

            <div
              className="min-w-0 rounded-xl border border-border-subtle bg-surface p-6 shadow-card sm:p-8 lg:col-span-6"
              id={`${idPrefix}contact-methods`}
            >
              <p className="t-eyebrow mb-2">Direct Channels</p>
              <h2 className="ds-h3 m-0">{contact.methodsHeading}</h2>
              <p className="mt-2.5 m-0 text-sm leading-relaxed text-text-body">
                {contact.methodsSupporting}
              </p>

              {contact.methods.length > 0 ? (
                <ul className="mt-6 list-none space-y-4 p-0">
                  {contact.methods.map((method) => (
                    <li
                      key={method.id}
                      className="min-w-0 rounded-lg border border-border-subtle bg-surface-muted p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="m-0 font-mono text-xs font-bold tracking-wider text-ink uppercase">
                          {method.label}
                        </p>
                        <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] font-semibold text-success">
                          Confirmed Channel
                        </span>
                      </div>
                      <p className="mt-2 m-0 break-words text-sm text-text-body">
                        {method.detail}
                      </p>
                      <p className="mt-4 m-0">
                        <TrackedButtonLink
                          href={method.href}
                          variant={
                            method.kind === "email" ? "primary" : "secondary"
                          }
                          size="compact"
                          newTab={method.href.startsWith("https://")}
                          className="w-full sm:w-auto"
                          event={{
                            name: "contact_alternative_clicked",
                            routePath: "/contact",
                            properties: {
                              routeTemplate: "/contact",
                              placement: "contact",
                              outcome: "alternative",
                              channel:
                                method.kind === "email" ||
                                method.kind === "whatsapp" ||
                                method.kind === "phone"
                                  ? method.kind
                                  : undefined,
                            },
                          }}
                        >
                          {method.actionLabel}
                        </TrackedButtonLink>
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 m-0 rounded-lg border border-border-subtle bg-surface-muted p-4 text-sm text-text-body">
                  Direct contact channels are not confirmed yet. Check back
                  shortly, or use the local gallery while channels are prepared.
                </p>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* Preparation, Next Steps & Data Use Bento Grid */}
      {(contact.includeItems.length > 0 ||
        Boolean(contact.nextStepsBody) ||
        Boolean(contact.dataUseNotice)) && (
        <Section
          as="section"
          surface="muted"
          id={`${idPrefix}contact-include`}
          aria-labelledby={`${idPrefix}contact-include-heading`}
        >
          <Container>
            <div className="grid gap-8 lg:grid-cols-12">
              {contact.includeItems.length > 0 ? (
                <div className="rounded-xl border border-border-subtle bg-surface p-7 shadow-card sm:p-8 lg:col-span-7">
                  <p className="t-eyebrow mb-2">Helpful Context</p>
                  <h2
                    id={`${idPrefix}contact-include-heading`}
                    className="ds-h2 m-0"
                  >
                    {contact.includeHeading}
                  </h2>
                  <ul className="mt-6 list-none space-y-3 p-0 text-sm text-text-body">
                    {contact.includeItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-start gap-3 rounded-md border border-border-subtle bg-surface-muted p-3.5"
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
                </div>
              ) : null}

              <div className="flex flex-col gap-6 lg:col-span-5">
                {contact.nextStepsBody ? (
                  <div
                    id={`${idPrefix}contact-next`}
                    aria-labelledby={`${idPrefix}contact-next-heading`}
                    className="rounded-xl border border-border-subtle bg-surface p-7 shadow-soft"
                  >
                    <p className="t-eyebrow mb-2">Response Flow</p>
                    <h2
                      id={`${idPrefix}contact-next-heading`}
                      className="ds-h3 m-0"
                    >
                      {contact.nextStepsHeading}
                    </h2>
                    <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                      {contact.nextStepsBody}
                    </p>
                  </div>
                ) : null}

                {contact.dataUseNotice ? (
                  <div
                    id={`${idPrefix}contact-data`}
                    aria-labelledby={`${idPrefix}contact-data-heading`}
                    className="rounded-xl border border-border-subtle bg-surface p-7 shadow-soft"
                  >
                    <p className="t-eyebrow mb-2">Privacy &amp; Safety</p>
                    <h2
                      id={`${idPrefix}contact-data-heading`}
                      className="ds-h3 m-0"
                    >
                      {contact.dataUseHeading}
                    </h2>
                    <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                      {contact.dataUseNotice}
                    </p>
                    {contact.privacyHref ? (
                      <p className="mt-3 m-0 text-sm">
                        <TextLink href={contact.privacyHref}>
                          Read Privacy policy →
                        </TextLink>
                      </p>
                    ) : null}
                    {contact.sensitiveNote ? (
                      <p className="mt-3 m-0 border-t border-border-subtle pt-3 text-xs text-text-muted">
                        {contact.sensitiveNote}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {contact.faqs.length > 0 ? (
        <Section
          as="section"
          surface="light"
          id={`${idPrefix}contact-faqs`}
          aria-labelledby={`${idPrefix}contact-faqs-heading`}
        >
          <Container>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4 lg:sticky lg:top-28">
                <SectionHeading
                  level={2}
                  visualLevel={2}
                  id={`${idPrefix}contact-faqs-heading`}
                  eyebrow="Enquiry FAQ"
                >
                  {contact.faqHeading}
                </SectionHeading>
              </div>
              <div className="space-y-3 lg:col-span-8">
                {contact.faqs.map((faq) => (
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
      ) : null}

      {formSlot && contact.formSubmissionReady ? (
        <Section
          as="section"
          surface="muted"
          id={`${idPrefix}contact-form`}
          aria-labelledby={`${idPrefix}contact-form-heading`}
        >
          <Container width="reading">
            <div className="rounded-xl border border-border-subtle bg-surface p-7 shadow-card sm:p-10">
              <p className="t-eyebrow mb-2">Structured Brief</p>
              <h2 id={`${idPrefix}contact-form-heading`} className="ds-h2 m-0">
                Project enquiry form
              </h2>
              <div className="mt-8">{formSlot}</div>
            </div>
          </Container>
        </Section>
      ) : null}
    </div>
  );
}
