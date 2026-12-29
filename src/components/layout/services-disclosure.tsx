"use client";

import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import type { NavDestination } from "@/config/navigation";
import { HeaderNavLink } from "@/components/layout/header-nav-link";
import { getNavLinkState } from "@/lib/navigation";
import { cn } from "@/lib/cn";

const SERVICE_DESCRIPTIONS: Readonly<Record<string, string>> = {
  websitesEcommerce: "Business websites, product catalogues, and enquiry flows",
  webMobileApps: "Focused web and mobile applications for core tasks",
  businessSystems: "Sales, stock, reporting, and daily team operations",
  aiAutomation: "Rule-based and AI-assisted workflows with human review",
  customSoftware: "Tailored software and integrations for unique processes",
  uiUxDesign: "User journeys, wireframes, prototypes, and interface systems",
};

function ServiceCategoryIcon({ id }: { id: string }) {
  switch (id) {
    case "websitesEcommerce":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="size-4"
          aria-hidden="true"
        >
          <rect
            x="2.5"
            y="4"
            width="15"
            height="12"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M2.5 7.5h15" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "webMobileApps":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="size-4"
          aria-hidden="true"
        >
          <rect
            x="5.5"
            y="2.5"
            width="9"
            height="15"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="10" cy="14.5" r="0.9" fill="currentColor" />
        </svg>
      );
    case "businessSystems":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="size-4"
          aria-hidden="true"
        >
          <path
            d="M4 6.5h12M4 10h12M4 13.5h8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "aiAutomation":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="size-4"
          aria-hidden="true"
        >
          <circle
            cx="5"
            cy="10"
            r="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="15"
            cy="6"
            r="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="15"
            cy="14"
            r="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M7 9.2L13 6.8M7 10.8l6 2.4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "customSoftware":
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="size-4"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="3"
            width="5.5"
            height="5.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="11.5"
            y="3"
            width="5.5"
            height="5.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="3"
            y="11.5"
            width="5.5"
            height="5.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="11.5"
            y="11.5"
            width="5.5"
            height="5.5"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="size-4"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="4"
            width="14"
            height="12"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M6.5 8h7M6.5 11.5h4.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function ServicesDisclosure({
  idPrefix,
  pathname,
  overview,
  categories,
}: {
  idPrefix: string;
  pathname: string;
  overview: NavDestination | null;
  categories: NavDestination[];
}) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = `${idPrefix}-services-panel`;
  const showToggle = categories.length > 0;

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Node &&
        rootRef.current &&
        !rootRef.current.contains(target)
      ) {
        setOpen(false);
        setPinned(false);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !open) return;
    event.preventDefault();
    setOpen(false);
    setPinned(false);
    buttonRef.current?.focus();
  }

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget;
    if (next instanceof Node && rootRef.current?.contains(next)) {
      return;
    }
    setOpen(false);
    setPinned(false);
  }

  function onPointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setOpen(true);
    }
  }

  function onPointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || pinned) return;
    setOpen(false);
  }

  if (!overview && categories.length === 0) {
    return null;
  }

  if (!showToggle && overview) {
    return <HeaderNavLink item={overview} pathname={pathname} />;
  }

  const overviewState = overview
    ? getNavLinkState(pathname, overview.path)
    : { isCurrent: false, isSection: false };
  const isActive = overviewState.isCurrent || overviewState.isSection;

  return (
    <div
      ref={rootRef}
      className="relative flex items-center"
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    >
      <button
        ref={buttonRef}
        type="button"
        className={cn(
          "ds-transition inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-sm px-3 py-1.5 text-sm font-medium",
          isActive
            ? "bg-brand-soft/80 font-semibold text-ink ring-1 ring-inset ring-brand-border"
            : "text-text-muted hover:bg-surface-muted hover:text-ink",
        )}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          if (open && !pinned) {
            setPinned(true);
            return;
          }
          setOpen((value) => !value);
          setPinned((value) => !value && !open);
        }}
      >
        <span>{overview?.label ?? "Services"}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className={cn(
            "size-3.5 opacity-70 transition-transform duration-150",
            open && "rotate-180 text-brand opacity-100",
          )}
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute top-full left-0 z-[50] w-[min(23rem,calc(100dvw-2rem))] pt-2"
      >
        <div className="rounded-lg border border-border-subtle bg-surface p-2 shadow-lift">
          {overview && overview.implemented ? (
            <div className="mb-1.5 border-b border-border-subtle pb-1.5">
              <Link
                href={overview.path}
                aria-current={overviewState.isCurrent ? "page" : undefined}
                onClick={() => {
                  setOpen(false);
                  setPinned(false);
                }}
                className="group flex items-center justify-between gap-3 rounded-sm bg-surface-muted/70 px-3 py-2.5 text-left no-underline transition-colors hover:bg-brand-soft/70"
              >
                <div>
                  <span className="block text-xs font-bold tracking-tight text-ink group-hover:text-brand">
                    All Services Overview
                  </span>
                  <span className="mt-0.5 block text-[11px] text-text-muted">
                    Compare all capabilities &amp; business needs
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="text-sm font-semibold text-brand transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          ) : null}

          <ul className="m-0 list-none space-y-0.5 p-0">
            {categories.map((item) => {
              if (!item.implemented) {
                return (
                  <li
                    key={item.id}
                    className="px-2.5 py-2 text-xs text-text-muted"
                  >
                    {item.label} (Planned)
                  </li>
                );
              }
              const { isCurrent } = getNavLinkState(pathname, item.path);
              const desc =
                SERVICE_DESCRIPTIONS[item.id] ??
                "Scoped delivery tailored to your workflow";
              const isHash = item.path.startsWith("#");
              const content = (
                <>
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-sm bg-brand-soft text-brand-strong transition-colors group-hover:bg-brand group-hover:text-ink">
                    <ServiceCategoryIcon id={item.id} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-ink transition-colors group-hover:text-brand-strong">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-text-muted">
                      {desc}
                    </span>
                  </span>
                </>
              );

              return (
                <li key={item.id} className="min-w-0">
                  {isHash ? (
                    <a
                      href={item.path}
                      onClick={() => {
                        setOpen(false);
                        setPinned(false);
                      }}
                      className="group flex items-start gap-3 rounded-sm p-2 text-left no-underline transition-colors hover:bg-surface-muted"
                    >
                      {content}
                    </a>
                  ) : (
                    <Link
                      href={item.path}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => {
                        setOpen(false);
                        setPinned(false);
                      }}
                      className={cn(
                        "group flex items-start gap-3 rounded-sm p-2 text-left no-underline transition-colors hover:bg-surface-muted",
                        isCurrent &&
                          "bg-brand-soft/60 ring-1 ring-inset ring-brand-border",
                      )}
                    >
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
