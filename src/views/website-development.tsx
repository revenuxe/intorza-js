import ServiceHeroBenefits from "@/components/website/ServiceHeroBenefits";
import ServiceHeroHeading from "@/components/website/ServiceHeroHeading";
import WhatsAppButton from "@/components/website/WhatsAppButton";
import ServiceConnections from "@/components/website/ServiceConnections";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ServicePageFrame } from "@/components/website/ServiceLanding";
import { ServiceFAQ } from "@/components/website/ServiceSections";
import WebsitePreview from "@/components/website/WebsitePreview";
import {
  websiteAudiencePages,
  websiteAudiencePath,
  websiteFocusPages,
  websiteFocusPath,
} from "@/data/website-audience-pages";
import { websiteDevelopmentFaqs } from "@/data/service-faqs";
import { WebsiteProcess, WebsiteDeliverables } from "@/components/website/WebsiteLandingSections";
export { websiteDevelopmentFaqs } from "@/data/service-faqs";

export default function WebsiteDevelopmentPage({
  faqs = websiteDevelopmentFaqs,
}: {
  faqs?: Array<{ q: string; a: string }>;
}) {
  return (
    <ServicePageFrame>
      <div className="web-design-page">
        <section className="web-main-hero">
          <div className="container-custom">
            <div className="web-hero-topline">
              <p className="web-eyebrow">Web design / For the people who design spaces</p>
              <span>Strategy · Design · Development</span>
            </div>
            <div className="web-main-grid">
              <div>
                <ServiceHeroHeading title="Website Development for Interior Designers & Architects" />
                <p className="web-intro">
                  Distinctive websites for interior designers, architects and studios. Built around
                  your work, your process and the clients you want to reach.
                </p>
                <div className="service-hero-actions">
                  <Link href="/contact?subject=Website%20development" className="btn-hard">
                    Plan my website <ArrowUpRight size={18} />
                  </Link>
                  <WhatsAppButton subject="website development" />
                </div>
                <ServiceHeroBenefits kind="website" />
              </div>
              <div className="web-hero-board">
                <div className="web-board-label">
                  <span>01 / A possible direction</span>
                  <span>Studio website</span>
                </div>
                <WebsitePreview />
                <div className="web-board-foot">
                  <span>Identity / Selected work / New conversations</span>
                  <span>Made around your practice</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="included" className="container-custom web-section">
          <div className="web-section-title">
            <p className="web-eyebrow">Different practices. Different websites.</p>
            <h2>
              A digital home that
              <br />
              feels like your practice.
            </h2>
            <p>
              A solo designer, a multidisciplinary studio and a contractor have different stories to
              tell. Start with the one that fits your work.
            </p>
          </div>
          <div className="web-audience-grid">
            {websiteAudiencePages.map((page, index) => (
              <Link
                href={websiteAudiencePath(page.slug)}
                className="web-audience-card"
                key={page.slug}
              >
                <div className="web-card-top">
                  <span>
                    0{index + 1} / {page.label}
                  </span>
                  <ArrowUpRight size={22} />
                </div>
                <div className="web-card-preview">
                  <WebsitePreview page={page} />
                </div>
                <h3>{page.eyebrow}</h3>
                <p>{page.priorities[0].copy}</p>
                <span className="web-card-action">
                  Explore {page.label.toLowerCase()} <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section className="web-sitemap">
          <div className="container-custom web-sitemap-grid">
            <div>
              <p className="web-eyebrow">More than a first impression</p>
              <h2>
                Give every page
                <br />a reason to exist.
              </h2>
              <p>
                Help visitors understand your work, find the service they need and start a useful
                conversation.
              </p>
            </div>
            <div className="web-guide-list">
              {websiteFocusPages.map((page, index) => (
                <Link href={websiteFocusPath(page.slug)} key={page.slug}>
                  <span className="web-number">0{index + 1}</span>
                  <div>
                    <h3>{page.label}</h3>
                    <p>{page.structureIntro}</p>
                  </div>
                  <ArrowUpRight size={22} />
                </Link>
              ))}
            </div>
          </div>
        </section>
        <WebsiteDeliverables contact="/contact?subject=Website%20development" />
        <WebsiteProcess contact="/contact?subject=Website%20development" />
        <section className="container-custom web-section service-faq-layout">
          <div>
            <p className="web-eyebrow">Before we begin</p>
            <h2>
              Your website,
              <br />a little clearer.
            </h2>
          </div>
          <ServiceFAQ faqs={faqs} />
        </section>
        <ServiceConnections kind="website" />
        <section className="web-contact">
          <div className="container-custom">
            <p className="web-eyebrow">Let’s build your next chapter</p>
            <h2>
              A website as considered
              <br />
              as the spaces you create.
            </h2>
            <p>Tell us about your practice, your work and what you need your website to do.</p>
            <Link href="/contact?subject=Website%20development" className="btn-hard-light">
              Plan my website <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </div>
    </ServicePageFrame>
  );
}
