import ServiceHeroBenefits from "@/components/website/ServiceHeroBenefits";
import WhatsAppButton from "@/components/website/WhatsAppButton";
import ServiceHeroHeading from "@/components/website/ServiceHeroHeading";
import ServiceConnections from "@/components/website/ServiceConnections";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ServicePageFrame } from "@/components/website/ServiceLanding";
import { ServiceFAQ } from "@/components/website/ServiceSections";
import WebsitePreview from "@/components/website/WebsitePreview";
import { WebsiteProcess, WebsiteDeliverables } from "@/components/website/WebsiteLandingSections";
import type { WebsiteDevelopmentPageData } from "@/data/website-audience-pages";

const websiteHeadings: Record<WebsiteDevelopmentPageData["visualization"], string> = {
  "designer-editorial": "Website Design for Interior Designers",
  "studio-grid": "Website Development for Design Studios",
  "architecture-drawing": "Website Design for Architects & Architecture Firms",
  "contractor-sequence": "Website Design for Interior Contractors",
  "portfolio-board": "Interior Design Portfolio Website Design",
  "case-study-sequence": "Interior Design Project Case Study Pages",
  "service-tree": "Interior Design Service Pages for Your Website",
  "enquiry-flow": "Interior Design Website Enquiry Forms",
};

export default function WebsiteAudiencePage({ page }: { page: WebsiteDevelopmentPageData }) {
  const contact = `/contact?subject=${encodeURIComponent(page.label + " website")}`;
  return (
    <ServicePageFrame>
      <div className={`web-design-page web-design-${page.visualization}`}>
        <section className="web-main-hero web-subcategory-hero">
          <div className="container-custom">
            <div className="web-main-grid">
              <div>
                <ServiceHeroHeading title={websiteHeadings[page.visualization]} />
                <p className="web-intro">{page.intro}</p>
                <div className="service-hero-actions">
                  <Link href={contact} className="btn-hard">
                    Plan your website <ArrowUpRight size={18} />
                  </Link>
                  <WhatsAppButton subject={page.label + " website"} />
                </div>
                <ServiceHeroBenefits kind="website" />
              </div>
              <div className="web-hero-board">
                <div className="web-board-label">
                  <span>A possible direction</span>
                  <span>{page.label}</span>
                </div>
                <WebsitePreview page={page} />
                <div className="web-board-foot">
                  <span>Illustrative concept / Designed around your practice</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="web-point">
          <div className="container-custom web-point-grid">
            <p className="web-eyebrow">The approach</p>
            <p>{page.pointOfView}</p>
          </div>
        </section>
        <section className="container-custom web-section">
          <div className="web-section-title">
            <p className="web-eyebrow">What matters here</p>
            <h2>{page.prioritiesHeading}</h2>
          </div>
          <div className="web-priorities">
            {page.priorities.map((item, index) => (
              <article key={item.title}>
                <span className="web-number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="web-sitemap">
          <div className="container-custom web-sitemap-grid">
            <div>
              <p className="web-eyebrow">The page plan</p>
              <h2>{page.structureHeading}</h2>
              <p>{page.structureIntro}</p>
              <a href="#website-content" className="service-inline-cta">
                What you’ll need to prepare ↓
              </a>
            </div>
            <ol>
              {page.structure.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <WebsiteDeliverables contact={contact} />
        <WebsiteProcess contact={contact} focus={page.label.toLowerCase()} />
        <section id="website-content" className="container-custom web-section web-content-grid">
          <div>
            <p className="web-eyebrow">Before we build</p>
            <h2>{page.contentHeading}</h2>
            <p>{page.contentIntro}</p>
            <Link href={contact} className="service-inline-cta">
              Review my website brief <ArrowUpRight size={16} />
            </Link>
          </div>
          <ul>
            {page.contentChecklist.map((item) => (
              <li key={item}>
                <Check size={20} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="container-custom web-section">
          <div className="web-section-title">
            <p className="web-eyebrow">Explore your options</p>
            <h2>Plan the rest of your website.</h2>
          </div>
          <div className="web-related-grid">
            {page.relatedLinks.map((item) => (
              <Link key={item.href} href={item.href}>
                <h3>{item.label}</h3>
                <span>
                  Explore this service <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section className="container-custom web-section service-faq-layout">
          <div>
            <p className="web-eyebrow">A few practical answers</p>
            <h2>
              Planning your
              <br />
              next website.
            </h2>
          </div>
          <ServiceFAQ faqs={page.faq} />
        </section>
        <ServiceConnections kind="website" />
        <section className="web-contact">
          <div className="container-custom">
            <p className="web-eyebrow">Make it yours</p>
            <h2>{page.ctaTitle}</h2>
            <p>
              Share your current website, project material or an early idea. We will help define the
              pages, features and next steps for your brief.
            </p>
            <Link href={contact} className="btn-hard-light">
              Discuss your website <ArrowUpRight size={18} />
            </Link>
            <nav aria-label="Related website services">
              {page.relatedLinks.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </div>
    </ServicePageFrame>
  );
}
