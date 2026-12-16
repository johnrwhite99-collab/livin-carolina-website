import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const heading = "What's Your Charleston-Area Home Worth?";
const introduction =
  "Thinking about selling or simply curious about your home's value? Start with a free, preliminary home valuation.";

export const metadata: Metadata = buildMetadata({
  title: heading,
  description: introduction,
  path: "/sellers",
});

export default function SellersPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-gold-dark">
            For sellers
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-brand-black">
            {heading}
          </h1>
          <p className="mt-6 text-lg text-foreground/70">{introduction}</p>
          <ul className="mt-8 space-y-3 text-foreground/80">
            <li className="flex gap-3">
              <span className="text-brand-gold-dark">&#9679;</span>
              Get an initial estimate of your home&apos;s value.
            </li>
            <li className="flex gap-3">
              <span className="text-brand-gold-dark">&#9679;</span>
              Start planning your next move.
            </li>
            <li className="flex gap-3">
              <span className="text-brand-gold-dark">&#9679;</span>
              No obligation to list your home.
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-8 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-brand-black">Get my valuation</h2>
          <a
            href={siteConfig.sellerValuationUrl}
            className="mt-6 inline-block w-full rounded-full bg-brand-gold px-6 py-3 font-semibold text-brand-black transition-colors hover:bg-brand-gold-dark"
          >
            Get My Free Valuation
          </a>
          <p className="mt-3 text-xs text-foreground/50">
            Enter your property address on the next page to get started.
          </p>
        </div>
      </div>
    </div>
  );
}
