import Link from "next/link";
import { Container } from "@/components/ui/container";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { HomeLink } from "@/components/layout/home-link";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { getImplementedNavDestinations } from "@/config/navigation";
import { publicRoutes } from "@/config/routes";
import {
  getPublicHomeDestination,
  getPublicNavigation,
} from "@/server/content";

export function SiteHeader() {
  const navigation = getPublicNavigation();
  const home = getPublicHomeDestination();
  const noscriptItems = getImplementedNavDestinations(navigation);

  return (
    <header className="sticky top-0 z-[40] bg-surface/95 backdrop-blur-md">
      {/* SEYVIXA signature dark enterprise announcement strip */}
      <div className="border-b border-border-inverse bg-ink px-gutter py-2 text-center text-xs text-text-inverse-body">
        <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-inverse-muted">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-success-vivid"
            />
            <span>Zatroz Studio</span>
          </span>
          <span className="font-semibold text-text-inverse">
            Websites, Business Systems &amp; Reviewed AI Automation.
          </span>
          {publicRoutes.contact.implemented ? (
            <Link
              href={publicRoutes.contact.path}
              className="inline-flex items-center gap-1 font-semibold text-brand-on-dark no-underline transition-colors hover:text-text-inverse"
            >
              <span>Start a project</span>
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </div>

      {/* Main 64px frosted-glass navigation bar */}
      <div className="border-b border-border-subtle pt-[env(safe-area-inset-top,0px)]">
        <Container>
          <div className="flex min-h-16 items-center justify-between gap-6 py-2">
            <div className="flex min-w-0 flex-1 items-center gap-8">
              <HomeLink id="site-home-link" />
              <DesktopNavigation
                className="hidden flex-1 lg:block"
                idPrefix="site"
                {...navigation}
              />
            </div>
            <MobileNavigation
              idPrefix="site"
              home={home}
              fallbackFocusId="site-home-link"
              {...navigation}
            />
          </div>
          {noscriptItems.length > 0 ? (
            <noscript>
              <nav
                aria-label="Primary"
                className="border-t border-border-subtle py-3 lg:hidden"
              >
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {noscriptItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.path}
                        className="inline-flex min-h-10 items-center text-sm font-medium text-ink"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </noscript>
          ) : null}
        </Container>
      </div>
    </header>
  );
}
