import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "quiet";
export type ButtonSize = "normal" | "compact";

const variantClass: Record<ButtonVariant, string> = {
  primary: cn(
    "border border-brand bg-brand text-ink shadow-soft hover:border-brand-hover hover:bg-brand-hover",
    "disabled:border-brand disabled:bg-brand disabled:text-ink",
  ),
  secondary: cn(
    "border border-border-control bg-surface text-ink shadow-soft hover:border-ink/45 hover:bg-surface-muted",
    "disabled:bg-surface",
    "[.bg-ink_&]:border-border-inverse [.bg-ink_&]:bg-surface-inverse-elevated [.bg-ink_&]:text-text-inverse [.bg-ink_&]:hover:border-border-inverse-hover [.bg-ink_&]:hover:bg-[#2e2d2a]",
  ),
  quiet: cn(
    "border border-transparent bg-transparent text-ink hover:bg-surface-muted disabled:bg-transparent",
    "[.bg-ink_&]:text-text-inverse [.bg-ink_&]:hover:bg-surface-inverse-elevated",
  ),
};

const sizeClass: Record<ButtonSize, string> = {
  normal: "min-h-11 px-5 py-2.5 text-sm sm:text-[0.9375rem]",
  compact: "min-h-10 px-3.5 py-2 text-sm",
};

const baseClass =
  "ds-pressable inline-flex max-w-full cursor-pointer items-center justify-center gap-2 rounded-sm font-semibold tracking-[-0.01em] text-center break-words no-underline disabled:cursor-not-allowed disabled:opacity-60";

export function buttonClassName({
  variant = "primary",
  size = "normal",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}): string {
  return cn(baseClass, variantClass[variant], sizeClass[size], className);
}
