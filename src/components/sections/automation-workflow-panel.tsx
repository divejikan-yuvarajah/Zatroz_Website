"use client";

import { useState, useSyncExternalStore } from "react";
import type {
  AutomationStage,
  SampleInvoiceField,
} from "@/content/automation-example";
import { Button } from "@/components/ui/button";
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

function SampleInvoiceCard({
  title,
  caption,
  fields,
  emphasizeReview,
}: {
  title: string;
  caption: string;
  fields: readonly SampleInvoiceField[];
  emphasizeReview: boolean;
}) {
  return (
    <aside
      className="rounded-xl border border-border-inverse bg-surface-inverse p-5 shadow-dark sm:p-6"
      aria-label={title}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-inverse pb-3.5">
        <div>
          <p className="m-0 font-mono text-xs font-bold tracking-wider text-text-inverse uppercase">
            {title} · Inspector
          </p>
          <p className="mt-1 m-0 text-xs text-text-inverse-muted">{caption}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-success-vivid/40 bg-success-vivid/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#6ee7b7]">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-success-vivid"
          />
          Human-Checked Gate
        </span>
      </div>

      <dl className="mt-4 m-0 divide-y divide-border-inverse">
        {fields.map((field) => (
          <div
            key={field.id}
            className="flex min-w-0 flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
          >
            <dt className="m-0 font-mono text-xs text-text-inverse-muted uppercase">
              {field.label}
            </dt>
            <dd className="m-0 flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-medium text-text-inverse tabular-nums">
                {field.value}
              </span>
              {field.needsReview ? (
                <span
                  className={cn(
                    "inline-flex items-center rounded-sm px-2 py-0.5 font-mono text-[11px] font-bold uppercase",
                    emphasizeReview
                      ? "border border-[#fbbf24] bg-[#fbbf24] text-ink shadow-soft"
                      : "border border-warning-vivid/40 bg-warning-vivid/20 text-[#fbbf24]",
                  )}
                >
                  Needs review
                </span>
              ) : (
                <span className="rounded-sm bg-success-vivid/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#6ee7b7]">
                  CLEAR
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function StageList({
  stages,
  activeIndex,
  idPrefix,
}: {
  stages: readonly AutomationStage[];
  activeIndex: number | null;
  idPrefix: string;
}) {
  return (
    <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {stages.map((stage, index) => {
        const active = activeIndex === index;
        const isReview = stage.id === "review" || index === stages.length - 1;

        return (
          <li key={stage.id} className="min-w-0 flex">
            <div
              className={cn(
                "ds-transition flex w-full flex-col justify-between rounded-lg border p-5",
                active
                  ? "border-brand-on-dark bg-[#291b17] ring-2 ring-brand-on-dark/70"
                  : "border-border-inverse bg-surface-inverse-elevated hover:border-border-inverse-hover",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-mono text-[11px] font-bold tracking-wider uppercase",
                      active ? "text-brand-on-dark" : "text-text-inverse-muted",
                    )}
                  >
                    Stage 0{index + 1}
                  </span>
                  <span
                    className={cn(
                      "rounded-sm px-2 py-0.5 font-mono text-[10px] font-semibold",
                      active
                        ? "bg-brand-on-dark text-ink"
                        : isReview
                          ? "bg-warning-vivid/20 text-[#fbbf24]"
                          : "bg-white/5 text-text-inverse-muted",
                    )}
                  >
                    {active ? "ACTIVE" : isReview ? "HUMAN GATE" : "SCOPED"}
                  </span>
                </div>

                <p
                  id={`${idPrefix}${stage.id}-label`}
                  className="mt-3 m-0 text-base font-bold text-text-inverse"
                >
                  {stage.label}
                </p>
                <p className="mt-2 m-0 text-sm leading-relaxed text-text-inverse-body">
                  {stage.detail}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export type AutomationWorkflowPanelProps = {
  stages: readonly AutomationStage[];
  sampleInvoice: {
    title: string;
    caption: string;
    fields: readonly SampleInvoiceField[];
  };
  completionMessage: string;
  idPrefix?: string;
};

/**
 * Static workflow plus optional manual walkthrough inside dark console UI.
 */
export function AutomationWorkflowPanel({
  stages,
  sampleInvoice,
  completionMessage,
  idPrefix = "",
}: AutomationWorkflowPanelProps) {
  const ready = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [walking, setWalking] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [complete, setComplete] = useState(false);
  const [status, setStatus] = useState("");

  const activeIndex = walking ? stepIndex : null;
  const reviewActive = walking && stages[stepIndex]?.id === "review";

  function startWalkthrough() {
    setWalking(true);
    setStepIndex(0);
    setComplete(false);
    setStatus(`Step 1: ${stages[0]!.label}`);
  }

  function nextStep() {
    if (stepIndex >= stages.length - 1) {
      setComplete(true);
      setStatus(completionMessage);
      return;
    }
    const next = stepIndex + 1;
    setStepIndex(next);
    setComplete(false);
    setStatus(`Step ${next + 1}: ${stages[next]!.label}`);
  }

  function reset() {
    setWalking(false);
    setStepIndex(0);
    setComplete(false);
    setStatus("Example reset to the full overview.");
  }

  return (
    <div className="min-w-0">
      <StageList
        stages={stages}
        activeIndex={activeIndex}
        idPrefix={idPrefix}
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 lg:col-span-7">
          <SampleInvoiceCard
            title={sampleInvoice.title}
            caption={sampleInvoice.caption}
            fields={sampleInvoice.fields}
            emphasizeReview={Boolean(reviewActive)}
          />
        </div>

        <div className="min-w-0 rounded-xl border border-border-inverse bg-surface-inverse p-6 shadow-dark lg:col-span-5">
          <p className="m-0 font-mono text-xs font-bold tracking-wider text-brand-on-dark uppercase">
            Interactive Walkthrough
          </p>
          <p className="mt-2 m-0 text-sm leading-relaxed text-text-inverse-body">
            Step through each checkpoint to inspect how routine extraction keeps
            uncertain fields flagged for a named reviewer before any record is
            accepted.
          </p>

          {ready ? (
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {!walking ? (
                <Button
                  type="button"
                  variant="primary"
                  onClick={startWalkthrough}
                >
                  Step through example
                </Button>
              ) : (
                <>
                  <Button
                    type="button"
                    variant="primary"
                    onClick={nextStep}
                    disabled={complete}
                  >
                    Next step
                  </Button>
                  <Button type="button" variant="secondary" onClick={reset}>
                    Reset
                  </Button>
                </>
              )}
            </div>
          ) : null}

          <p className="sr-only" aria-live="polite">
            {status}
          </p>

          {complete ? (
            <p
              className="mt-5 m-0 rounded-md border border-success-vivid/40 bg-success-vivid/15 px-4 py-3 text-sm font-medium text-[#a7f3d0]"
              role="status"
            >
              {completionMessage}
            </p>
          ) : null}

          {walking && !complete && stages[stepIndex] ? (
            <div className="mt-5 rounded-md border border-border-inverse bg-surface-inverse-elevated p-4">
              <p className="m-0 font-mono text-[11px] font-semibold text-brand-on-dark uppercase">
                Now Showing · Stage 0{stepIndex + 1}
              </p>
              <p className="mt-1.5 m-0 text-sm text-text-inverse-body">
                {stages[stepIndex]!.detail}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
