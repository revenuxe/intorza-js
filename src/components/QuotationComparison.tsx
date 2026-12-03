"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, FileCheck2, Layers, Sparkles } from "lucide-react";
import {
  comparisonAxes,
  comparisonReviewedOn,
  intorzaComparison,
  quotationCompetitors,
} from "@/data/quotation-comparison";
import { PRO_MONTHLY_PRICE } from "@/lib/site";

const reasons = [
  {
    icon: Sparkles,
    title: "A smarter starting point",
    text: "Upload a floor plan or describe the brief. Turn the generated draft into your own proposal by checking rooms, specifications, quantities and rates.",
    href: "/ai-quotation-builder",
    link: "Explore AI quotation drafting",
  },
  {
    icon: Layers,
    title: "A straightforward daily workflow",
    text: "Build the scope room by room, reuse your rates and choose your layout. Keep costing, branding and payment terms in the same quotation workflow.",
    href: "#gst-and-payments",
    link: "See GST and payment details",
  },
  {
    icon: FileCheck2,
    title: "Keep the accepted work connected",
    text: "Move from the client decision into projects and invoicing. Record verified part payments, issue receipts and keep the remaining balance visible.",
    href: "/interior-invoice-software",
    link: "Explore connected invoicing",
  },
];

export default function QuotationComparison({ embedded = false }: { embedded?: boolean }) {
  const [selectedId, setSelectedId] = useState(quotationCompetitors[0].id);
  const selected =
    quotationCompetitors.find((competitor) => competitor.id === selectedId) ??
    quotationCompetitors[0];

  return (
    <section
      id={embedded ? undefined : "compare-quotation-tools"}
      aria-labelledby="quotation-comparison-title"
      className="section-padding scroll-mt-24 border-b border-border"
    >
      <div className="container-custom">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div className="max-w-3xl">
            <h2
              id="quotation-comparison-title"
              className="font-display text-3xl font-bold leading-tight md:text-4xl lg:text-5xl"
            >
              Compare the tools.
              <br />
              <span className="text-primary">Find your reason to choose Intorza.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              AI, GST and a good-looking proposal matter. So does what happens after your client
              says yes. Compare the workflows that shape your studio’s day.
            </p>
          </div>
          <div className="border-l-4 border-primary pl-5">
            <p className="font-display text-3xl font-bold">7 alternatives</p>
            <p className="mt-2 text-sm text-muted-foreground">Official product pages reviewed</p>
            <p className="mt-1 text-sm text-muted-foreground">{comparisonReviewedOn}</p>
          </div>
        </div>

        <fieldset className="mt-12 min-w-0">
          <legend className="mb-4 font-semibold">Compare Intorza with</legend>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {quotationCompetitors.map((competitor) => (
              <button
                key={competitor.id}
                type="button"
                aria-pressed={selected.id === competitor.id}
                aria-controls="quotation-comparison-panel"
                onClick={() => setSelectedId(competitor.id)}
                className={`min-h-11 border px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${selected.id === competitor.id ? "border-border bg-foreground text-background" : "border-border bg-background text-foreground hover:border-border"}`}
              >
                {competitor.name}
              </button>
            ))}
          </div>
        </fieldset>

        <div id="quotation-comparison-panel" className="mt-6 border border-border">
          <div className="grid gap-6 border-b border-border bg-muted/40 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr]">
            <div aria-live="polite" aria-atomic="true">
              <h3 className="font-display text-2xl font-bold">Intorza vs {selected.name}</h3>
              <p className="mt-3 font-semibold text-primary">{selected.focus}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{selected.summary}</p>
            </div>
            <div className="border-l-4 border-primary pl-5">
              <p className="font-semibold">When Intorza fits your studio</p>
              <p className="mt-3 leading-relaxed">{selected.intorzaFit}</p>
            </div>
          </div>

          <table className="w-full table-fixed text-left">
            <caption className="sr-only">
              Published workflow comparison: Intorza and {selected.name}. Capabilities may vary by
              plan.
            </caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="hidden w-[22%] p-5 text-sm font-semibold md:table-cell">
                  Your workflow
                </th>
                <th scope="col" className="bg-primary/10 p-4 sm:p-6">
                  <span className="font-display text-xl font-bold">Intorza</span>
                  <span className="mt-1 block text-sm font-normal text-muted-foreground">
                    Quotation to project billing
                  </span>
                </th>
                <th scope="col" className="p-4 sm:p-6">
                  <span className="break-words font-display text-xl font-bold">
                    {selected.name}
                  </span>
                  <span className="mt-1 block text-sm font-normal text-muted-foreground">
                    Published capabilities
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonAxes.map((axis) => (
                <tr key={axis.key} className="border-b border-border align-top">
                  <th scope="row" className="hidden p-5 text-sm font-semibold md:table-cell">
                    {axis.label}
                  </th>
                  <td className="bg-primary/5 p-4 text-sm leading-relaxed sm:p-6 sm:text-base">
                    <span className="mb-2 block font-semibold md:hidden">{axis.label}</span>
                    {intorzaComparison[axis.key]}
                  </td>
                  <td className="p-4 text-sm leading-relaxed text-muted-foreground sm:p-6 sm:text-base">
                    <span className="mb-2 block font-semibold text-foreground md:hidden">
                      {axis.label}
                    </span>
                    {selected.features[axis.key]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="grid gap-5 bg-muted/30 p-6 sm:p-8 lg:grid-cols-2">
            <p className="text-sm leading-relaxed">
              <span className="font-semibold">Where {selected.name} may fit: </span>
              {selected.consider}
            </p>
            <div>
              <p className="text-sm font-semibold">Check the source</p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-3">
                {selected.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm underline underline-offset-4 hover:text-primary"
                    >
                      {selected.name}: {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-5 max-w-4xl text-sm leading-relaxed text-muted-foreground">
          Based on public vendor descriptions, not hands-on testing. “Not described” means the
          reviewed page did not establish that capability; it does not mean the product lacks it.
          Features, AI credits and plan limits can change. Payment instructions, payment collection
          and recorded payments are different workflows.
        </p>

        <details className="mt-8 border-y border-border py-5">
          <summary className="cursor-pointer font-semibold">
            View all seven alternatives and research sources
          </summary>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {quotationCompetitors.map((competitor) => (
              <article key={competitor.id} className="border border-border p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold">{competitor.name}</h3>
                <p className="mt-2 text-sm font-semibold text-primary">{competitor.focus}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{competitor.summary}</p>
                <ul className="mt-4 space-y-2">
                  {competitor.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm underline underline-offset-4 hover:text-primary"
                      >
                        {source.label}
                        <span className="sr-only"> — {competitor.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </details>

        {!embedded && <><div className="mt-16 max-w-3xl">
          <h3 className="font-display text-3xl font-bold md:text-4xl">
            Why choose Intorza for your next quotation?
          </h3>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            A practical fit for designers who want help getting started, control over the final
            proposal and a connected record of what happens next.
          </p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article key={reason.title} className="frame-hard-sm p-6 sm:p-8">
              <reason.icon className="mb-5 h-8 w-8 text-primary" aria-hidden="true" />
              <h4 className="font-display text-2xl font-semibold">{reason.title}</h4>
              <p className="mt-4 leading-relaxed text-muted-foreground">{reason.text}</p>
              <Link
                href={reason.href}
                className="mt-6 inline-block text-sm font-semibold underline underline-offset-4 hover:text-primary"
              >
                {reason.link}
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 grid items-center gap-7 border border-border bg-foreground p-6 text-background sm:p-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="font-display text-2xl font-bold">
              Try the workflow with your own project.
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm">
              <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
              Free plan available. Pro: ₹{PRO_MONTHLY_PRICE}/month.
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Review plan limits in the app. AI generation uses credits.
            </p>
          </div>
          <a
            href="https://app.intorza.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hard btn-hard-hover w-fit max-w-full"
          >
            Create my quotation
          </a>
        </div></>}
      </div>
    </section>
  );
}
