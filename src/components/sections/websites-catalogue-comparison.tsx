import { ServiceBrowserFrame } from "@/components/sections/service-browser-frame";

/**
 * Static comparison: business website vs catalogue / assisted ordering.
 * Sample data only — no cart, payment, or live order actions.
 */
export function WebsitesCatalogueComparison() {
  return (
    <div className="mt-8">
      <p className="m-0 text-sm text-text-muted">
        Sample comparison — not a shop, checkout, or portfolio screenshot.
      </p>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        <figure className="m-0 min-w-0">
          <p className="m-0 mb-2.5 font-mono text-xs font-bold tracking-wider text-ink uppercase">
            01 · Business Website
          </p>
          <ServiceBrowserFrame title="business.example">
            <p className="m-0 font-bold text-ink">About our services</p>
            <ul className="mt-2.5 list-none space-y-1.5 p-0 text-sm text-text-body">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="text-brand-strong">
                  ✓
                </span>
                <span>What we do</span>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="text-brand-strong">
                  ✓
                </span>
                <span>Who it helps</span>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="text-brand-strong">
                  ✓
                </span>
                <span>How to enquire</span>
              </li>
            </ul>
            <p className="mt-3.5 m-0 inline-flex rounded-sm bg-ink px-3 py-1 text-xs font-semibold text-white">
              Send an enquiry →
            </p>
          </ServiceBrowserFrame>
          <figcaption className="mt-2.5 m-0 text-xs text-text-muted">
            Visitor understands the offer, then contacts you.
          </figcaption>
        </figure>

        <figure className="m-0 min-w-0">
          <p className="m-0 mb-2.5 font-mono text-xs font-bold tracking-wider text-brand-strong uppercase">
            02 · Catalogue / Assisted Ordering
          </p>
          <ServiceBrowserFrame title="catalogue.example">
            <p className="m-0 font-bold text-ink">Browse items</p>
            <ul className="mt-2.5 list-none space-y-2 p-0 text-sm text-text-body">
              <li className="rounded-sm border border-border-subtle bg-surface-muted px-3 py-2">
                Sample item A — ask about availability
              </li>
              <li className="rounded-sm border border-border-subtle bg-surface-muted px-3 py-2">
                Sample item B — ask about delivery
              </li>
            </ul>
            <p className="mt-3.5 m-0 inline-flex rounded-sm bg-brand px-3 py-1 text-xs font-semibold text-ink">
              Ask about an order →
            </p>
            <p className="mt-2 m-0 text-xs text-text-muted">
              Message starts a conversation. Your team confirms the order.
            </p>
          </ServiceBrowserFrame>
          <figcaption className="mt-2.5 m-0 text-xs text-text-muted">
            No automatic sale, cart, or payment on this illustration.
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
