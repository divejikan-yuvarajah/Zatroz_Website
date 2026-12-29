import { BrandMark } from "@/components/layout/home-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import type { PublicHomeEvidence } from "@/server/home";
import { cn } from "@/lib/cn";

export type HomeEvidenceProps = {
  evidence: PublicHomeEvidence;
  /** Use 2 in the gallery so the page keeps a single H1. */
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
};

/**
 * SEYVIXA-inspired 5-column Connected Studio Loop + verified evidence cards.
 * Server-rendered; zero invented statistics, client counts, or logo walls.
 */
export function HomeEvidence({
  evidence,
  headingLevel = 2,
  idPrefix = "",
  className,
}: HomeEvidenceProps) {
  const headingId = `${idPrefix}${evidence.id}-heading`;
  const sectionId = `${idPrefix}${evidence.id}`;
  const itemCount = evidence.items.length;
  const listClass =
    itemCount >= 3
      ? "mt-12 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3"
      : itemCount === 2
        ? "mt-12 grid list-none gap-6 p-0 sm:grid-cols-2"
        : "mt-12 grid list-none gap-6 p-0";

  return (
    <Section
      as="section"
      surface="light"
      id={sectionId}
      aria-labelledby={headingId}
      className={cn(className)}
    >
      <Container>
        <SectionHeading
          level={headingLevel}
          visualLevel={2}
          id={headingId}
          eyebrow="Connected Delivery Loop"
          description={evidence.intro ?? undefined}
          align="center"
        >
          {evidence.heading}
        </SectionHeading>

        {/* SEYVIXA Signature 5-Column Architecture Diagram */}
        <div
          className="mt-12"
          role="region"
          aria-label="Zatroz delivery flow from business need to working software"
        >
          <p className="mb-3 text-center font-mono text-[11px] font-semibold tracking-[0.12em] text-text-muted uppercase">
            Zatroz Studio Architecture
          </p>

          <div className="mx-auto grid max-w-[1248px] grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(210px,256px)_minmax(44px,1fr)_minmax(320px,510px)_minmax(44px,1fr)_minmax(210px,256px)] lg:gap-0">
            {/* Column 1: Business Inputs */}
            <div className="flex flex-col justify-center gap-3">
              <p className="m-0 mb-1 text-center font-mono text-[11px] font-semibold tracking-[0.08em] text-text-muted uppercase">
                Business Needs
              </p>

              <div className="ds-transition flex min-h-[92px] flex-col justify-center rounded-md border border-border-subtle bg-surface p-4 shadow-soft hover:border-brand-border-hover">
                <span className="mb-1.5 text-brand-strong" aria-hidden="true">
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 9h18" />
                  </svg>
                </span>
                <strong className="text-sm font-bold text-ink">
                  Customer enquiries
                </strong>
                <span className="mt-0.5 text-xs text-text-muted">
                  Clearer websites, catalogues &amp; order paths
                </span>
              </div>

              <div className="ds-transition flex min-h-[92px] flex-col justify-center rounded-md border border-border-subtle bg-surface p-4 shadow-soft hover:border-brand-border-hover">
                <span className="mb-1.5 text-brand-strong" aria-hidden="true">
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
                  </svg>
                </span>
                <strong className="text-sm font-bold text-ink">
                  Daily team operations
                </strong>
                <span className="mt-0.5 text-xs text-text-muted">
                  Replacing scattered notes &amp; spreadsheets
                </span>
              </div>

              <div className="ds-transition flex min-h-[92px] flex-col justify-center rounded-md border border-border-subtle bg-surface p-4 shadow-soft hover:border-brand-border-hover">
                <span className="mb-1.5 text-brand-strong" aria-hidden="true">
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <circle cx="6" cy="12" r="2.5" />
                    <circle cx="18" cy="7" r="2.5" />
                    <circle cx="18" cy="17" r="2.5" />
                    <path d="M8.5 11L15.5 8M8.5 13l7 3" />
                  </svg>
                </span>
                <strong className="text-sm font-bold text-ink">
                  Repetitive tasks
                </strong>
                <span className="mt-0.5 text-xs text-text-muted">
                  Routine copying needing human checkpoints
                </span>
              </div>
            </div>

            {/* Column 2: Animated SVG Incoming Connectors */}
            <div
              className="hidden h-full w-full items-center justify-center px-1 lg:flex"
              aria-hidden="true"
            >
              <svg
                className="h-[236px] w-full overflow-visible pointer-events-none"
                viewBox="0 0 94 236"
                preserveAspectRatio="none"
              >
                <path
                  className="cube-connector-path"
                  d="M0 0.5H39.5A8 8 0 0 1 47.5 8.5V86.5A8 8 0 0 0 55.5 94.5H94"
                />
                <path className="cube-connector-path" d="M0 118.5H94" />
                <path
                  className="cube-connector-path"
                  d="M0 235.5H39.5A8 8 0 0 0 47.5 227.5V149.5A8 8 0 0 1 55.5 141.5H94"
                />
              </svg>
            </div>

            {/* Column 3: Center Dark Studio Loop Card */}
            <div className="bg-grid-pattern-dark relative flex min-h-[470px] w-full flex-col items-center justify-between overflow-hidden rounded-[24px] border border-border-inverse bg-ink text-text-inverse shadow-dark sm:h-[500px]">
              {/* Top Cutout Badge Plate */}
              <div className="relative -mt-px h-[46px] w-[186px] flex-none">
                <svg
                  className="h-full w-full"
                  viewBox="0 0 186 46"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M24 26.8V19.2C24 12.4794 24 9.11905 22.6921 6.55211C21.5416 4.29417 19.7058 2.4584 17.4479 1.30792C14.8809 0 11.5206 0 4.8 0H181.2C174.479 0 171.119 0 168.552 1.30792C166.294 2.4584 164.458 4.29417 163.308 6.55211C162 9.11905 162 12.4794 162 19.2V26.8C162 33.5206 162 36.8809 160.692 39.4479C159.542 41.7058 157.706 43.5416 155.448 44.6921C152.881 46 149.521 46 142.8 46H43.2C36.4794 46 33.1191 46 30.5521 44.6921C28.2942 43.5416 26.4584 41.7058 25.3079 39.4479C24 36.8809 24 33.5206 24 26.8Z"
                    fill="var(--canvas)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center gap-2 text-ink">
                  <BrandMark size="sm" />
                  <span className="text-sm font-extrabold tracking-[0.06em] uppercase">
                    Zatroz
                  </span>
                </div>
              </div>

              {/* Radial Loop Ring Stage */}
              <div className="relative flex min-h-0 w-full flex-1 items-center justify-center py-4">
                <div className="relative h-[300px] w-[300px] shrink-0 sm:w-[420px]">
                  <div className="cube-loop-ring" aria-hidden="true" />

                  {/* 4 Numbered Step Nodes */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-[calc(50%+105px)] items-center justify-center rounded-full border-2 border-ink bg-brand-on-dark text-sm font-extrabold text-ink shadow-soft"
                  >
                    1
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 flex size-10 translate-x-[calc(-50%+105px)] -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-brand-on-dark text-sm font-extrabold text-ink shadow-soft"
                  >
                    2
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 translate-y-[calc(-50%+105px)] items-center justify-center rounded-full border-2 border-ink bg-brand-on-dark text-sm font-extrabold text-ink shadow-soft"
                  >
                    3
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 flex size-10 -translate-x-[calc(50%+105px)] -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-brand-on-dark text-sm font-extrabold text-ink shadow-soft"
                  >
                    4
                  </span>

                  {/* 4 Stage Labels */}
                  <span className="absolute top-[calc(50%-148px)] left-1/2 w-40 -translate-x-1/2 text-center text-xs font-semibold tracking-tight text-white">
                    Understand scope
                  </span>
                  <span className="absolute top-1/2 left-[calc(50%+134px)] hidden w-24 -translate-y-1/2 text-left text-xs font-semibold leading-snug tracking-tight text-white sm:block">
                    Design &amp; prototype
                  </span>
                  <span className="absolute top-[calc(50%+132px)] left-1/2 w-44 -translate-x-1/2 text-center text-xs font-semibold tracking-tight text-white">
                    Build increments
                  </span>
                  <span className="absolute top-1/2 right-[calc(50%+134px)] hidden w-24 -translate-y-1/2 text-right text-xs font-semibold leading-snug tracking-tight text-white sm:block">
                    Launch &amp; handover
                  </span>

                  {/* Center Loop Title */}
                  <div className="absolute top-1/2 left-1/2 w-36 -translate-x-1/2 -translate-y-1/2 text-center text-base leading-tight font-semibold text-brand-on-dark">
                    Scoped <br /> studio loop
                  </div>
                </div>
              </div>

              {/* Bottom 3 White Capability Pills */}
              <div className="flex w-full flex-none gap-2 px-4 pb-5 sm:px-5">
                <span className="flex flex-1 items-center justify-center rounded-md bg-white px-2 py-2.5 text-center text-[11px] font-semibold leading-tight text-ink shadow-soft sm:text-xs">
                  Clear scope
                </span>
                <span className="flex flex-1 items-center justify-center rounded-md bg-white px-2 py-2.5 text-center text-[11px] font-semibold leading-tight text-ink shadow-soft sm:text-xs">
                  Visible progress
                </span>
                <span className="flex flex-1 items-center justify-center rounded-md bg-white px-2 py-2.5 text-center text-[11px] font-semibold leading-tight text-ink shadow-soft sm:text-xs">
                  Careful handover
                </span>
              </div>
            </div>

            {/* Column 4: Animated SVG Outgoing Connectors */}
            <div
              className="hidden h-full w-full items-center justify-center px-1 lg:flex"
              aria-hidden="true"
            >
              <svg
                className="h-[208px] w-full overflow-visible pointer-events-none"
                viewBox="0 0 94 208"
                preserveAspectRatio="none"
              >
                <path
                  className="cube-connector-path"
                  d="M0 92.5H40.5A6 6 0 0 0 46.5 86.5V6.5A6 6 0 0 1 52.5 0.5H94"
                />
                <path
                  className="cube-connector-path"
                  d="M0 115.5H40.5A6 6 0 0 1 46.5 121.5V201.5A6 6 0 0 0 52.5 207.5H94"
                />
              </svg>
            </div>

            {/* Column 5: Delivered Results */}
            <div className="flex flex-col justify-center gap-4">
              <p className="m-0 mb-1 text-center font-mono text-[11px] font-semibold tracking-[0.08em] text-text-muted uppercase">
                Delivered Value
              </p>

              <div className="flex flex-col">
                <span className="inline-flex h-7 w-[132px] items-center justify-center rounded-t-sm bg-[#dccbbb] px-2.5 font-mono text-[10px] font-bold tracking-wider text-ink uppercase">
                  For Customers
                </span>
                <div className="ds-transition flex min-h-[96px] flex-col justify-center rounded-tr-md rounded-b-md border border-border-subtle bg-surface p-4 shadow-soft hover:border-brand-border-hover">
                  <strong className="text-sm font-bold text-ink">
                    Clearer digital journeys
                  </strong>
                  <span className="mt-1 text-xs text-text-muted">
                    Websites, catalogues &amp; usable first applications
                  </span>
                </div>
              </div>

              <div className="flex flex-col">
                <span className="inline-flex h-7 w-[132px] items-center justify-center rounded-t-sm bg-brand-on-dark px-2.5 font-mono text-[10px] font-bold tracking-wider text-ink uppercase">
                  For Your Team
                </span>
                <div className="ds-transition flex min-h-[96px] flex-col justify-center rounded-tr-md rounded-b-md border border-border-subtle bg-surface p-4 shadow-soft hover:border-brand-border-hover">
                  <strong className="text-sm font-bold text-ink">
                    Structured operations
                  </strong>
                  <span className="mt-1 text-xs text-text-muted">
                    Shared business systems &amp; human-reviewed automation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Approved public evidence cards when published */}
        {itemCount > 0 ? (
          <ul className={listClass}>
            {evidence.items.map((item) => (
              <li
                key={item.id}
                className="ds-transition flex min-w-0 flex-col justify-between rounded-lg border border-border-subtle bg-surface p-6 shadow-soft hover:border-brand-border-hover"
              >
                <div>
                  <p className="t-eyebrow m-0">{item.supportingLabel}</p>
                  <p className="mt-3 m-0 text-base font-bold text-ink">
                    {item.claim}
                  </p>
                  <p className="mt-2 m-0 text-sm text-text-muted">
                    {item.subjectLabel}
                  </p>
                </div>
                {item.link ? (
                  <p className="mt-4 m-0 border-t border-border-subtle pt-4 text-sm">
                    <TextLink href={item.link.href}>{item.link.label}</TextLink>
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </Container>
    </Section>
  );
}
