import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FaqDisclosureProps = {
  id: string;
  question: string;
  children: ReactNode;
  className?: string;
};

/**
 * Native details/summary FAQ row. Works without JavaScript; multiple may be open.
 * The visible question is the summary's accessible name — no duplicated ARIA roles.
 */
export function FaqDisclosure({
  id,
  question,
  children,
  className,
}: FaqDisclosureProps) {
  const panelId = `${id}-answer`;

  return (
    <details
      id={id}
      className={cn(
        "ds-transition group rounded-md border border-border-subtle bg-surface px-5 py-4 shadow-soft hover:border-brand-border-hover open:border-brand-border open:shadow-card",
        className,
      )}
    >
      <summary
        className={cn(
          "flex cursor-pointer list-none items-center justify-between gap-4",
          "text-left text-base font-semibold text-ink",
          "rounded-sm focus-visible:outline focus-visible:outline-[2.5px] focus-visible:outline-offset-2 focus-visible:[outline-color:var(--ink)]",
          "[&::-webkit-details-marker]:hidden",
        )}
      >
        <span className="min-w-0 flex-1 text-wrap">{question}</span>
        <span
          aria-hidden="true"
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-muted text-sm font-medium text-ink transition-colors group-hover:border-brand-border group-hover:bg-brand-soft group-hover:text-brand-strong group-open:border-brand group-open:bg-brand group-open:text-ink"
        >
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <div
        id={panelId}
        className="mt-3 max-w-reading border-t border-border-subtle pt-3 text-[0.95rem] leading-relaxed text-text-body"
      >
        {children}
      </div>
    </details>
  );
}
