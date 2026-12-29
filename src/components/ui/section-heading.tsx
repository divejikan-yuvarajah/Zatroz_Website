import type { ComponentProps, ElementType } from "react";
import { cn } from "@/lib/cn";

export type HeadingLevel = 1 | 2 | 3;

const tagByLevel: Record<HeadingLevel, "h1" | "h2" | "h3"> = {
  1: "h1",
  2: "h2",
  3: "h3",
};

const visualClass: Record<HeadingLevel, string> = {
  1: "ds-h1",
  2: "ds-h2",
  3: "ds-h3",
};

export type SectionHeadingProps = {
  level: HeadingLevel;
  visualLevel?: HeadingLevel;
  eyebrow?: string;
  description?: string;
  tone?: "light" | "inverse";
  align?: "left" | "center";
} & Omit<ComponentProps<"h2">, "color">;

export function SectionHeading({
  level,
  visualLevel,
  eyebrow,
  description,
  tone = "light",
  align = "left",
  id,
  className,
  children,
  ...props
}: SectionHeadingProps) {
  const Tag = tagByLevel[level] as ElementType;
  const visual = visualLevel ?? level;
  const trimmedEyebrow = eyebrow?.trim();
  const trimmedDescription = description?.trim();

  return (
    <div
      className={cn(
        "min-w-0 max-w-reading",
        align === "center" && "mx-auto text-center",
      )}
    >
      {trimmedEyebrow ? (
        <p
          className={cn(
            "t-eyebrow mb-3 inline-flex items-center gap-2",
            tone === "inverse" ? "text-brand-on-dark" : "text-brand-strong",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "size-1.5 rounded-full",
              tone === "inverse" ? "bg-brand-on-dark" : "bg-brand",
            )}
          />
          <span>{trimmedEyebrow}</span>
        </p>
      ) : null}
      <Tag
        {...props}
        id={id}
        className={cn("m-0 break-words", visualClass[visual], className)}
        style={
          tone === "inverse" ? { color: "var(--text-inverse)" } : undefined
        }
      >
        {children}
      </Tag>
      {trimmedDescription ? (
        <p
          className={cn(
            "mt-4 text-[1.0625rem] leading-[1.6]",
            tone === "inverse" ? "text-text-inverse-body" : "text-text-body",
          )}
        >
          {trimmedDescription}
        </p>
      ) : null}
    </div>
  );
}
