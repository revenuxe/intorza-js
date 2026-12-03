import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProCTA from "@/components/ProCTA";
import FAQSection from "@/components/FAQSection";
import QuotationCapabilities from "@/components/QuotationCapabilities";
import { AIQuotationExplainer, AIInputPaths, AIReviewExample } from "@/components/AIQuotationExplainer";
import { aiQuotationFaqs } from "@/data/ai-quotation-page";

export default function AIQuotationBuilder() {
  return <div className="ai-quotation-page min-h-screen bg-background"><Header/><main>
        <HeroSection
          title={
            <>
              AI <span className="text-primary">Interior Design Quotation</span> Tool
            </>
          }
          subtitle="Turn a floor plan or project brief into an editable interior quotation draft with Intorza Studio. Review the room-wise scope, refine quantities and rates, and prepare a clear proposal for your client."
          primaryLabel="Build with AI"
          video={{
            src: "/videos/ai-interior-quotation-builder.mp4",
            poster: "/videos/ai-interior-quotation-poster.webp",
            width: 1280,
            height: 720,
          }}
          secondaryLink={{ href: "#how-it-works", label: "See How It Works" }}
          compactHighlights
          highlights={[
            {
              value: "Floor plans",
              lines: ["AI Floor Plan", "Analysis"],
              label: "AI analysis",
            },
            {
              value: "Project brief",
              lines: ["AI Quotation", "Builder"],
              label: "AI drafts",
            },
          ]}
        />

    <AIQuotationExplainer/>
    <AIInputPaths/>
    <AIReviewExample/>
    <section className="ai-visual-section ai-extra-features"><div className="container-custom"><div className="visual-section-heading"><h2>After the draft.<br/><span>Keep the work connected.</span></h2><p>Review the proposal, export your PDF and continue into client, project and invoice records.</p></div><QuotationCapabilities compact/><Link href="/interior-quotation" className="service-inline-cta">Explore the full quotation workflow</Link></div></section>
    <ProCTA quotation description="Take your reviewed draft into professional PDFs, client records and invoicing. AI generation uses credits; check your balance and usage in the app."/>
    <FAQSection faqs={aiQuotationFaqs} title="AI quotation questions, answered"/>
    <section className="ai-visual-section"><div className="container-custom"><div className="ai-related-tools"><Link href="/interior-quotation-format"><strong>See the finished format</strong><span>Review an itemized quotation sample.</span></Link><Link href="/interior-cost-calculator"><strong>Explore an early budget</strong><span>Start with an indicative cost estimate.</span></Link><Link href="/demo-videos"><strong>Watch the walkthroughs</strong><span>Product demos in English and Hindi.</span></Link></div></div></section>
    <section className="quote-final-section"><div className="container-custom"><div className="quote-final-card"><h2>Your starting draft.<br/>Your professional review.</h2><div><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="btn-hard-light">Build with AI</a><Link href="/contact">Ask about AI credits</Link></div></div></div></section>
  </main><Footer/></div>;
}
