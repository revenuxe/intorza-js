import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuotationCapabilities, {
  quotationCapabilityNames,
} from "@/components/QuotationCapabilities";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import FAQSection from "@/components/FAQSection";
import ProCTA from "@/components/ProCTA";
import CTASection from "@/components/CTASection";
import { quotationFaqs } from "@/data/quotation-page";
import { createMetadata, JsonLd } from "@/lib/next-seo";
import { breadcrumbSchema, faqPageSchema, softwareAppSchema } from "@/lib/seo";
import { PRO_MONTHLY_PRICE, SITE_URL } from "@/lib/site";

const path = "/best-interior-quotation-software";
const description =
  "Start with Intorza's free interior quotation tool. Explore room-wise BOQs, material and labour costing, GST, branded PDFs, WhatsApp sharing and paid Pro features.";
export const metadata = createMetadata({
  title: "Free Interior Quotation Tool for Designers | Intorza",
  description,
  path,
});

const platformFaqs = [
  {
    q: "Is Intorza a free interior quotation tool?",
    a: `Intorza offers a free plan to get started with interior quotations. Pro is listed at INR ${PRO_MONTHLY_PRICE} per month for unlimited quotations, advanced invoicing and team collaboration. Check the current free-plan limits and feature availability in the app. AI generation uses credits and is not unlimited.`,
  },
  ...quotationFaqs,
];

export default function BestInteriorQuotationSoftware() {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={[
          {
            ...softwareAppSchema({ url: SITE_URL + path, description }),
            featureList: quotationCapabilityNames,
          },
          breadcrumbSchema([{ name: "Quotation Platform for Interior Designers", path }]),
          faqPageSchema(platformFaqs),
        ]}
      />
      <Header />
      <main>
        <HeroSection
          title={
            <>
              Free <span className="text-primary">Quotation Tool</span> for Interior Designers
            </>
          }
          subtitle="Create clear, professional interior quotations with Intorza. Start free, then explore a connected platform for room-wise BOQs, material and labour costing, branded PDF proposals, client approvals and project payments."
          primaryLabel="Start for free"
          planNote={`Free plan available. Pro: INR ${PRO_MONTHLY_PRICE}/month. Features depend on your plan; AI generation uses credits. Check current limits in the app.`}
          secondaryLink={{ href: "#quotation-capabilities", label: "Explore the features" }}
          image={{
            src: "/dashboard-preview.webp",
            alt: "Intorza business dashboard showing quotation activity, project status and payment overview",
            width: 1890,
            height: 890,
          }}
          highlights={[
            { value: "Free plan", label: "Start your first quotation" },
            { value: "Room-wise", label: "Scope and pricing" },
          ]}
        />
        <section className="section-padding border-b-2 border-foreground">
          <div className="container-custom">
            <Breadcrumbs
              items={[{ name: "Quotation Platform for Interior Designers", href: path }]}
            />
            <div className="max-w-4xl mt-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-5">
                Find the best quotation platform for your interior design business
              </h2>
              <p className="text-lg text-muted-foreground mb-5">
                The best fit depends on how you price and deliver your work. A modular kitchen
                specialist needs clear quantities and hardware specifications. A turnkey contractor
                needs room-wise scope, labour costs and payment milestones. A growing studio also
                needs shared client records and team responsibilities.
              </p>
              <p className="text-lg text-muted-foreground">
                Intorza brings these workflows together so your proposal can continue into project
                and payment management. Explore the actual dashboard and product screens below, then
                check the workflow against your own projects.
              </p>
            </div>
            <nav
              aria-label="Quotation platform sections"
              className="mt-8 flex flex-wrap gap-5 font-medium"
            >
              <a className="underline underline-offset-4" href="#quotation-capabilities">
                BOQ, branding and sharing
              </a>
              <a className="underline underline-offset-4" href="#features">
                Explore dashboard screens
              </a>
              <a className="underline underline-offset-4" href="#how-it-works">
                Quotation workflow
              </a>
              <Link className="underline underline-offset-4" href="/demo-videos">
                Watch product demos
              </Link>
            </nav>
          </div>
        </section>
        <QuotationCapabilities />
        <FeaturesSection
          quotation
          title="See how quotations connect to your entire interior business"
        />
        <HowItWorksSection quotation />
        <section className="section-padding border-b-2 border-foreground bg-muted/30">
          <div className="container-custom max-w-5xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
              Choose the platform around the work you do
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                [
                  "Interior designers",
                  "Present room-wise scope and finish choices in a branded proposal. Keep client details and quotation revisions together.",
                ],
                [
                  "Interior contractors",
                  "Make material and labour costs visible, record agreed work and follow invoices, payments and pending balances.",
                ],
                [
                  "Design studios and teams",
                  "Coordinate site measurements, project assignments and responsibilities alongside the quotation and billing records.",
                ],
              ].map(([title, text]) => (
                <article key={title} className="frame-hard-sm p-6">
                  <h3 className="font-display text-xl font-semibold mb-3">{title}</h3>
                  <p className="text-muted-foreground">{text}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 text-muted-foreground">
              Preparing your first proposal? Review the{" "}
              <Link
                href="/interior-quotation-format"
                className="text-primary underline underline-offset-4"
              >
                quotation format and sample
              </Link>
              , explore the{" "}
              <Link
                href="/interior-quotation"
                className="text-primary underline underline-offset-4"
              >
                interior quotation tool
              </Link>
              , or start from a brief with the{" "}
              <Link
                href="/ai-quotation-builder"
                className="text-primary underline underline-offset-4"
              >
                AI quotation builder
              </Link>
              . AI generation uses credits; review the app's allowance before generating.
            </p>
          </div>
        </section>
        <section className="section-padding border-t-2 border-foreground">
          <div className="container-custom max-w-4xl">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-5">
              Start with a free interior quotation plan
            </h2>
            <p className="text-lg text-muted-foreground">
              Get started with Intorza's free plan and review the quotation workflow for your own
              projects. When you need unlimited quotations, advanced invoicing and team
              collaboration, explore Pro at INR {PRO_MONTHLY_PRICE} per month. Check the app for
              current free-plan limits and the features included in each plan. AI generation uses
              credits.
            </p>
            <a
              href="https://app.intorza.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hard btn-hard-hover mt-7"
            >
              Start for free
            </a>
          </div>
        </section>
        <ProCTA quotation />
        <FAQSection faqs={platformFaqs} title="Free interior quotation tool and platform FAQs" />
        <CTASection quotation />
      </main>
      <Footer />
    </div>
  );
}
