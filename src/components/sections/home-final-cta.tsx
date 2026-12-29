import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { publicRoutes } from "@/config/routes";
import type { PublicHomeFinalCta } from "@/content/home-final-cta";
import { cn } from "@/lib/cn";

export type HomeFinalCtaProps = {
  invitation: PublicHomeFinalCta;
  headingLevel?: 1 | 2;
  idPrefix?: string;
  className?: string;
};

/**
 * SEYVIXA FinalCta-inspired dark enterprise closing banner with dual action cards.
 * Renders only when a real primary action exists — no dead buttons.
 */
export function HomeFinalCta({
  invitation,
  headingLevel = 2,
  idPrefix = "",
  className,
}: HomeFinalCtaProps) {
  const HeadingTag = headingLevel === 1 ? "h1" : "h2";
  const headingId = `${idPrefix}${invitation.id}-heading`;
  const sectionId = `${idPrefix}${invitation.id}`;
  const secondaryCta = invitation.alternatives[0] ?? null;

  return (
    <Section
      as="section"
      surface="dark"
      id={sectionId}
      aria-labelledby={headingId}
      className={cn(
        "bg-grid-pattern-dark relative overflow-hidden py-20 sm:py-24 lg:py-28",
        className,
      )}
    >
      {/* Subtle Zatroz vermilion radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgb(255 59 16 / 0.2), transparent 70%)",
        }}
      />

      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center">
          <span className="t-eyebrow text-brand-on-dark">
            Start A Conversation
          </span>

          <HeadingTag
            id={headingId}
            className="m-0 text-3xl font-extrabold tracking-[-0.03em] text-text-inverse sm:text-4xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            {invitation.heading}
          </HeadingTag>

          <p className="m-0 max-w-xl text-base leading-relaxed text-text-inverse-body sm:text-lg">
            {invitation.supporting}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <ButtonLink
              href={invitation.primary.href}
              variant="primary"
              newTab={invitation.primary.href.startsWith("https://")}
            >
              {invitation.primary.label}
            </ButtonLink>
            {secondaryCta ? (
              <ButtonLink
                href={secondaryCta.href}
                variant="secondary"
                newTab={secondaryCta.href.startsWith("https://")}
              >
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>

          {/* SEYVIXA Signature Dual Wide Action Cards */}
          <div className="grid w-full max-w-[840px] grid-cols-1 gap-4 pt-4 text-left md:grid-cols-2">
            {publicRoutes.services.implemented ? (
              <Link
                href={publicRoutes.services.path}
                className="ds-transition group flex items-center gap-4 rounded-xl border border-border-inverse bg-surface-inverse p-5 no-underline hover:border-border-inverse-hover sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border-inverse-hover bg-surface-inverse-elevated text-brand-on-dark"
                >
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
                    <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
                    <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
                    <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="m-0 text-sm font-semibold text-text-inverse transition-colors group-hover:text-brand-on-dark sm:text-base">
                    Browse all six service capabilities
                  </p>
                  <p className="mt-1 m-0 text-xs text-text-inverse-muted sm:text-sm">
                    Compare deliverables, scope options, and boundaries
                  </p>
                </div>
              </Link>
            ) : null}

            {invitation.alternatives[1] ? (
              <a
                href={invitation.alternatives[1].href}
                target={
                  invitation.alternatives[1].href.startsWith("https://")
                    ? "_blank"
                    : undefined
                }
                rel={
                  invitation.alternatives[1].href.startsWith("https://")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="ds-transition group flex items-center gap-4 rounded-xl border border-border-inverse bg-surface-inverse p-5 no-underline hover:border-border-inverse-hover sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border-inverse-hover bg-surface-inverse-elevated text-success-vivid"
                >
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="m-0 text-sm font-semibold text-text-inverse transition-colors group-hover:text-brand-on-dark sm:text-base">
                    {invitation.alternatives[1].label}
                  </p>
                  <p className="mt-1 m-0 text-xs text-text-inverse-muted sm:text-sm">
                    Direct conversation channel for early project questions
                  </p>
                </div>
              </a>
            ) : publicRoutes.process.implemented ? (
              <Link
                href={publicRoutes.process.path}
                className="ds-transition group flex items-center gap-4 rounded-xl border border-border-inverse bg-surface-inverse p-5 no-underline hover:border-border-inverse-hover sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border-inverse-hover bg-surface-inverse-elevated text-brand-on-dark"
                >
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path
                      d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"
                      strokeLinecap="round"
                    />
                    <rect x="9" y="3" width="6" height="4" rx="1.5" />
                    <path
                      d="m9 14 2 2 4-4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="m-0 text-sm font-semibold text-text-inverse transition-colors group-hover:text-brand-on-dark sm:text-base">
                    See how delivery works
                  </p>
                  <p className="mt-1 m-0 text-xs text-text-inverse-muted sm:text-sm">
                    Understand scope, review increments, and handover
                  </p>
                </div>
              </Link>
            ) : null}
          </div>

          {invitation.primary.href.startsWith("mailto:") ||
          invitation.primary.href.startsWith("https://wa.me/") ? (
            <p className="m-0 pt-2 text-xs text-text-inverse-muted">
              Opening email or WhatsApp starts a conversation. It does not
              submit an enquiry form or book a meeting.
            </p>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
