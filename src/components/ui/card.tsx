import type { ComponentProps, ElementType } from "react";
import { cn } from "@/lib/cn";

export type CardProps = {
  as?: "div" | "article";
  padding?: "md" | "lg";
  bordered?: boolean;
} & ComponentProps<"div">;

export function Card({
  as = "div",
  padding = "md",
  bordered = true,
  className,
  ...props
}: CardProps) {
  const Tag = as as ElementType;

  return (
    <Tag
      {...props}
      className={cn(
        "ds-transition min-w-0 bg-surface text-text-body",
        padding === "lg" ? "p-8 sm:p-10" : "p-6 sm:p-7",
        bordered &&
          "rounded-lg border border-border-subtle shadow-card hover:border-brand-border-hover",
        !bordered && "rounded-lg",
        className,
      )}
    />
  );
}
