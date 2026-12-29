import Image from "next/image";
import { ProjectCard } from "@/components/sections/project-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { PublicAboutPage } from "@/server/about";
import { cn } from "@/lib/cn";

export type AboutPageProps = {
  about: PublicAboutPage;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
  showBreadcrumb?: boolean;
};

/**
 * Modern SEYVIXA-style About Zatroz page composition. Server Component.
 * Omits empty optional founder profiles; evidence may be a text-only note.
 */
export function AboutPage({
  about,
  headingLevel = 1,
  idPrefix = "",
  className,
  showBreadcrumb = true,
}: AboutPageProps) {
  const heroId = `${idPrefix}about-hero`;
  const headingId = `${idPrefix}about-heading`;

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
              items={[{ label: "Home", href: "/" }, { label: "About" }]}
            />
          ) : null}

          <div className="max-w-reading">
            <SectionHeading
              level={headingLevel}
              visualLevel={1}
              id={headingId}
              eyebrow="About Zatroz"
              description={about.introduction}
            >
              {about.heroTitle}
            </SectionHeading>

            <div className="mt-8 flex flex-wrap gap-3">
              {about.enquiryAction ? (
                <ButtonLink
                  href={about.enquiryAction.href}
                  variant="primary"
                  newTab={about.enquiryAction.href.startsWith("https://")}
                >
                  {about.enquiryAction.label}
                </ButtonLink>
              ) : null}
              {about.workAction ? (
                <ButtonLink href={about.workAction.href} variant="secondary">
                  {about.workAction.label}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      {/* Company Story & Mission/Vision Bento Grid */}
      <Section
        as="section"
        surface="muted"
        id={`${idPrefix}company-story`}
        aria-labelledby={`${idPrefix}company-story-heading`}
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div
              className={cn(
                "rounded-xl border border-border-subtle bg-surface p-7 shadow-card sm:p-10",
                about.mission || about.vision
                  ? "lg:col-span-7"
                  : "lg:col-span-12",
              )}
            >
              <p className="t-eyebrow mb-2">Studio Narrative</p>
              <h2 id={`${idPrefix}company-story-heading`} className="ds-h2 m-0">
                Our story
              </h2>
              <div className="mt-5 space-y-4">
                {about.companyStory.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 48)}
                    className="m-0 leading-relaxed text-text-body"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {about.mission || about.vision ? (
              <div
                id={`${idPrefix}mission-vision`}
                aria-labelledby={`${idPrefix}mission-vision-heading`}
                className="flex flex-col gap-6 lg:col-span-5"
              >
                <h2
                  id={`${idPrefix}mission-vision-heading`}
                  className="sr-only"
                >
                  Mission and vision
                </h2>
                {about.mission ? (
                  <div className="flex-1 rounded-xl border border-brand-border bg-surface p-7 shadow-card">
                    <p className="t-eyebrow mb-2">01 · Purpose</p>
                    <h3 className="ds-h3 m-0">Mission</h3>
                    <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                      {about.mission.text}
                    </p>
                  </div>
                ) : null}
                {about.vision ? (
                  <div className="flex-1 rounded-xl border border-border-subtle bg-surface p-7 shadow-card">
                    <p className="t-eyebrow mb-2">02 · Direction</p>
                    <h3 className="ds-h3 m-0">Vision</h3>
                    <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                      {about.vision.text}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </Container>
      </Section>

      {/* Team */}
      <Section
        as="section"
        surface="light"
        id={`${idPrefix}team`}
        aria-labelledby={`${idPrefix}team-heading`}
      >
        <Container>
          <SectionHeading
            level={2}
            visualLevel={2}
            id={`${idPrefix}team-heading`}
            eyebrow="Direct Collaboration"
            description={about.teamSupporting}
          >
            {about.teamHeading}
          </SectionHeading>

          {about.founders.length > 0 ? (
            <ul
              className={cn(
                "mt-10 grid list-none gap-7 p-0",
                about.founders.length === 1
                  ? "max-w-md"
                  : "sm:grid-cols-2 lg:grid-cols-3",
              )}
            >
              {about.founders.map((person) => (
                <li key={person.id} className="min-w-0">
                  <article
                    aria-labelledby={`${idPrefix}${person.id}-name`}
                    className="ds-transition h-full rounded-xl border border-border-subtle bg-surface p-6 shadow-card hover:border-brand-border-hover"
                  >
                    {person.portrait ? (
                      <div className="mb-4 overflow-hidden rounded-lg border border-border-subtle bg-surface-muted">
                        <Image
                          src={person.portrait.src}
                          alt={person.portrait.alt}
                          width={person.portrait.width}
                          height={person.portrait.height}
                          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 20vw"
                          className="h-auto w-full object-cover object-top"
                          unoptimized={person.portrait.src
                            .toLowerCase()
                            .endsWith(".svg")}
                        />
                      </div>
                    ) : null}
                    <h3
                      id={`${idPrefix}${person.id}-name`}
                      className="ds-h3 m-0"
                    >
                      {person.displayName}
                    </h3>
                    <p className="mt-1 m-0 font-mono text-xs font-semibold text-brand-strong uppercase">
                      {person.role}
                    </p>
                    <p className="mt-3 m-0 text-sm leading-relaxed text-text-body">
                      {person.bio}
                    </p>
                    {person.links.length > 0 ? (
                      <ul className="mt-4 list-none space-y-2 border-t border-border-subtle pt-3 p-0 text-sm">
                        {person.links.map((link) => (
                          <li key={link.href}>
                            <TextLink href={link.href} newTab>
                              {link.label}
                            </TextLink>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </Section>

      {/* Values 2x2 Bento Grid */}
      <Section
        as="section"
        surface="muted"
        id={`${idPrefix}values`}
        aria-labelledby={`${idPrefix}values-heading`}
      >
        <Container>
          <SectionHeading
            level={2}
            visualLevel={2}
            id={`${idPrefix}values-heading`}
            eyebrow="Operating Standards"
            description={about.valuesSupporting}
          >
            {about.valuesHeading}
          </SectionHeading>
          <ul className="mt-10 grid list-none gap-6 p-0 sm:grid-cols-2">
            {about.values.map((value, index) => (
              <li
                key={value.id}
                className="ds-transition min-w-0 rounded-xl border border-border-subtle bg-surface p-7 shadow-card hover:border-brand-border-hover"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-sm border border-brand-border bg-brand-tint font-mono text-xs font-bold text-brand-strong">
                  0{index + 1}
                </span>
                <h3 className="ds-h3 mt-4 m-0">{value.title}</h3>
                <p className="mt-2.5 m-0 text-sm leading-relaxed text-text-body">
                  {value.behaviour}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Evidence & Direction */}
      <Section
        as="section"
        surface="light"
        id={`${idPrefix}evidence`}
        aria-labelledby={`${idPrefix}evidence-heading`}
      >
        <Container>
          <SectionHeading
            level={2}
            visualLevel={2}
            id={`${idPrefix}evidence-heading`}
            eyebrow="Verified Work"
            description={about.evidenceSupporting}
          >
            {about.evidenceHeading}
          </SectionHeading>

          {about.evidence.length > 0 ? (
            <ul className="mt-10 grid list-none gap-7 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {about.evidence.map((project) => (
                <li key={project.id}>
                  <ProjectCard
                    project={project}
                    headingLevel={3}
                    idPrefix={`${idPrefix}evidence-`}
                  />
                </li>
              ))}
            </ul>
          ) : about.workAction ? (
            <p className="mt-6 m-0">
              <TextLink href={about.workAction.href}>
                {about.workAction.label} →
              </TextLink>
            </p>
          ) : null}

          <div
            id={`${idPrefix}direction`}
            aria-labelledby={`${idPrefix}direction-heading`}
            className="mt-12 rounded-xl border border-border-subtle bg-surface-muted p-7 shadow-soft sm:p-9"
          >
            <p className="t-eyebrow mb-2">Studio Focus</p>
            <h2 id={`${idPrefix}direction-heading`} className="ds-h3 m-0">
              {about.directionHeading}
            </h2>
            <p className="mt-3 m-0 max-w-reading text-sm leading-relaxed text-text-body">
              {about.directionNote}
            </p>
          </div>
        </Container>
      </Section>

      {about.enquiryAction ? (
        <Section
          as="section"
          surface="dark"
          id={`${idPrefix}enquire`}
          aria-labelledby={`${idPrefix}enquire-heading`}
          className="bg-grid-pattern-dark"
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="t-eyebrow mb-3 text-brand-on-dark">Get Started</p>
              <h2
                id={`${idPrefix}enquire-heading`}
                className="ds-h2 m-0 text-text-inverse"
              >
                Work with us
              </h2>
              <p className="mt-4 m-0 text-base text-text-inverse-body">
                Tell us what you need to accomplish. We reply with a clear next
                step — not a packaged price list on this page.
              </p>
              <p className="mt-8 m-0">
                <ButtonLink
                  href={about.enquiryAction.href}
                  variant="primary"
                  newTab={about.enquiryAction.href.startsWith("https://")}
                >
                  {about.enquiryAction.label}
                </ButtonLink>
              </p>
            </div>
          </Container>
        </Section>
      ) : null}
    </div>
  );
}
