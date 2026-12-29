import type { AdminDashboardData } from "@/server/admin/dashboard";
import type { AdminShortcut } from "@/lib/admin/nav";
import { ButtonLink } from "@/components/ui/button-link";

export type AdminDashboardViewProps = {
  data: AdminDashboardData;
  shortcuts: readonly AdminShortcut[];
};

function CountCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: number;
  hint: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-6 shadow-card">
      <p className="m-0 font-mono text-xs font-semibold tracking-wider text-text-muted uppercase">
        {label}
      </p>
      <p className="mt-2 m-0 text-3xl font-extrabold tracking-tight text-ink tabular-nums">
        {value}
      </p>
      <p className="ds-support mt-2 m-0">{hint}</p>
    </div>
  );
}

export function AdminDashboardView({
  data,
  shortcuts,
}: AdminDashboardViewProps) {
  return (
    <div className="flex flex-col gap-10">
      <header>
        <p className="t-eyebrow mb-2">Studio Operations</p>
        <h1 className="m-0 text-3xl font-extrabold tracking-tight text-ink">
          Dashboard
        </h1>
        <p className="mt-2 max-w-prose text-sm text-text-body">
          Portfolio content status from MongoDB. Counts are real collection
          queries — empty collections show zero, not sample data.
        </p>
      </header>

      {!data.ok ? (
        <div
          className="rounded-xl border border-[#fde68a] bg-warning-soft p-5 text-warning shadow-soft"
          role="status"
        >
          <p className="m-0 font-bold">Dashboard counts unavailable</p>
          <p className="mt-1 m-0 text-sm">{data.detail}</p>
        </div>
      ) : (
        <>
          <section aria-labelledby="admin-counts-heading">
            <h2 id="admin-counts-heading" className="sr-only">
              Content counts
            </h2>
            <div className="grid gap-5 sm:grid-cols-3">
              <CountCard
                label="Drafts"
                value={data.counts.drafts}
                hint="No published summary yet"
              />
              <CountCard
                label="Published"
                value={data.counts.published}
                hint="Published summary revision set"
              />
              <CountCard
                label="Needs attention"
                value={data.counts.needingReview}
                hint="Content jobs queued, leased, or failed"
              />
            </div>
            <p className="ds-support mt-4">
              Open{" "}
              <a
                href="/admin/jobs"
                className="font-semibold text-brand-strong underline underline-offset-4"
              >
                Content jobs
              </a>{" "}
              to run the refresh worker or re-queue failed work.
            </p>
          </section>

          <section
            aria-labelledby="admin-recent-heading"
            className="rounded-xl border border-border-subtle bg-surface p-6 shadow-card"
          >
            <h2
              id="admin-recent-heading"
              className="m-0 text-lg font-bold text-ink"
            >
              Recent edits
            </h2>
            {data.recentEdits.length === 0 ? (
              <p className="ds-support mt-3">
                No audit events yet. Activity appears here after editors save
                drafts and owners publish.
              </p>
            ) : (
              <ul className="mt-4 list-none divide-y divide-border-subtle border-t border-border-subtle p-0">
                {data.recentEdits.map((edit) => (
                  <li
                    key={edit.id}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="m-0 font-semibold text-ink">
                        {edit.action}{" "}
                        <span className="font-normal text-text-muted">
                          · {edit.targetType}
                        </span>
                      </p>
                      <p className="m-0 truncate font-mono text-xs text-text-muted">
                        {edit.targetId || "—"} · {edit.outcome}
                      </p>
                    </div>
                    <time
                      className="shrink-0 font-mono text-xs text-text-muted tabular-nums"
                      dateTime={edit.createdAtIso}
                    >
                      {edit.createdAtIso
                        .replace("T", " ")
                        .replace(/\.\d+Z$/, " UTC")}
                    </time>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      <section aria-labelledby="admin-shortcuts-heading">
        <h2
          id="admin-shortcuts-heading"
          className="m-0 text-lg font-bold text-ink"
        >
          Shortcuts
        </h2>
        <ul className="mt-4 grid list-none gap-5 p-0 sm:grid-cols-2">
          {shortcuts.map((shortcut) => (
            <li
              key={shortcut.id}
              className="ds-transition flex min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6 shadow-soft hover:border-brand-border-hover"
            >
              <div>
                <p className="m-0 font-bold text-ink">{shortcut.label}</p>
                <p className="ds-support mt-1.5 m-0">{shortcut.description}</p>
              </div>
              <div className="mt-4 border-t border-border-subtle pt-4">
                {shortcut.available ? (
                  <ButtonLink
                    href={shortcut.href}
                    variant="secondary"
                    size="compact"
                  >
                    Open →
                  </ButtonLink>
                ) : (
                  <p className="m-0 text-xs text-text-muted">
                    Not available yet · planned path{" "}
                    <code>{shortcut.href}</code>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
