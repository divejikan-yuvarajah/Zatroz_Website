import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  "neutral" | "accent" | "success" | "warning" | "error";

const variantClass: Record<BadgeVariant, string> = {
  neutral:
    "border border-border-subtle bg-surface-muted text-ink font-mono tracking-[0.04em] uppercase text-[0.7rem]",
  accent:
    "border border-brand-border bg-brand-soft text-brand-strong font-mono tracking-[0.04em] uppercase text-[0.7rem]",
  success:
    "border border-[#bbf7d0] bg-success-soft text-success font-mono tracking-[0.04em] uppercase text-[0.7rem]",
  warning:
    "border border-[#fde68a] bg-warning-soft text-warning font-mono tracking-[0.04em] uppercase text-[0.7rem]",
  error:
    "border border-[#fecaca] bg-error-soft text-error font-mono tracking-[0.04em] uppercase text-[0.7rem]",
};

export type BadgeProps = {
  variant?: BadgeVariant;
} & ComponentProps<"span">;

export function Badge({
  variant = "neutral",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 break-words rounded-full px-2.5 py-1 font-semibold leading-none",
        variantClass[variant],
        className,
      )}
    />
  );
}
