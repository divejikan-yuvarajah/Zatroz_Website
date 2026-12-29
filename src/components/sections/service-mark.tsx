import type { ServiceSlug } from "@/types/content";
import { cn } from "@/lib/cn";

/**
 * SEYVIXA AiCapabilitiesSection-styled accented icon container for services.
 * aria-hidden — titles carry the accessible name.
 */
export function ServiceMark({
  slug,
  className,
}: {
  slug: ServiceSlug | string;
  className?: string;
}) {
  const icon = (() => {
    switch (slug) {
      case "websites-ecommerce":
        return (
          <svg className="size-5" viewBox="0 0 24 24" fill="none">
            <rect
              x="3"
              y="5"
              width="18"
              height="14"
              rx="2.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path d="M3 9.5h18" stroke="currentColor" strokeWidth="1.75" />
            <circle cx="6.5" cy="7.25" r="0.9" fill="currentColor" />
            <circle cx="9.5" cy="7.25" r="0.9" fill="currentColor" />
          </svg>
        );
      case "web-mobile-apps":
        return (
          <svg className="size-5" viewBox="0 0 24 24" fill="none">
            <rect
              x="7"
              y="2.5"
              width="10"
              height="19"
              rx="2.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M10.5 5.5h3"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <circle cx="12" cy="18" r="1" fill="currentColor" />
          </svg>
        );
      case "business-systems":
        return (
          <svg className="size-5" viewBox="0 0 24 24" fill="none">
            <rect
              x="3.5"
              y="4"
              width="17"
              height="16"
              rx="2.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M7.5 9h9M7.5 12.5h9M7.5 16h5.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        );
      case "ai-automation":
        return (
          <svg className="size-5" viewBox="0 0 24 24" fill="none">
            <circle
              cx="5.5"
              cy="12"
              r="2.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <circle
              cx="18.5"
              cy="6.5"
              r="2.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <circle
              cx="18.5"
              cy="17.5"
              r="2.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M8 11l8-3.5M8 13l8 3.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        );
      case "custom-software":
        return (
          <svg className="size-5" viewBox="0 0 24 24" fill="none">
            <rect
              x="3.5"
              y="3.5"
              width="7"
              height="7"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <rect
              x="13.5"
              y="3.5"
              width="7"
              height="7"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <rect
              x="3.5"
              y="13.5"
              width="7"
              height="7"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <rect
              x="13.5"
              y="13.5"
              width="7"
              height="7"
              rx="1.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </svg>
        );
      case "ui-ux-design":
        return (
          <svg className="size-5" viewBox="0 0 24 24" fill="none">
            <rect
              x="3.5"
              y="4.5"
              width="17"
              height="15"
              rx="2.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M7.5 9h8M7.5 12.5h5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <rect
              x="7.5"
              y="15.25"
              width="6"
              height="2"
              rx="0.75"
              fill="currentColor"
            />
          </svg>
        );
      default:
        return (
          <svg className="size-5" viewBox="0 0 24 24" fill="none">
            <rect
              x="4.5"
              y="4.5"
              width="15"
              height="15"
              rx="2.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </svg>
        );
    }
  })();

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-md border border-brand-border bg-brand-tint text-brand-strong shadow-soft",
        className,
      )}
    >
      {icon}
    </span>
  );
}
