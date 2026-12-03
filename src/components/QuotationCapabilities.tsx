import Link from "next/link";
import { Check, ChevronDown, FileText, Palette, Send, Users } from "lucide-react";

export const quotationCapabilityGroups = [
  {
    title: "Price every room with confidence",
    icon: FileText,
    description:
      "Build a room-wise bill of quantities (BOQ), then turn the measured scope into a quotation your client can understand.",
    features: [
      [
        "Automatic room-wise BOQ generation",
        "Generate a room-wise BOQ from the project scope with itemized work, quantities and room totals. Review each room before preparing the client quotation.",
      ],
      [
        "Material and labour costing",
        "Show material specifications, quantities, unit rates and labour costs behind the proposed price.",
      ],
      [
        "Reusable material and hardware rate libraries",
        "Reuse saved material and hardware specifications, units and rates across quotations. Adjust library rates for your suppliers, location and project specifications.",
      ],
      [
        "AI quotation generation from floor plans",
        "Upload a clear floor plan in the AI quotation builder to generate an editable draft. Verify room coverage, dimensions, quantities and rates before sharing.",
      ],
      [
        "BOQ to quotation",
        "Use the quantities and specifications in your BOQ to prepare a client proposal with a clearly defined scope.",
      ],
    ],
    href: "/services/interior-boq-cost-estimation",
    link: "Explore BOQ and cost estimation",
  },
  {
    title: "Make every proposal look like your brand",
    icon: Palette,
    description:
      "Present your work in a beautiful branded quotation with a consistent identity from the first proposal to the final document.",
    features: [
      [
        "Custom branded quotation templates",
        "Choose a template with your business identity, colours and preferred layout. Include project-specific pricing and terms in a consistent client proposal.",
      ],
      [
        "Custom colours and themes",
        "Bring your business identity into the proposal with your branding, colours and theme.",
      ],
      [
        "Professional PDF proposals",
        "Export a polished PDF with itemized pricing, specifications, exclusions and payment terms.",
      ],
    ],
    href: "/interior-quotation-format",
    link: "View the quotation format and sample",
  },
  {
    title: "Share, approve and keep billing connected",
    icon: Send,
    description:
      "Keep the client conversation connected to the agreed scope, quotation status and next payment.",
    features: [
      [
        "Quotation revision comparison",
        "Compare versions to review changes in scope, specifications, quantities, rates and totals before confirming the version your client accepts.",
      ],
      [
        "WhatsApp sharing and client approval",
        "Share the quotation PDF through WhatsApp and keep the client's approval status recorded against the proposal.",
      ],
      [
        "GST calculations and invoices",
        "Configure GST and quotation discounts, review the tax amount and final total, then carry the agreed project details into your invoice workflow.",
      ],
      [
        "UPI, QR and bank details",
        "Show your saved UPI ID, payment QR image and bank details in the quotation. Control which payment fields appear in the client document.",
      ],
      [
        "Payment stages and reusable terms",
        "Include a project-specific payment schedule and reuse saved payment-stage and terms templates for the next proposal.",
      ],
      [
        "Invoices and receipts",
        "Keep invoices, payment receipts, partial payments and outstanding balances together as work progresses.",
      ],
    ],
    href: "/interior-invoice-software",
    link: "Explore invoicing and payments",
  },
  {
    title: "Keep projects and people moving together",
    icon: Users,
    description:
      "Continue beyond the accepted quotation with connected project records, payment tracking and team management.",
    features: [
      [
        "Project and payment management",
        "Review project value, associated quotations, invoices, recorded payments and amounts still due.",
      ],
      [
        "Team management",
        "Organize team members, roles, permissions and project assignments in the same workspace.",
      ],
      [
        "Client and quotation records",
        "Keep client details, quotation revisions and accepted scope available for the next conversation.",
      ],
    ],
    href: "/interior-team-management",
    link: "Explore team management",
  },
];

export const quotationCapabilityNames = quotationCapabilityGroups.flatMap((group) =>
  group.features.map(([name]) => name),
);

export default function QuotationCapabilities({ compact = false }: { compact?: boolean }) {
  if (compact) return <div id="quotation-capabilities" className="quote-capability-details">{quotationCapabilityGroups.map(group => <details key={group.title}><summary><span><group.icon size={19}/>{group.title}</span><ChevronDown size={17}/></summary><div className="quote-capability-content"><p>{group.description}</p><ul>{group.features.map(([title, description]) => <li key={title}><h4>{title}</h4><p>{description}</p></li>)}</ul><Link href={group.href} className="service-inline-cta">{group.link}</Link></div></details>)}</div>;
  return (
    <section
      id="quotation-capabilities"
      aria-labelledby="quotation-capabilities-title"
      className="section-padding border-b border-border"
    >
      <div className="container-custom">
        <div className="mb-10 max-w-3xl">
          <h2
            id="quotation-capabilities-title"
            className="font-display text-3xl md:text-4xl font-bold mb-5"
          >
            From room-wise BOQ to branded quotations, approvals and payments
          </h2>
          <p className="text-lg text-muted-foreground">
            Intorza brings interior quotation preparation and project administration into one
            workflow for interior designers, contractors and studios.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {quotationCapabilityGroups.map((group) => (
            <article key={group.title} className="frame-hard-sm p-6 sm:p-8 min-w-0">
              <group.icon aria-hidden="true" className="h-7 w-7 text-primary mb-5" />
              <h3 className="font-display text-2xl font-semibold mb-3">{group.title}</h3>
              <p className="text-muted-foreground mb-6">{group.description}</p>
              <ul className="space-y-5">
                {group.features.map(([title, description]) => (
                  <li key={title} className="flex gap-3">
                    <Check aria-hidden="true" className="h-5 w-5 shrink-0 text-primary mt-1" />
                    <div>
                      <h4 className="font-semibold">{title}</h4>
                      <p className="mt-1 text-muted-foreground leading-relaxed">{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link
                href={group.href}
                className="inline-block mt-7 text-primary font-medium underline underline-offset-4"
              >
                {group.link}
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a
            href="https://app.intorza.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hard btn-hard-hover"
          >
            Create your quotation
          </a>
          <Link
            href="/interior-project-management"
            className="font-medium underline underline-offset-4"
          >
            Explore project management
          </Link>
        </div>
      </div>
    </section>
  );
}
