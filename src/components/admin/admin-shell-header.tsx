"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandMark } from "@/components/layout/home-link";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import type { AdminNavItem } from "@/lib/admin/nav";
import { cn } from "@/lib/cn";

export type AdminShellHeaderProps = {
  email: string | null;
  role: string | null;
  navItems: readonly AdminNavItem[];
};

export function AdminShellHeader({
  email,
  role,
  navItems,
}: AdminShellHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    await authClient.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-[40] border-b border-border-subtle bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-gutter py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <BrandMark size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="m-0 text-sm font-extrabold tracking-[0.06em] text-ink uppercase">
                Zatroz Console
              </p>
              {role ? (
                <span className="rounded-full border border-brand-border bg-brand-soft px-2 py-0.5 font-mono text-[10px] font-bold text-brand-strong uppercase">
                  {role}
                </span>
              ) : null}
            </div>
            <p className="m-0 truncate text-xs text-text-muted">
              {email ?? "Signed in"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="ds-transition inline-flex min-h-9 items-center rounded-sm border border-border-subtle bg-surface-muted px-3 py-1.5 text-xs font-semibold text-ink no-underline hover:bg-surface-subtle"
          >
            Public site ↗
          </Link>
          <Button
            type="button"
            variant="secondary"
            size="compact"
            onClick={() => void signOut()}
          >
            Sign out
          </Button>
        </div>
      </div>
      <nav
        aria-label="Admin"
        className="mx-auto w-full max-w-6xl overflow-x-auto overscroll-x-contain border-t border-border-subtle/70 px-gutter py-2 [-webkit-overflow-scrolling:touch]"
      >
        <ul className="m-0 flex min-w-0 list-none gap-1 p-0">
          {navItems.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
            if (item.comingLater) {
              return (
                <li key={item.id}>
                  <span
                    className="inline-flex min-h-9 items-center px-3 text-xs font-medium text-text-muted/75"
                    title={item.comingLaterNote}
                  >
                    {item.label}
                    <span className="sr-only"> (coming later)</span>
                  </span>
                </li>
              );
            }
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={cn(
                    "ds-transition inline-flex min-h-9 items-center rounded-sm px-3 py-1.5 text-xs font-semibold no-underline",
                    active
                      ? "bg-brand-soft text-ink ring-1 ring-inset ring-brand-border"
                      : "text-text-muted hover:bg-surface-muted hover:text-ink",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
