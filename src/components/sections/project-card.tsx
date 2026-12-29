import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { TextLink } from "@/components/ui/text-link";
import { isAdminMediaPreviewSrc } from "@/lib/admin/preview";
import type { PublicProjectCard } from "@/lib/public-projects";
import { cn } from "@/lib/cn";

export type ProjectCardProps = {
  project: PublicProjectCard;
  headingLevel?: 2 | 3;
  idPrefix?: string;
  className?: string;
};

/**
 * Elevated SEYVIXA-style Work listing card — text-first when cover is missing.
 * Never wraps the whole card in a single link when multiple actions exist.
 */
export function ProjectCard({
  project,
  headingLevel = 3,
  idPrefix = "",
  className,
}: ProjectCardProps) {
  const HeadingTag = headingLevel === 2 ? "h2" : "h3";
  const titleId = `${idPrefix}${project.id}-title`;
  const isSvg = project.cover?.src.toLowerCase().endsWith(".svg") ?? false;
  const unoptimized =
    isSvg ||
    (project.cover ? isAdminMediaPreviewSrc(project.cover.src) : false);
  const primaryLink = project.storyLinkEligible
    ? { label: "Read case study", href: project.storyPath }
    : (project.links[0] ?? null);

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "ds-transition flex h-full min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 shadow-card hover:border-brand-border-hover",
        className,
      )}
    >
      <div>
        {project.cover ? (
          <figure className="m-0 min-w-0">
            <div className="aspect-[16/10] overflow-hidden rounded-lg border border-border-subtle bg-surface-muted">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                width={project.cover.width}
                height={project.cover.height}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="size-full object-cover object-top"
                unoptimized={unoptimized}
              />
            </div>
            {project.cover.caption ? (
              <figcaption className="mt-2 text-xs text-text-muted">
                {project.cover.caption}
              </figcaption>
            ) : null}
          </figure>
        ) : (
          <div
            className="bg-grid-pattern flex aspect-[16/10] items-end rounded-lg border border-border-subtle bg-surface-muted p-4"
            aria-hidden="true"
          >
            <p className="m-0 rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-[11px] font-medium text-text-muted">
              Text summary · cover pending
            </p>
          </div>
        )}

        <div className="mt-5 min-w-0">
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="neutral">{project.workStatusLabel}</Badge>
            {project.services.slice(0, 2).map((service) => (
              <Badge key={service.id} variant="accent">
                {service.title}
              </Badge>
            ))}
          </div>

          <HeadingTag id={titleId} className="ds-h3 mt-3.5 m-0">
            {project.storyLinkEligible ? (
              <TextLink
                href={project.storyPath}
                className="text-ink no-underline hover:text-brand-strong"
              >
                {project.title}
              </TextLink>
            ) : (
              project.title
            )}
          </HeadingTag>

          <p className="mt-2.5 m-0 text-sm leading-relaxed text-text-body">
            {project.summary}
          </p>

          {project.attribution ? (
            <p className="mt-2.5 m-0 text-xs text-text-muted">
              {project.attribution}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 border-t border-border-subtle pt-4 text-sm">
        {primaryLink ? (
          <TextLink href={primaryLink.href}>{primaryLink.label} →</TextLink>
        ) : (
          <p className="m-0 font-mono text-xs text-text-muted">
            Case study not published yet
          </p>
        )}
      </div>
    </article>
  );
}
