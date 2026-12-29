"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import type { PublicBusinessNeed } from "@/content/business-needs";
import { ButtonLink } from "@/components/ui/button-link";
import { TextLink } from "@/components/ui/text-link";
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

function CheckBadge() {
  return (
    <span
      aria-hidden="true"
      className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-white"
    >
      ✓
    </span>
  );
}

function NeedSplitView({
  need,
  headingId,
}: {
  need: PublicBusinessNeed;
  headingId: string;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 pt-6 text-left lg:grid-cols-12 lg:gap-10">
      {/* Left 5 Columns: Business Need Narrative & Deliverable */}
      <div className="min-w-0 space-y-5 lg:col-span-5">
        <span className="t-eyebrow">
          Business Need {String(need.number).padStart(2, "0")}
        </span>
        <h3
          id={headingId}
          className="m-0 text-2xl font-extrabold tracking-[-0.025em] text-ink sm:text-3xl"
        >
          {need.title}
        </h3>
        <p className="m-0 text-base leading-relaxed text-text-body">
          {need.explanation}
        </p>

        <div className="rounded-lg border border-border-subtle bg-surface p-4 shadow-soft">
          <div className="flex items-start gap-3">
            <CheckBadge />
            <div className="min-w-0">
              <p className="m-0 font-mono text-[11px] font-semibold tracking-wider text-text-muted uppercase">
                Typical Deliverable
              </p>
              <p className="mt-1 m-0 text-sm font-semibold text-ink">
                {need.deliverable}
              </p>
            </div>
          </div>
        </div>

        {need.relatedWork.length > 0 ? (
          <div className="rounded-lg border border-border-subtle bg-surface p-4">
            <p className="m-0 font-mono text-[11px] font-semibold tracking-wider text-text-muted uppercase">
              Related Work
            </p>
            <ul className="mt-2.5 list-none space-y-2 p-0">
              {need.relatedWork.map((work) => (
                <li key={work.id} className="text-sm text-text-body">
                  {work.href ? (
                    <TextLink href={work.href}>{work.title}</TextLink>
                  ) : (
                    <span className="font-semibold text-ink">{work.title}</span>
                  )}
                  <span className="text-text-muted">
                    {" "}
                    · {work.workStatusLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {need.action ? (
          <div className="pt-1">
            <ButtonLink href={need.action.href} className="w-full sm:w-auto">
              {need.action.label}
            </ButtonLink>
          </div>
        ) : null}
      </div>

      {/* Right 7 Columns: Studio-Framed Matched Service Capability Cards */}
      <div className="min-w-0 lg:col-span-7">
        <div className="rounded-xl border border-border-subtle bg-surface p-5 shadow-card sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
            <div>
              <p className="m-0 font-mono text-xs font-bold text-ink uppercase">
                Matched Studio Capabilities
              </p>
              <p className="mt-0.5 m-0 text-xs text-text-muted">
                Scoped services commonly paired with “{need.title}”
              </p>
            </div>
            <span className="rounded-full border border-brand-border bg-brand-soft px-3 py-1 font-mono text-[11px] font-semibold text-brand-strong">
              {need.services.length}{" "}
              {need.services.length === 1 ? "Service" : "Services"}
            </span>
          </div>

          {need.services.length > 0 ? (
            <ul
              className={cn(
                "m-0 grid list-none gap-4 p-0",
                need.services.length >= 2 ? "sm:grid-cols-2" : "grid-cols-1",
              )}
            >
              {need.services.map((service, index) => (
                <li
                  key={service.id}
                  className="ds-transition flex min-w-0 flex-col justify-between rounded-lg border border-border-subtle bg-surface-muted p-5 hover:border-brand-border-hover hover:bg-surface"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-9 items-center justify-center rounded-sm border border-brand-border bg-brand-tint font-mono text-xs font-bold text-brand-strong">
                        0{index + 1}
                      </span>
                      <span className="rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[10px] font-medium text-text-muted">
                        Capability
                      </span>
                    </div>

                    <h4 className="mt-4 m-0 text-base font-bold tracking-tight text-ink">
                      {service.title}
                    </h4>
                    <p className="mt-2 m-0 text-sm leading-relaxed text-text-body">
                      {service.summary}
                    </p>
                  </div>

                  {service.href ? (
                    <div className="mt-5 border-t border-border-subtle pt-3.5">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-strong no-underline transition-colors hover:text-ink"
                      >
                        <span>Explore {service.title}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="m-0 text-sm text-text-muted">
              Service summaries appear here once approved.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export type ServiceExplorerPanelProps = {
  needs: readonly PublicBusinessNeed[];
  defaultNeedId: string;
  idPrefix?: string;
};

/**
 * SEYVIXA-style centered Pill Tab Switcher + 12-column capability split.
 */
export function ServiceExplorerPanel({
  needs,
  defaultNeedId,
  idPrefix = "",
}: ServiceExplorerPanelProps) {
  const ready = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [selectedId, setSelectedId] = useState<string>(defaultNeedId);

  const defaultNeed =
    needs.find((need) => need.id === defaultNeedId) ?? needs[0]!;
  const activeNeed =
    needs.find((need) => need.id === selectedId) ?? defaultNeed;

  if (!ready) {
    return (
      <div className="min-w-0">
        <div className="flex justify-center">
          <ul className="m-0 inline-flex list-none flex-wrap justify-center gap-1.5 rounded-md border border-border-subtle bg-surface-subtle p-1.5">
            {needs.map((need) => (
              <li
                key={need.id}
                className={cn(
                  "rounded-sm px-4 py-2 text-xs font-semibold",
                  need.id === defaultNeed.id
                    ? "bg-surface text-ink shadow-soft"
                    : "text-text-muted",
                )}
              >
                {need.number}. {need.title}
              </li>
            ))}
          </ul>
        </div>
        <NeedSplitView
          need={defaultNeed}
          headingId={`${idPrefix}${defaultNeed.id}-static-heading`}
        />
      </div>
    );
  }

  const panelId = `${idPrefix}${activeNeed.id}-panel`;
  const headingId = `${idPrefix}${activeNeed.id}-heading`;

  return (
    <div className="min-w-0">
      {/* SEYVIXA Pill Tab Switcher */}
      <div className="flex justify-center">
        <div
          role="group"
          aria-label="Business needs"
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-md border border-border-subtle bg-surface-subtle p-1.5 shadow-soft"
        >
          {needs.map((need) => {
            const active = need.id === activeNeed.id;
            return (
              <button
                key={need.id}
                type="button"
                aria-pressed={active}
                aria-controls={panelId}
                onClick={() => setSelectedId(need.id)}
                className={cn(
                  "ds-transition inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm px-3.5 py-2 text-xs font-semibold sm:px-5 sm:text-sm",
                  active
                    ? "bg-surface text-ink shadow-soft"
                    : "bg-transparent text-text-muted hover:text-ink",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-[11px]",
                    active ? "text-brand-strong" : "text-text-muted",
                  )}
                >
                  0{need.number}
                </span>
                <span>{need.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div id={panelId} role="region" aria-labelledby={headingId}>
        <NeedSplitView need={activeNeed} headingId={headingId} />
      </div>
    </div>
  );
}
