import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type InlineStatusTone = "idle" | "pending" | "success" | "error";

export type InlineStatusProps = {
  id?: string;
  tone?: InlineStatusTone;
  children?: ReactNode;
};

const toneClass: Record<Exclude<InlineStatusTone, "idle">, string> = {
  pending: "border-border-subtle bg-surface-muted text-text-body",
  success: "border-[#bbf7d0] bg-success-soft text-success",
  error: "border-[#fecaca] bg-error-soft text-error",
};

const toneBadge: Record<Exclude<InlineStatusTone, "idle">, string> = {
  pending: "Working",
  success: "Confirmed",
  error: "Attention",
};

/**
 * Keep this mounted so the live region stays stable.
 * Use pending/success as polite status. Use error as an alert only when
 * ErrorSummary is not also being focused for the same moment.
 */
export function InlineStatus({
  id,
  tone = "idle",
  children,
}: InlineStatusProps) {
  const isError = tone === "error";

  return (
    <div
      id={id}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      {tone === "idle" ? null : (
        <div
          className={cn(
            "rounded-lg border p-4 shadow-soft break-words",
            toneClass[tone],
          )}
        >
          <span className="mb-1 block font-mono text-[10px] font-bold tracking-wider uppercase">
            {toneBadge[tone]}
          </span>
          <p className="m-0 text-sm font-medium">{children}</p>
        </div>
      )}
    </div>
  );
}
