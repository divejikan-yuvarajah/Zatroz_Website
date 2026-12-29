"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getNavLinkState } from "@/lib/navigation";
import { cn } from "@/lib/cn";

export function BrandMark({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const boxClass =
    size === "sm" ? "size-7" : size === "lg" ? "size-9" : "size-8";
  const iconClass =
    size === "sm" ? "size-4" : size === "lg" ? "size-5" : "size-4";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-sm bg-brand text-ink shadow-soft transition-transform duration-200 group-hover:scale-105",
        boxClass,
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={iconClass}
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2.5 20.2 7.25 20.2 16.75 12 21.5 3.8 16.75 3.8 7.25 12 2.5" />
        <path d="M8.75 9.25h6.5l-6.5 5.5h6.5" />
      </svg>
    </span>
  );
}

export function HomeLink({
  className,
  pathnameOverride,
  id,
  tone = "light",
}: {
  className?: string;
  pathnameOverride?: string;
  id?: string;
  tone?: "light" | "inverse";
}) {
  const livePath = usePathname();
  const { isCurrent } = getNavLinkState(pathnameOverride ?? livePath, "/");

  return (
    <Link
      id={id}
      href="/"
      className={cn(
        "group inline-flex min-h-11 items-center gap-2.5 no-underline select-none",
        tone === "inverse" ? "text-text-inverse" : "text-ink",
        className,
      )}
      aria-label="Zatroz home"
      aria-current={isCurrent ? "page" : undefined}
    >
      <BrandMark size="md" />
      <span className="inline-flex items-center gap-1.5">
        <span className="text-[1.0625rem] font-extrabold tracking-[0.06em] uppercase">
          Zatroz
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-full",
            tone === "inverse" ? "bg-brand-on-dark" : "bg-brand",
          )}
        />
      </span>
    </Link>
  );
}
