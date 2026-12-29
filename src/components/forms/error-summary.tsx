"use client";

import type { MouseEvent, Ref } from "react";
import { TextLink } from "@/components/ui/text-link";

export type ErrorSummaryItem = {
  id: string;
  message: string;
};

export type ErrorSummaryProps = {
  id?: string;
  heading?: string;
  errors: ErrorSummaryItem[];
  ref?: Ref<HTMLDivElement>;
};

function focusControl(controlId: string, event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const control = document.getElementById(controlId);
  if (control instanceof HTMLElement) {
    control.focus();
  }
}

/**
 * Renders only when there are errors. Focus this container after submit;
 * do not also announce the same errors in a live region.
 */
export function ErrorSummary({
  id = "error-summary",
  heading = "There is a problem",
  errors,
  ref,
}: ErrorSummaryProps) {
  if (errors.length === 0) {
    return null;
  }

  const headingId = `${id}-heading`;

  return (
    <div
      ref={ref}
      id={id}
      role="group"
      tabIndex={-1}
      aria-labelledby={headingId}
      className="rounded-lg border border-error bg-error-soft p-5 text-error shadow-soft focus:outline focus:outline-[2.5px] focus:outline-offset-[3px] focus:[outline-color:var(--error)]"
    >
      <p className="m-0 font-mono text-[11px] font-bold tracking-wider text-error uppercase">
        Validation Summary
      </p>
      <h3 id={headingId} className="mt-1 m-0 text-base font-bold text-ink">
        {heading}
      </h3>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
        {errors.map((item) => (
          <li key={item.id}>
            <TextLink
              href={`#${item.id}`}
              className="text-error hover:text-ink"
              onClick={(event) => focusControl(item.id, event)}
            >
              {item.message}
            </TextLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
