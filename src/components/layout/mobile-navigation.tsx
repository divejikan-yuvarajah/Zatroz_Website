"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import type {
  HeaderNavigation,
  NavDestination,
  ServicesNav,
} from "@/config/navigation";
import {
  HeaderNavLink,
  PlannedNavLabel,
} from "@/components/layout/header-nav-link";
import { BrandMark } from "@/components/layout/home-link";
import { DESKTOP_NAV_MEDIA } from "@/lib/navigation";
import { cn } from "@/lib/cn";

type CloseReason = "dismiss" | "navigate" | "breakpoint";

function isModifiedClick(event: MouseEvent<HTMLElement>): boolean {
  return (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

function isElementVisible(element: HTMLElement): boolean {
  return element.getClientRects().length > 0;
}

export function MobileNavigation({
  idPrefix,
  home,
  items,
  services,
  cta,
  pathnameOverride,
  fallbackFocusId,
  hideTriggerOnDesktop = true,
}: HeaderNavigation & {
  idPrefix: string;
  home: NavDestination;
  pathnameOverride?: string;
  fallbackFocusId: string;
  hideTriggerOnDesktop?: boolean;
}) {
  const livePath = usePathname();
  const pathname = pathnameOverride ?? livePath;
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeReasonRef = useRef<CloseReason>("dismiss");
  const lastPathRef = useRef(livePath);
  const isMountedRef = useRef(true);

  const dialogId = `${idPrefix}-mobile-dialog`;
  const titleId = `${idPrefix}-mobile-title`;

  const applyFocusPolicy = useCallback(
    (reason: CloseReason) => {
      if (reason === "navigate") {
        triggerRef.current?.blur();
        return;
      }

      if (reason === "breakpoint") {
        document
          .getElementById(fallbackFocusId)
          ?.focus({ preventScroll: true });
        return;
      }

      const trigger = triggerRef.current;
      if (trigger && isElementVisible(trigger)) {
        trigger.focus({ preventScroll: true });
        return;
      }

      document.getElementById(fallbackFocusId)?.focus({ preventScroll: true });
    },
    [fallbackFocusId],
  );

  const closeMenu = useCallback(
    (reason: CloseReason) => {
      closeReasonRef.current = reason;
      const dialog = dialogRef.current;
      if (dialog?.open) {
        dialog.close();
        return;
      }
      setOpen(false);
      applyFocusPolicy(reason);
    },
    [applyFocusPolicy],
  );

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) {
      return;
    }
    closeReasonRef.current = "dismiss";
    dialog.showModal();
    setOpen(true);
  }

  function onMaybeNavigate(event: MouseEvent<HTMLAnchorElement>) {
    if (isModifiedClick(event)) {
      return;
    }
    closeMenu("navigate");
  }

  function onDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeMenu("dismiss");
    }
  }

  function onNativeCancel() {
    closeReasonRef.current = "dismiss";
  }

  function onNativeClose() {
    if (isMountedRef.current) {
      setOpen(false);
      applyFocusPolicy(closeReasonRef.current);
    }
    closeReasonRef.current = "dismiss";
  }

  useEffect(() => {
    if (!open || !dialogRef.current?.open) {
      return;
    }
    const body = document.body;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (livePath === lastPathRef.current) {
      return;
    }
    lastPathRef.current = livePath;
    if (dialogRef.current?.open) {
      closeMenu("navigate");
    }
  }, [livePath, closeMenu]);

  useEffect(() => {
    if (!hideTriggerOnDesktop) {
      return;
    }

    const media = window.matchMedia(DESKTOP_NAV_MEDIA);
    function onBreakpointChange() {
      if (media.matches && dialogRef.current?.open) {
        closeMenu("breakpoint");
      }
    }

    media.addEventListener("change", onBreakpointChange);
    return () => media.removeEventListener("change", onBreakpointChange);
  }, [closeMenu, hideTriggerOnDesktop]);

  useEffect(() => {
    isMountedRef.current = true;
    const dialog = dialogRef.current;
    return () => {
      isMountedRef.current = false;
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  const hasServices = Boolean(
    services?.overview || (services && services.categories.length > 0),
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={cn(
          "ds-transition inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border border-border-subtle bg-surface px-3 py-2 text-sm font-semibold text-ink shadow-soft hover:border-border-hover hover:bg-surface-muted",
          hideTriggerOnDesktop && "lg:hidden",
        )}
        aria-expanded={open}
        aria-controls={dialogId}
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="size-4 text-ink"
        >
          <path
            d="M3 5.5h14M3 10h14M3 14.5h14"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
        <span>Menu</span>
      </button>
      <dialog
        ref={dialogRef}
        id={dialogId}
        className="mobile-nav-dialog"
        aria-labelledby={titleId}
        onClick={onDialogClick}
        onCancel={onNativeCancel}
        onClose={onNativeClose}
      >
        <div className="mobile-nav-panel">
          <div className="flex items-center justify-between gap-3 border-b border-border-subtle pb-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <BrandMark size="sm" />
              <h2
                id={titleId}
                className="m-0 min-w-0 text-sm font-extrabold tracking-[0.06em] text-ink uppercase"
              >
                Zatroz Navigation
              </h2>
            </div>
            <button
              type="button"
              className="ds-transition inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-sm border border-border-subtle bg-surface-muted px-3 py-1.5 text-xs font-semibold text-ink hover:bg-border-subtle/50"
              onClick={() => closeMenu("dismiss")}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="size-3.5"
              >
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
              <span>Close</span>
            </button>
          </div>
          <nav aria-label="Primary" className="mt-5 flex-1">
            <ul className="m-0 flex list-none flex-col divide-y divide-border-subtle/70 p-0">
              <li className="min-w-0 py-1.5">
                <HeaderNavLink
                  item={home}
                  pathname={pathname}
                  onNavigate={onMaybeNavigate}
                />
              </li>
              {hasServices && services ? (
                <MobileServices
                  idPrefix={idPrefix}
                  services={services}
                  pathname={pathname}
                  onNavigate={onMaybeNavigate}
                />
              ) : null}
              {items.map((item) => (
                <li key={item.id} className="min-w-0 py-1.5">
                  <HeaderNavLink
                    item={item}
                    pathname={pathname}
                    onNavigate={onMaybeNavigate}
                  />
                </li>
              ))}
            </ul>

            {cta ? (
              <div className="mt-6 border-t border-border-subtle pt-5">
                {cta.implemented ? (
                  <ButtonLink
                    href={cta.path}
                    className="w-full"
                    onClick={onMaybeNavigate}
                  >
                    {cta.label}
                  </ButtonLink>
                ) : (
                  <PlannedNavLabel label={cta.label} />
                )}
              </div>
            ) : null}
          </nav>
        </div>
      </dialog>
    </>
  );
}

function MobileServices({
  idPrefix,
  services,
  pathname,
  onNavigate,
}: {
  idPrefix: string;
  services: ServicesNav;
  pathname: string;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { overview, categories } = services;
  const [expanded, setExpanded] = useState(true);
  const subListId = `${idPrefix}-mobile-services-list`;

  return (
    <li className="min-w-0 py-2">
      <div className="flex items-center justify-between gap-2">
        {overview ? (
          <HeaderNavLink
            item={overview}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        ) : (
          <span className="px-3 py-1.5 text-sm font-semibold text-ink">
            Services
          </span>
        )}
        {categories.length > 0 ? (
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={subListId}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-sm px-2.5 py-1 text-xs font-medium text-text-muted hover:bg-surface-muted hover:text-ink"
          >
            <span>Categories</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className={cn(
                "size-3.5 transition-transform duration-150",
                expanded && "rotate-180 text-brand-strong",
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
        ) : null}
      </div>
      {categories.length > 0 ? (
        <ul
          id={subListId}
          hidden={!expanded}
          className="mt-1.5 ml-3 list-none space-y-1 border-l-2 border-brand-border p-0 pl-3"
        >
          {categories.map((item) => (
            <li key={item.id} className="min-w-0">
              <HeaderNavLink
                item={item}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}
