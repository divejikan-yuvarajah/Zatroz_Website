import { ProjectCard } from "@/components/sections/project-card";
import {
  WorkFilters,
  WorkPagination,
} from "@/components/sections/work-filters";
import { InlineUnavailableNotice } from "@/components/system/system-state";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { PageBreadcrumb } from "@/components/ui/page-breadcrumb";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { PublicCta } from "@/content/home";
import { WORK_STATUS_LABELS } from "@/content/projects";
import type { PublicProjectListResult } from "@/lib/public-projects";
import type { WorkStatus } from "@/types/content";
import { cn } from "@/lib/cn";

export type WorkPageProps = {
  list: PublicProjectListResult;
  enquiryAction: PublicCta | null;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
  showBreadcrumb?: boolean;
};

function describeFilters(list: PublicProjectListResult): string {
  const parts: string[] = [];
  if (list.filters.service) {
    const match = list.availableServices.find(
      (service) => service.slug === list.filters.service,
    );
    parts.push(match?.title ?? list.filters.service);
  }
  if (list.filters.status) {
    parts.push(WORK_STATUS_LABELS[list.filters.status as WorkStatus]);
  }
  return parts.join(" · ");
}

/**
 * Public Work listing. Honest empty and no-match states; no invented portfolio.
 */
export function WorkPage({
  list,
  enquiryAction,
  headingLevel = 1,
  idPrefix = "",
  className,
  showBreadcrumb = true,
}: WorkPageProps) {
  const headingId = `${idPrefix}work-heading`;
  const catalogueUnavailable = list.availability === "unavailable";
  const eligibleUniverseEmpty =
    !catalogueUnavailable &&
    list.availableServices.length === 0 &&
    list.availableStatuses.length === 0 &&
    list.total === 0;
  const noMatches =
    !catalogueUnavailable &&
    !eligibleUniverseEmpty &&
    list.total === 0 &&
    (Boolean(list.filters.service) || Boolean(list.filters.status));
  const filterLabel = describeFilters(list);
  const showResults =
    !catalogueUnavailable && !eligibleUniverseEmpty && !noMatches;

  return (
    <div className={cn(className)}>
      <Section
        as="section"
        surface="light"
        id={`${idPrefix}work`}
        aria-labelledby={headingId}
        className="bg-grid-pattern"
      >
        <Container>
          {showBreadcrumb ? (
            <PageBreadcrumb
              className="mb-8"
              items={[{ label: "Home", href: "/" }, { label: "Work" }]}
            />
          ) : null}

          <SectionHeading
            level={headingLevel}
            visualLevel={1}
            id={headingId}
            eyebrow="Portfolio & Evidence"
            description="Examples of digital work from Zatroz and credited founders — published only when details are approved. This is not a client logo wall."
          >
            Selected work
          </SectionHeading>

          {catalogueUnavailable ? <InlineUnavailableNotice /> : null}

          {!catalogueUnavailable && !eligibleUniverseEmpty ? (
            <WorkFilters list={list} />
          ) : null}

          {eligibleUniverseEmpty ? (
            <div className="mt-10 max-w-2xl rounded-xl border border-border-subtle bg-surface p-8 shadow-card">
              <p className="t-eyebrow m-0">Catalogue Status</p>
              <p className="mt-3 m-0 text-base leading-relaxed text-text-body">
                Public project details are being prepared. When approved stories
                are ready, they will appear here with accurate labels — not
                invented case studies or logos.
              </p>
              {enquiryAction ? (
                <p className="mt-6 m-0">
                  <ButtonLink
                    href={enquiryAction.href}
                    variant="primary"
                    newTab={enquiryAction.href.startsWith("https://")}
                  >
                    {enquiryAction.label}
                  </ButtonLink>
                </p>
              ) : null}
            </div>
          ) : null}

          {noMatches ? (
            <div
              className="mt-10 max-w-xl rounded-xl border border-border-subtle bg-surface p-7 shadow-soft"
              role="status"
            >
              <p className="m-0 font-medium text-ink">
                No published projects match
                {filterLabel ? ` “${filterLabel}”` : " the selected filters"}.
              </p>
              <p className="mt-4 m-0 text-sm">
                <TextLink href="/work">Clear filters</TextLink>
              </p>
            </div>
          ) : null}

          {showResults ? (
            <>
              <p
                className="mt-8 m-0 font-mono text-xs font-medium text-text-muted uppercase"
                aria-live="polite"
              >
                {list.total === 1
                  ? "1 published project"
                  : `${list.total} published projects`}
                {list.filters.service || list.filters.status
                  ? " matching these filters"
                  : ""}
              </p>

              <ul className="mt-6 grid list-none gap-7 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {list.items.map((project) => (
                  <li key={project.id} className="min-w-0">
                    <ProjectCard
                      project={project}
                      headingLevel={headingLevel === 1 ? 2 : 3}
                      idPrefix={idPrefix}
                    />
                  </li>
                ))}
              </ul>

              <WorkPagination list={list} />
            </>
          ) : null}
        </Container>
      </Section>

      {!catalogueUnavailable && !eligibleUniverseEmpty && enquiryAction ? (
        <Section
          as="section"
          surface="dark"
          aria-labelledby={`${idPrefix}work-cta-heading`}
          className="bg-grid-pattern-dark"
        >
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="t-eyebrow mb-3 text-brand-on-dark">
                Start A Project
              </p>
              <h2
                id={`${idPrefix}work-cta-heading`}
                className="ds-h2 m-0 text-text-inverse"
              >
                Discuss a similar project
              </h2>
              <p className="mt-4 m-0 text-base text-text-inverse-body">
                Tell us what you need to accomplish. We reply with a clear next
                step — not a packaged price list on this page.
              </p>
              <p className="mt-8 m-0">
                <ButtonLink
                  href={enquiryAction.href}
                  variant="primary"
                  newTab={enquiryAction.href.startsWith("https://")}
                >
                  {enquiryAction.label}
                </ButtonLink>
              </p>
            </div>
          </Container>
        </Section>
      ) : null}
    </div>
  );
}
