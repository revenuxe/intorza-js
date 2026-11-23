import Link from "next/link";
import { Check, FileText, Layers, Palette, Send } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProCTA from "@/components/ProCTA";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuotationCapabilities from "@/components/QuotationCapabilities";
import QuotationPayments from "@/components/QuotationPayments";
import QuotationComparison from "@/components/QuotationComparison";
import { quotationFaqs } from "@/data/quotation-page";

const checklist = [
  {
    title: "Cost every room",
    text: "Build room-wise BOQs for kitchens, wardrobes and complete homes. Keep quantities, material specifications and labour rates together.",
    icon: Layers,
  },
  {
    title: "Present your brand",
    text: "Choose your quotation layout, colours and theme. Give clients a professional PDF that reflects your design studio.",
    icon: Palette,
  },
  {
    title: "Handle revisions clearly",
    text: "Update finishes, quantities and scope as the brief evolves. Compare quotation revisions before confirming the accepted version.",
    icon: FileText,
  },
  {
    title: "Keep the project moving",
    text: "Share the PDF on WhatsApp, record client approval and connect accepted quotations to invoices and payment tracking.",
    icon: Send,
  },
];

export default function InteriorQuotation() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection
          title={
            <>
              Best <span className="text-primary">Interior Quotation Tool</span> for Interior
              Designers
            </>
          }
          subtitle="Turn your design scope into a professional, client-ready quotation. Build room-wise BOQs, calculate GST, include UPI and bank details, and present a clear payment schedule in a branded PDF."
          primaryLabel="Create My Quotation"
          planNote="From modular kitchens and wardrobes to complete home interiors. Keep revisions, approvals and billing connected."

          image={{
            src: "/quotation-preview.webp",
            alt: "Intorza interior quotation builder with project details and itemized work",
            width: 1896,
            height: 893,
          }}
          secondaryLink={{ href: "/interior-quotation-format", label: "View Sample Format" }}
          highlights={[
            { value: "Room-wise BOQs", label: "Detailed scope. Clear pricing." },
            { value: "Branded PDFs", label: "Your studio. Your presentation." },
          ]}
          compactHighlights
        />
        <section
          aria-label="Quotation essentials"
          className="border-b-2 border-foreground bg-foreground text-background"
        >
          <div className="container-custom grid gap-5 py-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Room-wise BOQs & costing",
              "GST & quotation discounts",
              "UPI, QR & bank details",
              "Payment stages & receipts",
            ].map((benefit) => (
              <p key={benefit} className="flex items-center gap-3 text-sm font-semibold">
                <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                {benefit}
              </p>
            ))}
          </div>
        </section>
        <section className="section-padding border-b-2 border-foreground">
          <div className="container-custom">
            <Breadcrumbs items={[{ name: "Interior Quotation", href: "/interior-quotation" }]} />
            <div className="mt-10 max-w-4xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                Less time formatting. More time designing.
              </h2>
              <p className="text-lg text-muted-foreground mb-5">
                A changed finish, an extra wardrobe, a revised kitchen layout—every design decision
                affects the quotation. Intorza helps you keep the scope, specifications and pricing
                together, so you can revise the proposal and show clients exactly what is included.
              </p>
              <p className="text-lg text-muted-foreground">
                Start with your measured scope, reuse your material rates, or create a first draft
                with the{" "}
                <Link
                  href="/ai-quotation-builder"
                  className="text-primary underline underline-offset-4"
                >
                  AI interior quotation builder
                </Link>
                . For an early budget discussion, use the{" "}
                <Link
                  href="/interior-cost-calculator"
                  className="text-primary underline underline-offset-4"
                >
                  interior cost calculator
                </Link>
                . See how the finished proposal comes together in our{" "}
                <Link
                  href="/interior-quotation-format"
                  className="text-primary underline underline-offset-4"
                >
                  interior quotation format and sample
                </Link>
                .
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
              {checklist.map((item) => (
                <div key={item.title} className="frame-hard-sm border-t-4 border-t-primary p-6">
                  <item.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold mt-4 mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
            <nav
              aria-label="Quotation page sections"
              className="flex flex-wrap gap-5 mt-10 text-sm font-medium"
            >
              <Link
                href="/best-interior-quotation-software"
                className="underline underline-offset-4"
              >
                Choose your interior quotation platform
              </Link>
              <a href="#features" className="underline underline-offset-4">
                Explore quotation features
              </a>
              <a href="#gst-and-payments" className="underline underline-offset-4">
                GST, UPI and payment stages
              </a>
              <a href="#compare-quotation-tools" className="underline underline-offset-4">
                Compare Intorza with alternatives
              </a>
              <a href="#how-it-works" className="underline underline-offset-4">
                See the workflow
              </a>
              <a href="#pricing" className="underline underline-offset-4">
                Review Pro pricing
              </a>
            </nav>
          </div>
        </section>
        <QuotationPayments />
        <QuotationComparison />
        <QuotationCapabilities />
        <FeaturesSection quotation />
        <HowItWorksSection quotation />
        <ProCTA quotation />
        <section className="section-padding bg-muted/30">
          <div className="container-custom max-w-5xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              From the first budget conversation to the final invoice
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Give clients clarity at every stage. Start with an indicative estimate, present a
              detailed quotation when the scope is ready, then bill against the work they accept.
            </p>
            <div className="overflow-x-auto border-2 border-foreground bg-background">
              <table className="w-full text-left">
                <caption className="sr-only">
                  Interior estimate, quotation and invoice comparison
                </caption>
                <thead className="bg-muted">
                  <tr>
                    <th scope="col" className="p-5">
                      Document
                    </th>
                    <th scope="col" className="p-5">
                      When to use it
                    </th>
                    <th scope="col" className="p-5">
                      What it explains
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border">
                    <th scope="row" className="p-5 font-semibold">
                      Cost estimate
                    </th>
                    <td className="p-5">Early budget planning</td>
                    <td className="p-5">
                      An approximate cost based on the available scope and assumptions.
                    </td>
                  </tr>
                  <tr className="border-t border-border">
                    <th scope="row" className="p-5 font-semibold">
                      Interior quotation
                    </th>
                    <td className="p-5">After measurements and specifications are clear</td>
                    <td className="p-5">
                      The proposed price, itemized scope, exclusions and payment terms.
                    </td>
                  </tr>
                  <tr className="border-t border-border">
                    <th scope="row" className="p-5 font-semibold">
                      Invoice
                    </th>
                    <td className="p-5">When billing for the agreed work</td>
                    <td className="p-5">
                      The amount billed, applicable taxes and payment details.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-7 text-muted-foreground">
              Before sharing a quotation, confirm the material specifications, site quantities,
              scope exclusions and applicable tax treatment. The tool helps you organize the
              document; your team remains responsible for the pricing and terms.
            </p>
          </div>
        </section>
        <FAQSection faqs={quotationFaqs} title="Questions interior designers ask about Intorza" />
        <section className="section-padding border-t-2 border-foreground">
          <div className="container-custom">
            <h2 className="font-display text-3xl font-bold mb-8">
              Everything you need before your next client proposal
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  href: "/interior-cost-calculator",
                  title: "Estimate the interior budget",
                  text: "Explore an indicative budget before deciding the detailed project scope.",
                },
                {
                  href: "/interior-quotation-format",
                  title: "Review a quotation sample",
                  text: "See an itemized example, document sections and terms to consider.",
                },
                {
                  href: "/contact",
                  title: "Talk to the Intorza team",
                  text: "Ask about the quotation workflow, plan options or getting started.",
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="frame-hard-sm p-7 block hover:bg-muted/30"
                >
                  <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.text}</p>
                  <span className="inline-block mt-5 font-semibold text-primary">Learn more</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <CTASection quotation />
      </main>
      <Footer />
    </div>
  );
}
