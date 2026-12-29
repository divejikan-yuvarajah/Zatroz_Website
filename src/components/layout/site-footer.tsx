import Link from "next/link";
import { BrandMark } from "@/components/layout/home-link";
import { Container } from "@/components/ui/container";
import type { PublicContactLink, SiteBrand } from "@/config/brand";
import type { FooterNavigation, NavDestination } from "@/config/navigation";
import {
  getCopyrightYear,
  getPublicFooterContactLinks,
  getPublicFooterNavigation,
  getPublicSiteBrand,
} from "@/server/content";
import { cn } from "@/lib/cn";

function FooterPlannedLabel({ label }: { label: string }) {
  return (
    <span className="inline-flex min-h-8 max-w-full items-center break-words text-sm text-text-muted/75">
      {label} <span className="ml-1 font-normal">(Planned)</span>
    </span>
  );
}

function FooterNavLink({ item }: { item: NavDestination }) {
  if (!item.implemented) {
    return <FooterPlannedLabel label={item.label} />;
  }

  const isHash = item.path.startsWith("#");
  const classes =
    "ds-transition inline-flex min-h-8 items-center break-words text-sm text-text-muted no-underline hover:text-ink";

  if (isHash) {
    return (
      <a href={item.path} className={classes}>
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.path} className={classes}>
      {item.label}
    </Link>
  );
}

function FooterNavList({
  headingId,
  heading,
  items,
}: {
  headingId: string;
  heading: string;
  items: NavDestination[];
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div>
      <h3
        id={headingId}
        className="m-0 text-xs font-semibold tracking-wider text-ink uppercase"
      >
        {heading}
      </h3>
      <ul className="mt-4 list-none space-y-2 p-0" aria-labelledby={headingId}>
        {items.map((item) => (
          <li key={item.id} className="min-w-0">
            <FooterNavLink item={item} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterContactList({
  headingId,
  links,
}: {
  headingId: string;
  links: PublicContactLink[];
}) {
  if (links.length === 0) {
    return null;
  }

  return (
    <div>
      <h3
        id={headingId}
        className="m-0 text-xs font-semibold tracking-wider text-ink uppercase"
      >
        Contact
      </h3>
      <ul className="mt-4 list-none space-y-2 p-0" aria-labelledby={headingId}>
        {links.map((link) => {
          const opensNewTab = link.href.startsWith("https://");
          return (
            <li key={link.id} className="min-w-0">
              <a
                href={link.href}
                target={opensNewTab ? "_blank" : undefined}
                rel={opensNewTab ? "noopener noreferrer" : undefined}
                className="ds-transition inline-flex min-h-8 items-center gap-1 break-all text-sm text-text-muted no-underline hover:text-ink"
              >
                <span>{link.label}</span>
                {opensNewTab ? (
                  <span className="sr-only"> (opens in a new tab)</span>
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export type SiteFooterContentProps = {
  brand?: SiteBrand;
  navigation?: FooterNavigation;
  contactLinks?: PublicContactLink[];
  copyrightYear?: number;
  /** Prefix for heading ids when more than one specimen is on a page. */
  idPrefix?: string;
  className?: string;
};

/**
 * Presentational SEYVIXA-style enterprise SaaS footer body.
 * Does not render a footer landmark so the gallery can reuse it cleanly.
 */
export function SiteFooterContent({
  brand = getPublicSiteBrand(),
  navigation = getPublicFooterNavigation(),
  contactLinks = getPublicFooterContactLinks(),
  copyrightYear = getCopyrightYear(),
  idPrefix = "site",
  className,
}: SiteFooterContentProps) {
  const showDescription = brand.description.status === "confirmed";
  const exploreId = `${idPrefix}-footer-explore`;
  const servicesId = `${idPrefix}-footer-services`;
  const policiesId = `${idPrefix}-footer-policies`;
  const contactId = `${idPrefix}-footer-contact`;
  const showContactColumn =
    contactLinks.length > 0 || navigation.policies.length > 0;

  return (
    <div className={cn("pt-16 pb-12 text-text-body", className)}>
      <div className="grid grid-cols-2 gap-8 border-b border-border-subtle pb-12 md:grid-cols-5 lg:gap-12">
        {/* Brand 2-column intro */}
        <div className="col-span-2 min-w-0 space-y-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 text-ink no-underline"
            aria-label={`${brand.name} home`}
          >
            <BrandMark size="lg" />
            <span className="inline-flex items-center gap-1.5">
              <span className="text-xl font-extrabold tracking-[0.06em] uppercase">
                {brand.name}
              </span>
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-brand"
              />
            </span>
          </Link>

          <p className="t-eyebrow">
            Software Studio · Digital Systems &amp; Reviewed Workflows
          </p>

          {showDescription ? (
            <p className="max-w-sm text-sm leading-relaxed text-text-muted">
              {brand.description.text}
            </p>
          ) : (
            <p className="max-w-sm text-sm leading-relaxed text-text-muted">
              Websites, web &amp; mobile applications, business systems, and
              human-reviewed automation shaped around real business operations.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-border-subtle bg-surface-muted px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-success-vivid"
              />
              Scoped Delivery
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-border-subtle bg-surface-muted px-2.5 py-1 font-mono text-[11px] font-medium text-ink">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-brand"
              />
              Human-Reviewed Workflows
            </span>
          </div>
        </div>

        <FooterNavList
          headingId={exploreId}
          heading="Explore"
          items={navigation.explore}
        />
        <FooterNavList
          headingId={servicesId}
          heading="Services"
          items={navigation.services}
        />
        {showContactColumn ? (
          <div className="flex min-w-0 flex-col gap-8">
            <FooterContactList headingId={contactId} links={contactLinks} />
            <FooterNavList
              headingId={policiesId}
              heading="Legal"
              items={navigation.policies}
            />
          </div>
        ) : null}
      </div>

      <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center text-xs text-text-muted sm:flex-row sm:text-left">
        <p className="m-0">{`© ${copyrightYear} ${brand.name}. All rights reserved.`}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-end">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-success-vivid"
            />
            Accepting project enquiries
          </span>
        </div>
      </div>
    </div>
  );
}

/** Live site footer landmark. Server Component. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <Container>
        <SiteFooterContent />
      </Container>
    </footer>
  );
}
