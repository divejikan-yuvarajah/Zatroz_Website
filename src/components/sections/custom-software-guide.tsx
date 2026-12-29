/**
 * Build / configure / integrate decision guide plus a labelled system map.
 * Accessible HTML — not a live product, vendor logo wall, or case study.
 */
export function CustomSoftwareGuide() {
  const rows = [
    {
      approach: "Configure an existing product",
      fit: "The product already covers most of the workflow with settings and permissions.",
      tradeoffs:
        "You accept the vendor’s model and limits. Unusual rules may still need workarounds.",
      needed:
        "Product name, current plan limits, admin access for assessment, and the gaps that remain.",
    },
    {
      approach: "Integrate existing tools",
      fit: "Several tools each do part of the job and can exchange data through available APIs or exports.",
      tradeoffs:
        "Reliability depends on each vendor’s API. Failures and rate limits need handling.",
      needed:
        "Authorized access, API or export docs, and which system remains the source of truth.",
    },
    {
      approach: "Develop a tailored application",
      fit: "Requirements need behaviour that configuration and light integration cannot support well.",
      tradeoffs:
        "More discovery and ownership responsibility. Not automatically cheaper or faster.",
      needed:
        "Workflow examples, roles, constraints, acceptance criteria, and decision makers.",
    },
  ] as const;

  return (
    <div className="mt-8 space-y-10">
      <div>
        <h3 className="ds-h3 m-0">Build, configure, integrate, or buy</h3>
        <p className="mt-2 m-0 text-sm text-text-muted">
          Parallel comparison for discussion — not scored rankings or price
          bands.
        </p>

        <div
          className="mt-4 hidden overflow-x-auto overscroll-x-contain rounded-lg border border-border-subtle bg-surface shadow-soft lg:block"
          role="region"
          aria-label="Approach comparison table"
          tabIndex={0}
        >
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparison of configuring a product, integrating tools, and
              developing tailored software
            </caption>
            <thead>
              <tr className="border-b border-border-subtle bg-surface-muted">
                <th
                  scope="col"
                  className="px-4 py-3 font-mono text-xs font-bold tracking-wider text-ink uppercase"
                >
                  Approach
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-mono text-xs font-bold tracking-wider text-ink uppercase"
                >
                  Fit
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-mono text-xs font-bold tracking-wider text-ink uppercase"
                >
                  Trade-offs
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-mono text-xs font-bold tracking-wider text-ink uppercase"
                >
                  Information needed
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {rows.map((row) => (
                <tr key={row.approach} className="align-top">
                  <th
                    scope="row"
                    className="px-4 py-3.5 font-semibold text-ink"
                  >
                    {row.approach}
                  </th>
                  <td className="px-4 py-3.5 text-text-body">{row.fit}</td>
                  <td className="px-4 py-3.5 text-text-body">
                    {row.tradeoffs}
                  </td>
                  <td className="px-4 py-3.5 text-text-body">{row.needed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-5 grid list-none gap-4 p-0 lg:hidden">
          {rows.map((row) => (
            <li
              key={`stack-${row.approach}`}
              className="rounded-lg border border-border-subtle bg-surface p-4 shadow-soft"
            >
              <p className="m-0 font-bold text-ink">{row.approach}</p>
              <p className="mt-2 m-0 text-sm text-text-body">
                <span className="font-semibold text-ink">Fit: </span>
                {row.fit}
              </p>
              <p className="mt-2 m-0 text-sm text-text-body">
                <span className="font-semibold text-ink">Trade-offs: </span>
                {row.tradeoffs}
              </p>
              <p className="mt-2 m-0 text-sm text-text-body">
                <span className="font-semibold text-ink">
                  Information needed:{" "}
                </span>
                {row.needed}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="ds-h3 m-0">Illustrative system relationship</h3>
        <p className="mt-2 m-0 text-sm text-text-muted">
          Integrations depend on available APIs and access. No vendor logos or
          certifications shown.
        </p>

        <ol className="mt-4 grid list-none gap-4 p-0 md:grid-cols-3">
          <li className="rounded-lg border border-border-subtle bg-surface p-5 shadow-soft">
            <p className="t-eyebrow m-0">01 · Existing System</p>
            <p className="mt-2 m-0 font-bold text-ink">Source records</p>
            <p className="mt-1.5 m-0 text-sm text-text-body">
              Sample: orders or tickets you already keep elsewhere.
            </p>
          </li>
          <li className="rounded-lg border border-brand-border bg-surface p-5 shadow-soft">
            <p className="t-eyebrow m-0">02 · Tailored Application</p>
            <p className="mt-2 m-0 font-bold text-ink">Agreed workflow</p>
            <p className="mt-1.5 m-0 text-sm text-text-body">
              Sample: apply your rules, then pause for a person when needed.
            </p>
          </li>
          <li className="rounded-lg border border-border-subtle bg-surface p-5 shadow-soft">
            <p className="t-eyebrow m-0">03 · Output Surface</p>
            <p className="mt-2 m-0 font-bold text-ink">Destination</p>
            <p className="mt-1.5 m-0 text-sm text-text-body">
              Sample: a report view or message your team agreed to receive.
            </p>
          </li>
        </ol>

        <p className="mt-4 m-0 rounded-lg border border-brand-border bg-brand-soft/60 px-4 py-3 text-sm text-text-body">
          <span className="font-bold text-ink">Human review: </span>
          Where an automated update would be risky, a named person confirms
          before the destination changes. This diagram does not call any live
          API.
        </p>
      </div>
    </div>
  );
}
