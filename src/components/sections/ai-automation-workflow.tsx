/**
 * Illustrative automation path with a human review step and exception branch.
 * Semantic text + CSS only — not a form, chatbot, or live runner.
 */
export function AiAutomationWorkflow() {
  const steps = [
    {
      id: "receive",
      title: "Request received",
      detail: "Sample enquiry or document arrives for the agreed workflow.",
    },
    {
      id: "check",
      title: "Required fields checked",
      detail:
        "Rules confirm whether enough information is present to continue.",
    },
    {
      id: "draft",
      title: "Draft prepared",
      detail:
        "A draft extraction, label, or reply is prepared for review — not sent automatically.",
    },
    {
      id: "review",
      title: "Person reviews",
      detail:
        "A named reviewer accepts, edits, or rejects. This step is required, not optional decoration.",
    },
    {
      id: "action",
      title: "Approved action",
      detail:
        "Only after review does the agreed next action happen in your process.",
    },
  ] as const;

  return (
    <div className="mt-8">
      <p className="m-0 text-sm text-text-muted">
        Illustrative workflow — not a functioning customer form or production
        integration. No model API or upload runs on this page.
      </p>

      <ol className="mt-5 list-none space-y-3 p-0">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className="flex items-start gap-4 rounded-lg border border-border-subtle bg-surface p-4 shadow-soft"
          >
            <span
              aria-hidden="true"
              className={
                step.id === "review"
                  ? "flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-ink"
                  : "flex size-8 shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-tint font-mono text-xs font-bold text-brand-strong"
              }
            >
              0{index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="m-0 font-bold text-ink">{step.title}</p>
                {step.id === "review" ? (
                  <span className="rounded-full border border-brand-border bg-brand-soft px-2.5 py-0.5 font-mono text-[10px] font-bold text-brand-strong uppercase">
                    Human Checkpoint
                  </span>
                ) : null}
              </div>
              <p className="mt-1 m-0 text-sm text-text-body">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-4 rounded-lg border border-[#fde68a] bg-warning-soft p-4">
        <p className="m-0 font-mono text-xs font-bold tracking-wider text-warning uppercase">
          Exception Path — Missing Information
        </p>
        <p className="mt-1.5 m-0 text-sm text-text-body">
          If required fields are missing after the check step, the workflow
          stops for a person to request clarification. It does not invent facts
          or grant the system new permissions from the document text.
        </p>
      </div>
    </div>
  );
}
