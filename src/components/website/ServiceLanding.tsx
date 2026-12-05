import ServiceHeroBenefits from "./ServiceHeroBenefits";
import Link from "next/link";
import type { ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ServiceFAQ } from "./ServiceSections";
import WorkingDrawingVisual from "./WorkingDrawingVisual";
import BoqPreview from "./BoqPreview";
import ServicePresentationVisual from "./ServicePresentationVisual";
import ServiceExplainer from "./ServiceExplainer";
import BriefFiles from "./BriefFiles";
import ServiceJourney from "./ServiceJourney";
import OfferingVisual from "./OfferingVisual";
import ServiceConnections, { ServiceDeliverables } from "./ServiceConnections";
import { serviceEditorial } from "@/data/service-editorial";
import {
  serviceLandings,
  type ServiceKind,
  type ServiceLandingData,
  type ServiceLink,
} from "@/data/service-landings";
import { SITE_PHONE_E164 } from "@/lib/site";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/lib/next-seo";
import WhatsAppButton from "./WhatsAppButton";
import ServiceHeroHeading from "./ServiceHeroHeading";

export function ServiceVisual({ kind }: { kind: ServiceKind }) {
  switch (kind) {
    case "website":
      return <ServicePresentationVisual kind="website" />;
    case "rendering":
      return <ServicePresentationVisual kind="rendering" />;
    case "drawings":
      return (
        <div className="service-drawing-board">
          <WorkingDrawingVisual />
          <p>Illustrative drawing study. Not to scale.</p>
        </div>
      );
    case "boq":
      return <BoqPreview />;
    case "walkthrough":
      return <ServicePresentationVisual kind="walkthrough" />;
  }
}

function Offerings({ items, kind }: { items: ServiceLink[]; kind: ServiceKind }) {
  return (
    <div className="service-offerings-grid">
      {items.map((item) => {
        return (
          <Link key={item.href} href={item.href} className="service-offering-card">
            <OfferingVisual kind={kind} href={item.href} />
            <h3>{item.title}</h3>
            {item.copy && <p>{item.copy}</p>}
            <span className="service-offering-link">Explore service</span>
          </Link>
        );
      })}
    </div>
  );
}

export function ServicePageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="service-page min-h-screen bg-background">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default function ServiceLanding({
  kind,
  faqs,
}: {
  kind: ServiceKind;
  faqs?: ServiceLandingData["faqs"];
}) {
  const page = serviceLandings[kind];
  const contact = `/contact?subject=${encodeURIComponent(page.name)}`;
  const whatsapp = `https://wa.me/${SITE_PHONE_E164.replace("+", "")}?text=${encodeURIComponent(`Hi Intorza, I would like to discuss ${page.name.toLowerCase()}.`)}`;
  return (
    <ServicePageFrame>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "@id": `${SITE_URL}${page.path}#service-options`,
            name: `${page.name} options`,
            itemListElement: page.offerings.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.title,
              url: SITE_URL + item.href,
            })),
          },
        ]}
      />
      <section className="service-hero">
        <div className="container-custom service-hero-grid">
          <div className="service-hero-copy">
            <ServiceHeroHeading title={serviceEditorial[kind].heading} />
            <p>{page.intro}</p>
            <div className="service-hero-actions">
              <Link href={contact} className="btn-hard btn-hard-hover">
                {page.action}
              </Link>
              <WhatsAppButton subject={page.name} />
            </div>
            <ServiceHeroBenefits kind={kind} />
            <a href="#how-we-work" className="service-inline-cta">
              See how we work
            </a>
          </div>
          <div className={`service-hero-visual service-visual-${kind}`}>
            <ServiceVisual kind={kind} />
          </div>
        </div>
      </section>
      <ServiceExplainer kind={kind} />
      <section id="included" className="service-section">
        <div className="container-custom">
          <div className="service-section-heading">
            <div>
              <h2>{serviceEditorial[kind].scopeTitle}</h2>
            </div>
            <p>
              Choose the scope that fits your brief. We review your inputs and agree the
              deliverables before work begins.
            </p>
          </div>
          <Offerings kind={kind} items={page.offerings.slice(0, 6)} />
          {page.offerings.length > 6 && (
            <details className="service-more-options">
              <summary>
                Explore all {page.offerings.length} services
                <ChevronDown size={18} />
              </summary>
              <Offerings kind={kind} items={page.offerings.slice(6)} />
            </details>
          )}
        </div>
      </section>
      <ServiceDeliverables kind={kind} />
      <ServiceJourney kind={kind} />
      <section className="service-section service-start">
        <div className="container-custom service-start-grid">
          <div>
            <h2>
              A useful brief.
              <br />
              <span>A stronger starting point.</span>
            </h2>
            <p>
              Send what you have. We'll review the available information and confirm what your
              project needs.
            </p>
            <Link href={contact} className="btn-hard">
              {page.action}
            </Link>
          </div>
          <div className="service-inputs-card">
            <BriefFiles kind={kind} />
            <details>
              <summary>
                Your project checklist
                <ChevronDown size={17} />
              </summary>
              <ul>
                {page.inputs.map((input) => (
                  <li key={input}>
                    <Check size={18} />
                    {input}
                  </li>
                ))}
              </ul>
            </details>
            <details>
              <summary>
                Scope & project notes
                <ChevronDown size={17} />
              </summary>
              <p>{page.note}</p>
            </details>
          </div>
        </div>
      </section>
      {page.collections.length > 0 && (
        <section className="service-section service-related">
          <div className="container-custom">
            <h2>Find your starting point.</h2>
            <div className="service-collections">
              {page.collections.map((collection) => (
                <details key={collection.title}>
                  <summary>
                    {collection.title}
                    <ChevronDown size={18} />
                  </summary>
                  <nav aria-label={collection.title}>
                    {collection.links.map((link) => (
                      <Link key={link.href} href={link.href}>
                        {link.title}
                      </Link>
                    ))}
                  </nav>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
      <ServiceConnections kind={kind} />
      <section className="service-section service-faq-section">
        <div className="container-custom">
          <div className="service-faq-layout">
            <div>
              <h2>
                A few things
                <br />
                <span>you might ask.</span>
              </h2>
              <p>Need to discuss a specific requirement?</p>
              <Link href={contact} className="service-inline-cta">
                Talk to Intorza
              </Link>
            </div>
            <ServiceFAQ faqs={faqs ?? page.faqs} />
          </div>
        </div>
      </section>
      <section className="service-final-section">
        <div className="container-custom">
          <div className="service-final-card">
            <div>
              <h2>
                Let's make your
                <br />
                next project clearer.
              </h2>
              <p>Share your brief and we'll help define the right scope.</p>
            </div>
            <div className="service-final-actions">
              <Link href={contact} className="btn-hard-light">
                {page.action}
              </Link>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <nav className="service-other-links" aria-label="More Intorza services">
            {Object.values(serviceLandings)
              .filter((item) => item.kind !== kind)
              .map((item) => (
                <Link key={item.path} href={item.path}>
                  {item.name}
                </Link>
              ))}
          </nav>
        </div>
      </section>
    </ServicePageFrame>
  );
}
