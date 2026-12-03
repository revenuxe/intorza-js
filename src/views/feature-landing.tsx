import Link from "next/link";
import Image from "next/image";
import { Check, CheckCheck, ChevronDown, FileCheck2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProCTA from "@/components/ProCTA";
import FAQSection from "@/components/FAQSection";
import RelatedLinks from "@/components/content/RelatedLinks";
import { productImageDimensions } from "@/data/product-images";
import type { FeatureLanding } from "@/data/feature-landings";

export default function FeatureLandingPage({ page }: { page: FeatureLanding }) {
  const [before, after] = page.h1.split(page.highlight);
  return <div className="product-page min-h-screen bg-background"><Header/><main>
    <HeroSection title={<>{before}<span className="text-primary">{page.highlight}</span>{after}</>} subtitle={page.subtitle} primaryLabel="Open Intorza" image={{ src: page.image, alt: page.imageAlt, ...productImageDimensions[page.image] }} secondaryLink={{ href: "#how-it-works", label: "See the workflow" }} highlights={page.highlights}/>
    <nav className="product-page-jumps container-custom" aria-label="On this page"><a href="#features">Features</a><a href="#how-it-works">Workflow</a><a href="#practical-guide">Practical guide</a><a href="#pricing">Pricing</a></nav>
    <section id="features" className="service-section"><div className="container-custom"><div className="service-section-heading"><h2>{page.featureTitle}</h2></div><div className="product-feature-grid">{page.features.map(feature => <article key={feature.title}><span className="service-offering-icon"><FileCheck2 size={23} strokeWidth={1.5}/></span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div><details className="service-detail-context"><summary>{page.introTitle}<ChevronDown size={18}/></summary>{page.intro.map(text => <p key={text}>{text}</p>)}</details></div></section>
    <section id="how-it-works" className="service-section product-page-workflow"><div className="container-custom"><div className="service-section-heading"><h2>{page.workflowTitle}</h2><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="service-inline-cta">Explore in Intorza</a></div><div className="product-workflow-panel"><div className="product-workflow-copy"><ol className="product-step-list">{page.steps.map(step => <li key={step.title}><span><CheckCheck size={19}/></span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol></div><div className="product-workflow-screen"><div className="category-preview-toolbar"><span className="preview-window-dots" aria-hidden="true"><i/><i/><i/></span><span>{page.name} / Intorza</span></div><Image src={page.image} alt={page.imageAlt} {...productImageDimensions[page.image]} sizes="(max-width: 767px) 90vw, 60vw"/></div></div></div></section>
    <section id="practical-guide" className="service-section"><div className="container-custom product-guide-layout"><div><h2>{page.guideTitle}</h2><p>Use the right context and keep your records current as the project moves forward.</p><Link href="/contact" className="service-inline-cta">Ask about your workflow</Link></div><div className="service-faq-list">{page.guides.map(guide => <details key={guide.title}><summary>{guide.title}<ChevronDown size={18}/></summary><p>{guide.text}</p></details>)}<details><summary>{page.referenceTitle}<ChevronDown size={18}/></summary><p>{page.referenceIntro}</p><dl className="product-reference-list">{page.reference.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl></details></div></div></section>
    <section className="service-section product-checklist-section"><div className="container-custom product-checklist-layout"><div><h2>{page.checklistTitle}</h2><p>Review the details before taking the next step with your client or team.</p></div><ul>{page.checklist.map(item => <li key={item}><Check size={18}/><span>{item}</span></li>)}</ul></div></section>
    <ProCTA description={page.pricing}/>
    <FAQSection faqs={page.faqs} title={`${page.name} FAQs`}/>
    <section className="service-section"><div className="container-custom"><RelatedLinks title="Keep your interior workflow connected" intro="Explore the tools and guidance for your next step." links={page.related}/></div></section>
    <section className="service-final-section"><div className="container-custom"><div className="service-final-card"><div><h2>{page.ctaTitle}</h2><p>{page.ctaText}</p></div><div className="service-final-actions"><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="btn-hard-light">Open Intorza</a><Link href="/contact">Talk to our team</Link></div></div></div></section>
  </main><Footer/></div>;
}
