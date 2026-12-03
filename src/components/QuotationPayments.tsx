import Link from "next/link";
import { ChevronDown, Landmark, Receipt, Wallet } from "lucide-react";

const features = [
  {
    icon: Receipt,
    title: "GST and discounts, clearly presented",
    text: "Configure GST for your quotation, set the applicable rate and show the tax amount alongside the subtotal, discount and final price. Include your business GSTIN in the client document.",
    points: ["Configurable GST rate", "Quotation discounts", "Visible tax and total"],
  },
  {
    icon: Landmark,
    title: "UPI and bank details in the quotation",
    text: "Include your saved UPI ID, payment QR image and bank details in the proposal. Choose which payment fields appear in your document so clients have the information they need to pay.",
    points: [
      "UPI ID and payment QR image",
      "Account details and IFSC",
      "Reusable bank detail templates",
    ],
  },
  {
    icon: Wallet,
    title: "Payment stages agreed from the start",
    text: "Set out payment stages in your quotation, from the booking advance to the final handover. After acceptance, use the invoice workflow to record part payments, issue receipts and review the balance.",
    points: [
      "Custom payment stages",
      "Partial payment records",
      "Receipts and outstanding balances",
    ],
  },
];

const inr = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

// Illustrative pricing only: the selected rate is not tax advice.
const subtotal = 200000;
const discount = 10000;
const taxableValue = subtotal - discount;
const exampleGstRate = 18;
const gst = (taxableValue * exampleGstRate) / 100;
const total = taxableValue + gst;
const stages = [
  { name: "Booking advance", percent: 40 },
  { name: "Before installation", percent: 40 },
  { name: "At handover", percent: 20 },
];

export default function QuotationPayments({ compact = false }: { compact?: boolean }) {
  if (compact) return <section id="gst-and-payments" className="quote-section quote-payment-section"><div className="container-custom quote-payment-grid"><div><h2>The price.<br/><span>The plan to pay.</span></h2><p className="quote-section-intro">Keep tax, payment instructions and agreed stages in the same proposal.</p><div className="quote-payment-details">{features.map(feature => <details key={feature.title}><summary><feature.icon size={19}/><span>{feature.title}</span><ChevronDown size={16}/></summary><div><p>{feature.text}</p><ul>{feature.points.map(point => <li key={point}>{point}</li>)}</ul></div></details>)}</div><Link href="/interior-invoice-software" className="service-inline-cta">Explore invoices & payment tracking</Link></div><aside className="quote-payment-preview" aria-label="Illustrative quotation pricing and payment schedule"><div className="quote-document-heading"><Receipt size={22}/><span>Example proposal</span></div><h3>Home interior quotation</h3><dl>{[["Work subtotal", inr(subtotal)], ["Discount", `−${inr(discount)}`], [`GST (${exampleGstRate}% example)`, inr(gst)]].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}<div className="quote-document-total"><dt>Total</dt><dd>{inr(total)}</dd></div></dl><h4>Payment stages</h4><div className="quote-payment-stages">{stages.map(stage => <div key={stage.name}><strong>{stage.percent}%</strong><span>{stage.name}</span><span>{inr(total * stage.percent / 100)}</span></div>)}</div><p className="quote-example-note">Illustrative figures. Set your own rates, applicable tax and payment terms.</p></aside></div></section>;
  return (
    <section
      id="gst-and-payments"
      aria-labelledby="quotation-payments-title"
      className="section-padding border-b border-border bg-muted/30"
    >
      <div className="container-custom">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            GST · UPI · Payment stages
          </p>
          <h2
            id="quotation-payments-title"
            className="font-display text-3xl font-bold md:text-4xl lg:text-5xl"
          >
            A clear price. A clear payment plan.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Give your client more than a project total. Present taxes, discounts, payment
            instructions and agreed milestones together in a professional interior quotation.
          </p>
        </div>

        <div className="mb-14 grid gap-6 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="frame-hard-sm min-w-0 bg-background p-6 sm:p-8">
              <feature.icon className="mb-6 h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="font-display text-2xl font-semibold">{feature.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{feature.text}</p>
              <ul className="mt-6 space-y-3 border-t border-border pt-5">
                {feature.points.map((point) => (
                  <li key={point} className="text-sm font-semibold">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-display text-2xl font-bold md:text-3xl">
              Show clients what is due—and when.
            </h3>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Bring the commercial details into the same proposal as your room-wise scope. A client
              can review the quoted amount, see the payment stages and find your payment details
              without searching through separate messages.
            </p>
            <dl className="mt-8 space-y-6">
              <div>
                <dt className="font-semibold">Before you share</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">
                  Check the GST setting, discount, milestone percentages and your saved bank or UPI
                  details in the document preview.
                </dd>
              </div>
              <div>
                <dt className="font-semibold">After your client pays</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">
                  Verify the payment, record it against the correct invoice and review the updated
                  paid and remaining amounts.
                </dd>
              </div>
            </dl>
            <Link
              href="/interior-invoice-software"
              className="mt-8 inline-block font-semibold text-primary underline underline-offset-4"
            >
              Explore invoices, receipts and payment tracking
            </Link>
          </div>

          <aside
            aria-label="Illustrative quotation pricing and payment schedule"
            className="frame-hard-sm min-w-0 bg-background"
          >
            <div className="border-b border-border p-6 sm:p-8">
              <p className="text-sm font-semibold text-primary">Illustrative quotation summary</p>
              <h3 className="mt-2 font-display text-2xl font-bold">Home interior proposal</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Example figures only. Configure your own rates and payment terms in Intorza.
              </p>
            </div>
            <div className="p-6 sm:p-8">
              <dl className="space-y-4">
                {[
                  ["Work subtotal", inr(subtotal)],
                  ["Discount (5%)", `−${inr(discount)}`],
                  ["Amount after discount", inr(taxableValue)],
                  [`GST (${exampleGstRate}% example rate)`, inr(gst)],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 text-sm sm:text-base">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="shrink-0 font-semibold tabular-nums">{value}</dd>
                  </div>
                ))}
                <div className="flex flex-wrap justify-between gap-3 border-t border-border pt-5 font-display text-2xl font-bold">
                  <dt>Quotation total</dt>
                  <dd className="tabular-nums">{inr(total)}</dd>
                </div>
              </dl>
              <h4 className="mt-8 font-semibold">Example payment schedule</h4>
              <ul className="mt-4 space-y-4">
                {stages.map((stage) => (
                  <li
                    key={stage.name}
                    className="flex justify-between gap-4 border-b border-border pb-3 text-sm"
                  >
                    <span>
                      {stage.name} ({stage.percent}%)
                    </span>
                    <span className="shrink-0 font-semibold tabular-nums">
                      {inr((total * stage.percent) / 100)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-l-4 border-primary bg-muted/50 p-4 text-sm leading-relaxed">
                Your quotation can display your saved UPI ID, payment QR image and bank details. No
                live payment is requested in this example.
              </p>
            </div>
          </aside>
        </div>
        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href="https://app.intorza.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hard btn-hard-hover"
          >
            Create a quotation with payment details
          </a>
          <Link href="/interior-quotation-format" className="btn-hard-ghost btn-hard-hover">
            View the quotation format
          </Link>
        </div>
      </div>
    </section>
  );
}
