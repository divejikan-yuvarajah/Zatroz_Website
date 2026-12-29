import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { TextLink } from "@/components/ui/text-link";
import type { PublicProjectFeature } from "@/server/home";
import { cn } from "@/lib/cn";

export type ProjectFeatureProps = {
  feature: PublicProjectFeature;
  /** Lead gets 2-column studio spotlight; secondary/standard use vertical card. */
  emphasis?: "lead" | "secondary" | "standard";
  headingLevel?: 2 | 3;
  idPrefix?: string;
  className?: string;
};

/**
 * Reusable SEYVIXA-styled project spotlight card for homepage selected work.
 * Server Component — no client interaction required.
 */
export function ProjectFeature({
  feature,
  emphasis = "standard",
  headingLevel = 3,
  idPrefix = "",
  className,
}: ProjectFeatureProps) {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";
  const titleId = `${idPrefix}${feature.id}-title`;
  const isLead = emphasis === "lead";
  const isSvg = feature.media?.src.toLowerCase().endsWith(".svg") ?? false;

  return (
    <article
      data-reveal-item
      aria-labelledby={titleId}
      className={cn(
        "ds-transition min-w-0 rounded-xl border border-border-subtle bg-surface p-6 shadow-card hover:border-brand-border-hover sm:p-8 lg:p-10",
        isLead ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10" : null,
        className,
      )}
    >
      {feature.media ? (
        <figure
          className={cn("m-0 min-w-0", isLead ? "lg:col-span-6" : "mb-6")}
        >
          <div
            className={cn(
              "overflow-hidden rounded-lg border border-border-subtle bg-surface-muted shadow-soft",
              "aspect-[16/10]",
              "motion-safe:transition-transform motion-safe:duration-300",
              "[@media(hover:hover)_and_(pointer:fine)]:motion-safe:hover:scale-[1.01]",
            )}
          >
            <Image
              src={feature.media.src}
              alt={feature.media.alt}
              width={feature.media.width}
              height={feature.media.height}
              sizes={
                isLead
                  ? "(max-width: 1023px) 100vw, 50vw"
                  : "(max-width: 1023px) 100vw, 33vw"
              }
              className="size-full object-cover object-top"
              unoptimized={isSvg}
            />
          </div>
          {feature.media.caption ? (
            <figcaption className="mt-2.5 text-xs text-text-muted">
              {feature.media.caption}
            </figcaption>
          ) : null}
        </figure>
      ) : null}

      <div
        className={cn(
          "min-w-0",
          isLead && feature.media ? "mt-6 lg:col-span-6 lg:mt-0" : null,
          isLead && !feature.media ? "lg:col-span-12 max-w-reading" : null,
        )}
      >
        <Badge variant="accent">{feature.workStatusLabel}</Badge>
        <HeadingTag id={titleId} className="ds-h3 mt-3.5 m-0">
          {feature.title}
        </HeadingTag>

        <div className="mt-5 space-y-3 rounded-lg border border-border-subtle bg-surface-muted p-4 text-sm">
          <p className="m-0 text-text-body">
            <span className="font-mono text-[11px] font-bold tracking-wider text-brand-strong uppercase">
              Problem ·{" "}
            </span>
            {feature.problem}
          </p>
          <p className="m-0 border-t border-border-subtle pt-3 text-text-body">
            <span className="font-mono text-[11px] font-bold tracking-wider text-ink uppercase">
              Contribution ·{" "}
            </span>
            {feature.contribution}
          </p>
          <p className="m-0 border-t border-border-subtle pt-3 text-text-body">
            <span className="font-mono text-[11px] font-bold tracking-wider text-success uppercase">
              Result ·{" "}
            </span>
            {feature.result}
          </p>
        </div>

        {feature.link ? (
          <p className="mt-5 m-0 text-sm">
            <TextLink href={feature.link.href}>{feature.link.label} →</TextLink>
          </p>
        ) : null}
      </div>
    </article>
  );
}
