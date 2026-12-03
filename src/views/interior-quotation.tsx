import Image from "next/image";
import Link from "next/link";
import { Check, FileText, Layers, Palette, Send, ShieldCheck } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProCTA from "@/components/ProCTA";
import FAQSection from "@/components/FAQSection";
import QuotationCapabilities from "@/components/QuotationCapabilities";
import QuotationPayments from "@/components/QuotationPayments";
import QuotationAlternatives from "@/components/QuotationAlternatives";
import ProductWorkflow from "@/components/ProductWorkflow";
import { quotationFaqs } from "@/data/quotation-page";

const features = [
  { title: "Room costing", text: "Keep room items, material details, quantities and rates in one clear quotation.", icon: Layers },
  { title: "Your branding", text: "Choose your layout, colours and theme for a professional, branded client PDF.", icon: Palette },
  { title: "Clear revisions", text: "Compare scope, finishes, quantities and rates before confirming your client's accepted quotation.", icon: FileText },
  { title: "Easy sharing", text: "Share PDFs on WhatsApp, record approvals and connect accepted work to invoicing.", icon: Send },
];

export default function InteriorQuotation() {
  return <div className="quotation-page min-h-screen bg-background"><Header/><main>
    <section className="quote-hero"><div className="container-custom quote-hero-grid"><div className="quote-hero-copy"><h1>Best <span>Interior Quotation Tool</span> for Interior Designers</h1><p>Bring your room-wise scope, pricing and payment terms into one professional proposal. Create a branded PDF your client can review with confidence.</p><div className="quote-hero-actions hero-actions"><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="btn-hard">Create quotation</a><Link href="/interior-quotation-format" className="btn-hard-ghost">View sample format</Link></div><p className="quote-hero-assurance"><ShieldCheck size={16}/>No credit card required</p></div><div className="quote-hero-product"><div className="quote-product-toolbar"><span className="preview-window-dots" aria-hidden="true"><i/><i/><i/></span><span>Quotation builder / Intorza</span><FileText size={16}/></div><Image src="/quotation-preview.webp" alt="Intorza interior quotation builder with project details and itemized work" width={1896} height={893} sizes="(max-width: 767px) 94vw, 60vw" loading="eager" fetchPriority="high"/><div className="quote-product-footer"><span><Check size={15}/>Room-wise scope</span><span><Check size={15}/>Branded PDFs</span></div></div></div></section>
    <nav className="quote-page-nav container-custom" aria-label="Quotation page sections"><a href="#features">Features</a><a href="#how-it-works">Workflow</a><a href="#gst-and-payments">Payments</a><a href="#pricing">Pricing</a><a href="#compare-quotation-tools">Compare Intorza with alternatives</a></nav>
    <section id="features" className="quote-section"><div className="container-custom"><div className="quote-section-heading"><h2>A clear scope.<br/><span>A considered proposal.</span></h2><p>The essentials for preparing an interior quotation, without moving between disconnected documents.</p></div><div className="quote-features-grid">{features.map(feature => <article key={feature.title}><span className="quote-feature-icon"><feature.icon size={24} strokeWidth={1.5}/></span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div><div className="quote-feature-depth"><h3>Explore the details</h3><QuotationCapabilities compact/></div></div></section>
    <ProductWorkflow quotation/>
    <QuotationPayments compact/>
    <ProCTA quotation/>
    <QuotationAlternatives/>
    <div className="container-custom quote-platform-guide"><Link href="/best-interior-quotation-software">Read the interior quotation software guide</Link></div>
    <FAQSection faqs={quotationFaqs} title="Your quotation questions, answered"/>
    <section className="quote-section quote-resources"><div className="container-custom"><div className="quote-section-heading"><h2>The right starting point.<br/><span>For your next proposal.</span></h2></div><div className="quote-resource-grid">{[{href:"/ai-quotation-builder",title:"Start from a brief",text:"Use a floor plan or project details to create an AI draft, then review it."},{href:"/interior-quotation-format",title:"See a quotation sample",text:"Explore an itemized format with specifications, pricing and terms."},{href:"/interior-cost-calculator",title:"Explore an early budget",text:"Use an indicative estimate before defining the detailed project scope."}].map(item => <Link key={item.href} href={item.href}><FileText size={22}/><h3>{item.title}</h3><p>{item.text}</p><span>Explore</span></Link>)}</div></div></section>
    <section className="quote-final-section"><div className="container-custom"><div className="quote-final-card"><h2>Your next quotation.<br/>Clearly put together.</h2><div><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="btn-hard-light">Create quotation</a><Link href="/contact">Talk to the Intorza team</Link></div></div></div></section>
  </main><Footer/></div>;
}
