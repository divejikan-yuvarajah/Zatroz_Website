import { cn } from "@/lib/cn";

export type NavVisualState = "idle" | "current" | "section";

export function navLinkClassName(state: NavVisualState): string {
  return cn(
    "ds-transition inline-flex min-h-10 max-w-full items-center rounded-sm px-3 py-1.5 text-sm font-medium break-words no-underline",
    state === "current" &&
      "bg-brand-soft/80 font-semibold text-ink ring-1 ring-inset ring-brand-border",
    state === "section" &&
      "bg-surface-muted font-semibold text-ink ring-1 ring-inset ring-border-subtle",
    state === "idle" && "text-text-muted hover:bg-surface-muted hover:text-ink",
  );
}

export function plannedNavClassName(): string {
  return "inline-flex min-h-10 max-w-full items-center px-3 py-1.5 text-sm text-text-muted/80 break-words";
}
