import ServiceHeroBenefits from "./ServiceHeroBenefits";
import Link from "next/link";
import type { ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import { ServicePageFrame } from "./ServiceLanding";
import { ServiceFAQ } from "./ServiceSections";
import { serviceLandings, type ServiceKind, type ServiceLink } from "@/data/service-landings";
import ServiceExplainer from "./ServiceExplainer";
import BriefFiles from "./BriefFiles";
import ServiceJourney from "./ServiceJourney";
import ServiceConnections, { ServiceDeliverables } from "./ServiceConnections";
import { SITE_PHONE_E164 } from "@/lib/site";
import WhatsAppButton from "./WhatsAppButton";
import ServiceHeroHeading from "./ServiceHeroHeading";

export type ServiceDetailProps = {
  kind: ServiceKind;
  title: string;
  intro: string;
  visual: ReactNode;
  details: ReadonlyArray<ReadonlyArray<string>>;
  inputs: readonly string[];
  related: ServiceLink[];
  faqs: ReadonlyArray<{ q: string; a: string }>;
  context?: { title: string; copy: string };
  example?: ReactNode;
};

export default function ServiceDetail({
  kind,
  title,
  intro,
  visual,
  details,
  inputs,
  related,
  faqs,
  context,
  example,
}: ServiceDetailProps) {
  const parent = serviceLandings[kind];
  const contact = `/contact?subject=${encodeURIComponent(title)}`;
  const whatsapp = `https://wa.me/${SITE_PHONE_E164.replace("+", "")}?text=${encodeURIComponent(`Hi Intorza, I would like to discuss ${title.toLowerCase()}.`)}`;
  return (
    <ServicePageFrame>
      <section className="service-hero service-detail-hero">
        <div className="container-custom">
          <div className="service-hero-grid">
            <div className="service-hero-copy">
              <ServiceHeroHeading title={title} />
              <p>{intro}</p>
              <div className="service-hero-actions">
                <Link href={contact} className="btn-hard">
                  Discuss your project
                </Link>
                <WhatsAppButton subject={title} />
              </div>
              <ServiceHeroBenefits kind={kind} />
            </div>
            <div className={`service-hero-visual service-visual-${kind}`}>{visual}</div>
          </div>
        </div>
      </section>
      <ServiceExplainer kind={kind} resultVisual={visual} />
      <section id="project-scope" className="service-section">
        <div className="container-custom">
          <div className="service-section-heading">
            <h2>
              The details.
              <br />
              <span>Made easier to review.</span>
            </h2>
            <p>
              Define the right information, views and deliverables for this part of your project.
            </p>
          </div>
          <div className="service-scope-disclosures">
            {details.map(([heading, copy]) => (
              <details key={heading} open>
                <summary>
                  <span>{heading}</span>
                  <ChevronDown size={18} />
                </summary>
                <p>{copy}</p>
              </details>
            ))}
          </div>
          {context && (
            <details className="service-detail-context">
              <summary>
                {context.title}
                <ChevronDown size={18} />
              </summary>
              <p>{context.copy}</p>
            </details>
          )}
        </div>
      </section>
      {example && (
        <div className="container-custom service-worked-example">
          <details>
            <summary>
              See a worked example
              <ChevronDown size={18} />
            </summary>
            {example}
          </details>
        </div>
      )}
      <ServiceDeliverables kind={kind} />
      <ServiceJourney kind={kind} subject={title} />
      <ServiceConnections kind={kind} />
      <section className="service-section service-start">
        <div className="container-custom service-start-grid">
          <div>
            <h2>
              Your brief.
              <br />
              <span>A clear starting point.</span>
            </h2>
            <p>
              Share your available files and requirements. We'll review the inputs before confirming
              scope and timing.
            </p>
            <Link href={contact} className="btn-hard">
              Start the conversation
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
                {inputs.map((input) => (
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
              <p>{parent.note}</p>
            </details>
          </div>
        </div>
      </section>
      <section className="service-section service-faq-section">
        <div className="container-custom service-faq-layout">
          <div>
            <h2>
              Questions?
              <br />
              <span>Let's make it clear.</span>
            </h2>
            <p>Discuss the details that matter to your project.</p>
            <Link href={contact} className="service-inline-cta">
              Talk to Intorza
            </Link>
          </div>
          <ServiceFAQ faqs={faqs} />
        </div>
      </section>
      <section className="service-final-section">
        <div className="container-custom">
          <div className="service-final-card">
            <div>
              <h2>
                Your next project.
                <br />A better-defined brief.
              </h2>
              <p>Tell us what you're working on and where you need support.</p>
            </div>
            <div className="service-final-actions">
              <Link href={contact} className="btn-hard-light">
                Discuss your project
              </Link>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>
          {related.length > 0 && (
            <details open className="service-more-options service-detail-related">
              <summary>
                Explore related services
                <ChevronDown size={18} />
              </summary>
              <nav aria-label="Related services" className="service-detail-related-links">
                {related.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.title}
                  </Link>
                ))}
              </nav>
            </details>
          )}
          <Link href={parent.path} className="service-parent-link">
            Explore all {parent.name.toLowerCase()} services
          </Link>
        </div>
      </section>
    </ServicePageFrame>
  );
}
