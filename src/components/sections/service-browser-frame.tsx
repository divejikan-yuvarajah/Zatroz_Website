import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ServiceBrowserFrameProps = {
  title?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Crisp modern studio browser chrome for service illustrations.
 * Decorative sample content only — not a live product UI.
 */
export function ServiceBrowserFrame({
  title = "sample.site",
  children,
  className,
}: ServiceBrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-soft",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-border-subtle bg-surface-muted px-3.5 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-border-hover" />
          <span className="size-2.5 rounded-full bg-border-hover" />
          <span className="size-2.5 rounded-full bg-brand/60" />
        </span>
        <p className="m-0 min-w-0 flex-1 truncate rounded-sm bg-surface px-2 py-0.5 text-center font-mono text-[11px] text-text-muted">
          {title}
        </p>
      </div>
      <div className="p-4 text-sm text-text-body">{children}</div>
    </div>
  );
}

/** Compact hero decoration — sample labels only. */
export function ServiceHeroBrowserVisual({
  className,
}: {
  className?: string;
}) {
  return (
    <figure className={cn("m-0 min-w-0", className)}>
      <ServiceBrowserFrame title="your-business.example">
        <p className="t-eyebrow m-0">Sample Page</p>
        <p className="mt-2 m-0 font-bold text-ink">What we offer</p>
        <p className="mt-1 m-0 text-sm text-text-body">
          Clear summary and a practical next step for visitors.
        </p>
        <p className="mt-3 m-0 inline-flex rounded-sm bg-ink px-3 py-1 text-xs font-semibold text-white">
          Contact us →
        </p>
      </ServiceBrowserFrame>
      <figcaption className="mt-2.5 m-0 text-xs text-text-muted">
        Illustrative layout only — not a live website preview.
      </figcaption>
    </figure>
  );
}

/** Sample phone chrome for application illustrations. */
export function ServicePhoneFrame({
  title = "Sample app",
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[14rem] overflow-hidden rounded-[1.35rem] border border-border-subtle bg-surface shadow-soft",
        className,
      )}
    >
      <div className="border-b border-border-subtle bg-surface-muted px-3 py-2 text-center">
        <p className="m-0 font-mono text-[11px] font-medium text-text-muted">
          {title}
        </p>
      </div>
      <div className="p-3.5 text-sm text-text-body">{children}</div>
    </div>
  );
}

/** Compact hero decoration — browser beside phone, sample only. */
export function ServiceHeroDevicePairVisual({
  className,
}: {
  className?: string;
}) {
  return (
    <figure className={cn("m-0 min-w-0", className)}>
      <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <ServiceBrowserFrame title="app.example">
          <p className="t-eyebrow m-0">Sample Workspace</p>
          <p className="mt-2 m-0 font-bold text-ink">Request list</p>
          <p className="mt-1 m-0 text-xs text-text-body">
            Open · Review · Decide
          </p>
        </ServiceBrowserFrame>
        <ServicePhoneFrame title="Sample phone">
          <p className="t-eyebrow m-0">Task</p>
          <p className="mt-1.5 m-0 font-bold text-ink">New request</p>
          <p className="mt-1 m-0 text-xs text-text-body">Short form fields</p>
        </ServicePhoneFrame>
      </div>
      <figcaption className="mt-2.5 m-0 text-xs text-text-muted">
        Illustrative devices only — not a live application or login screen.
      </figcaption>
    </figure>
  );
}

/** Compact hero decoration — sample sales / stock / report strip. */
export function ServiceHeroOpsSummaryVisual({
  className,
}: {
  className?: string;
}) {
  return (
    <figure className={cn("m-0 min-w-0", className)}>
      <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface shadow-soft">
        <div className="border-b border-border-subtle bg-surface-muted px-3.5 py-2">
          <p className="m-0 font-mono text-[11px] font-semibold text-text-muted uppercase">
            Sample Operations Strip
          </p>
        </div>
        <ul className="m-0 grid list-none gap-0 p-0 sm:grid-cols-3">
          <li className="border-b border-border-subtle p-3.5 sm:border-r sm:border-b-0">
            <p className="m-0 font-mono text-[10px] font-semibold text-text-muted uppercase">
              Sales
            </p>
            <p className="mt-1 m-0 text-sm font-bold text-ink">
              2 × Blue Notebook
            </p>
          </li>
          <li className="border-b border-border-subtle p-3.5 sm:border-r sm:border-b-0">
            <p className="m-0 font-mono text-[10px] font-semibold text-text-muted uppercase">
              Stock
            </p>
            <p className="mt-1 m-0 font-mono text-sm font-bold text-brand-strong">
              10 → 8
            </p>
          </li>
          <li className="p-3.5">
            <p className="m-0 font-mono text-[10px] font-semibold text-text-muted uppercase">
              Report
            </p>
            <p className="mt-1 m-0 text-sm font-bold text-success">
              1 sample line
            </p>
          </li>
        </ul>
      </div>
      <figcaption className="mt-2.5 m-0 text-xs text-text-muted">
        Sample labels only — not live totals, payments, or inventory storage.
      </figcaption>
    </figure>
  );
}

/** Compact hero decoration — sample steps ending in a human review marker. */
export function ServiceHeroReviewWorkflowVisual({
  className,
}: {
  className?: string;
}) {
  const labels = ["Request", "Check", "Draft", "Review", "Action"] as const;

  return (
    <figure className={cn("m-0 min-w-0", className)}>
      <div className="overflow-hidden rounded-lg border border-border-inverse bg-ink p-4 text-text-inverse shadow-dark">
        <p className="m-0 font-mono text-[11px] font-semibold text-brand-on-dark uppercase">
          Sample Path · Human Review Gate
        </p>
        <ol className="mt-3 flex list-none flex-wrap items-center gap-1.5 p-0">
          {labels.map((label, index) => (
            <li key={label} className="flex items-center gap-1.5">
              <span
                className={
                  label === "Review"
                    ? "inline-flex min-h-8 items-center rounded-sm bg-brand-on-dark px-2.5 font-mono text-xs font-bold text-ink"
                    : "inline-flex min-h-8 items-center rounded-sm border border-border-inverse-hover bg-surface-inverse-elevated px-2.5 font-mono text-xs font-medium text-text-inverse"
                }
              >
                {label}
              </span>
              {index < labels.length - 1 ? (
                <span aria-hidden="true" className="text-xs text-brand-on-dark">
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-2.5 m-0 text-xs text-text-muted">
        Illustrative steps only — not a live automation or chatbot.
      </figcaption>
    </figure>
  );
}

/** Compact hero decoration — sample modular forms linked for tailored software. */
export function ServiceHeroModulesLinkVisual({
  className,
}: {
  className?: string;
}) {
  return (
    <figure className={cn("m-0 min-w-0", className)}>
      <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface p-4 shadow-soft">
        <p className="m-0 font-mono text-[11px] font-semibold text-brand-strong uppercase">
          Sample Modules · Tailored Fit
        </p>
        <ul className="mt-3 flex list-none flex-wrap items-center gap-2 p-0">
          {(["Existing tool", "Tailored app", "Report / notify"] as const).map(
            (label, index, all) => (
              <li key={label} className="flex items-center gap-2">
                <span className="inline-flex min-h-8 items-center rounded-sm border border-brand-border bg-brand-soft px-2.5 text-xs font-semibold text-ink">
                  {label}
                </span>
                {index < all.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="font-bold text-brand-strong"
                  >
                    →
                  </span>
                ) : null}
              </li>
            ),
          )}
        </ul>
      </div>
      <figcaption className="mt-2.5 m-0 text-xs text-text-muted">
        Illustrative relationship only — not a live integration or product UI.
      </figcaption>
    </figure>
  );
}

/** Compact hero decoration — blank panels suggesting structure before polish. */
export function ServiceHeroWireframeStackVisual({
  className,
}: {
  className?: string;
}) {
  return (
    <figure className={cn("m-0 min-w-0", className)}>
      <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface p-4 shadow-soft">
        <p className="m-0 font-mono text-[11px] font-semibold text-brand-strong uppercase">
          Sample Structure · Before Polish
        </p>
        <ul className="mt-3 flex list-none flex-col gap-2 p-0">
          <li
            className="h-3 max-w-[60%] rounded-full bg-brand-soft"
            aria-hidden="true"
          />
          <li
            className="h-10 rounded-sm border border-dashed border-border-control bg-surface-muted"
            aria-hidden="true"
          />
          <li className="flex gap-2" aria-hidden="true">
            <span className="h-8 min-w-0 flex-1 rounded-sm border border-dashed border-border-control bg-surface-muted" />
            <span className="h-8 w-[30%] shrink-0 rounded-sm bg-ink" />
          </li>
        </ul>
      </div>
      <figcaption className="mt-2.5 m-0 text-xs text-text-muted">
        Illustrative hierarchy only — not a client wireframe or live product.
      </figcaption>
    </figure>
  );
}
