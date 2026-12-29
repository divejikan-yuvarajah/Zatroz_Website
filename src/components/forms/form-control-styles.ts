import { cn } from "@/lib/cn";

export function textControlClassName({
  invalid = false,
  readOnly = false,
  className,
}: {
  invalid?: boolean;
  readOnly?: boolean;
  className?: string;
}): string {
  return cn(
    "ds-transition w-full min-w-0 max-w-full rounded-sm border bg-surface px-3.5 py-2.5 text-base text-ink shadow-soft placeholder:text-text-muted",
    "min-h-11",
    invalid
      ? "border-error bg-error-soft/30 focus-visible:[outline-color:var(--error)]"
      : "border-border-control hover:border-ink/50",
    readOnly && "bg-surface-muted",
    "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60",
    className,
  );
}

export function selectControlClassName({
  invalid = false,
  className,
}: {
  invalid?: boolean;
  className?: string;
}): string {
  return textControlClassName({ invalid, className });
}
