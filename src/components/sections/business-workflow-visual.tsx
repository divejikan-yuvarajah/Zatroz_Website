import type { HeroScenario } from "@/content/home";
import { cn } from "@/lib/cn";

export type BusinessWorkflowVisualProps = {
  scenario: HeroScenario;
  caption: string;
  idPrefix?: string;
  className?: string;
};

const STAGE_BADGES = ["INPUT", "STRUCTURED FLOW", "HUMAN REVIEW"] as const;

/**
 * Connected-business workflow inside the dark studio showcase frame.
 * Meaningful labels stay in HTML text; SVG connectors are aria-hidden.
 */
export function BusinessWorkflowVisual({
  scenario,
  caption,
  idPrefix = "",
  className,
}: BusinessWorkflowVisualProps) {
  const captionId = `${idPrefix}${scenario.id}-workflow-caption`;

  return (
    <figure
      className={cn("m-0 min-w-0", className)}
      aria-labelledby={captionId}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-success-vivid"
          />
          <p className="m-0 text-base font-bold tracking-tight text-text-inverse">
            {scenario.title}
          </p>
        </div>
        <span className="rounded-full border border-border-inverse bg-surface-inverse-elevated px-3 py-1 font-mono text-[11px] font-medium text-brand-on-dark">
          3-Stage Connected Flow
        </span>
      </div>

      <ol className="m-0 grid list-none grid-cols-1 items-stretch gap-4 p-0 lg:grid-cols-[1fr_2.5rem_1fr_2.5rem_1fr] lg:gap-0">
        {scenario.stages.map((stage, index) => {
          const isFinal = index === scenario.stages.length - 1;
          const badgeText = STAGE_BADGES[index] ?? `STAGE 0${index + 1}`;

          return (
            <li key={stage.id} className="contents">
              <div
                className={cn(
                  "flex min-w-0 flex-col justify-between rounded-lg border p-5 transition-colors",
                  isFinal
                    ? "border-brand-on-dark/45 bg-[#261a16]"
                    : "border-border-inverse bg-surface-inverse-elevated",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-6 items-center justify-center rounded-full bg-brand-on-dark text-xs font-extrabold text-ink">
                      {index + 1}
                    </span>
                    <span
                      className={cn(
                        "rounded-sm px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase",
                        isFinal
                          ? "bg-success-vivid/20 text-[#6ee7b7]"
                          : "bg-white/5 text-text-inverse-muted",
                      )}
                    >
                      {badgeText}
                    </span>
                  </div>

                  <p className="mt-4 m-0 text-base font-bold text-text-inverse">
                    {stage.label}
                  </p>
                  <p className="mt-2 m-0 text-sm leading-relaxed text-text-inverse-body">
                    {stage.detail}
                  </p>
                </div>
              </div>

              {!isFinal ? (
                <div
                  className="flex items-center justify-center py-1 lg:px-1 lg:py-0"
                  aria-hidden="true"
                >
                  {/* Desktop horizontal animated dashed wire */}
                  <svg
                    className="hidden h-5 w-full overflow-visible lg:block"
                    viewBox="0 0 40 20"
                  >
                    <path className="cube-connector-path-dark" d="M2 10H36" />
                    <path
                      d="M31 5l6 5-6 5"
                      fill="none"
                      stroke="var(--brand-on-dark)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {/* Mobile vertical connector */}
                  <svg
                    width="16"
                    height="24"
                    viewBox="0 0 16 24"
                    className="text-brand-on-dark lg:hidden"
                  >
                    <path
                      d="M8 2v17M4 15l4 5 4-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      <figcaption
        id={captionId}
        className="mt-6 text-xs leading-relaxed text-text-inverse-muted"
      >
        <span className="font-medium text-text-inverse-body">
          {scenario.explanation}
        </span>{" "}
        {caption}
      </figcaption>
    </figure>
  );
}
