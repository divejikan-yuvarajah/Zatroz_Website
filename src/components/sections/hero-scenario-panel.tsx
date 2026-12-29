"use client";

import { useId, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { BusinessWorkflowVisual } from "@/components/sections/business-workflow-visual";
import type { HeroScenario, PublicCta } from "@/content/home";
import { cn } from "@/lib/cn";

function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export type HeroScenarioPanelProps = {
  scenarios: readonly HeroScenario[];
  defaultScenarioId: string;
  workflowCaption: string;
  scenarioServiceLinks: Readonly<Record<string, PublicCta | null>>;
  idPrefix?: string;
};

/**
 * Full-width dark studio showcase console + scenario selector.
 * Headline and main CTAs stay outside this client boundary.
 */
export function HeroScenarioPanel({
  scenarios,
  defaultScenarioId,
  workflowCaption,
  scenarioServiceLinks,
  idPrefix = "",
}: HeroScenarioPanelProps) {
  const groupLabelId = useId();
  const ready = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [selectedId, setSelectedId] = useState(defaultScenarioId);
  const [status, setStatus] = useState("");

  const selected =
    scenarios.find((scenario) => scenario.id === selectedId) ?? scenarios[0]!;
  const serviceLink = scenarioServiceLinks[selected.id] ?? null;

  function selectScenario(scenario: HeroScenario) {
    setSelectedId(scenario.id);
    setStatus(`Showing ${scenario.title} example`);
  }

  return (
    <div className="bg-grid-pattern-dark min-w-0 overflow-hidden rounded-xl border border-border-inverse bg-ink text-text-inverse shadow-dark">
      {/* Studio Console Top Chrome */}
      <div className="flex flex-col justify-between gap-4 border-b border-border-inverse bg-surface-inverse/90 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#3d3a37]" />
            <span className="size-2.5 rounded-full bg-[#3d3a37]" />
            <span className="size-2.5 rounded-full bg-brand-on-dark/70" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-text-inverse-muted uppercase">
            Zatroz Workflow Preview · Illustrative Sample
          </span>
        </div>

        {ready ? (
          <div
            role="group"
            aria-labelledby={groupLabelId}
            className="inline-flex flex-wrap items-center gap-1 rounded-md border border-border-inverse bg-ink p-1"
          >
            <p id={groupLabelId} className="sr-only">
              Example workflows
            </p>
            {scenarios.map((scenario) => {
              const pressed = scenario.id === selected.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => selectScenario(scenario)}
                  className={cn(
                    "ds-transition inline-flex min-h-9 cursor-pointer items-center justify-center rounded-sm px-3.5 py-1.5 text-xs font-semibold",
                    pressed
                      ? "bg-surface text-ink shadow-soft"
                      : "bg-transparent text-text-inverse-muted hover:bg-surface-inverse-elevated hover:text-text-inverse",
                  )}
                >
                  {scenario.title}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      <p className="sr-only" aria-live="polite">
        {status}
      </p>

      {/* Main Dark Showcase Canvas */}
      <div className="p-5 sm:p-8 lg:p-10">
        <BusinessWorkflowVisual
          scenario={selected}
          caption={workflowCaption}
          idPrefix={idPrefix}
          className="min-w-0"
        />

        {serviceLink ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-inverse pt-5">
            <span className="font-mono text-xs text-text-inverse-muted">
              Matched capability for{" "}
              <strong className="text-text-inverse">{selected.title}</strong>
            </span>
            <Link
              href={serviceLink.href}
              className="inline-flex items-center gap-1.5 rounded-sm border border-border-inverse-hover bg-surface-inverse-elevated px-3.5 py-2 text-xs font-semibold text-brand-on-dark no-underline transition-colors hover:border-brand-on-dark/60 hover:text-text-inverse"
            >
              <span>{serviceLink.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
