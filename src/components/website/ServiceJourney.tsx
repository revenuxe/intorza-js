import Link from "next/link";
import { ArrowUpRight, Check, ClipboardCheck, FileCheck2 } from "lucide-react";
import { serviceLandings, type ServiceKind } from "@/data/service-landings";

export default function ServiceJourney({ kind, subject }: { kind: ServiceKind; subject?: string }) {
  const page = serviceLandings[kind];
  const contact = `/contact?subject=${encodeURIComponent(subject ?? page.name)}`;
  return (
    <>
      <section className="service-section service-outcomes">
        <div className="container-custom service-outcomes-grid">
          <div className="service-outcomes-copy">
            <h2>{page.feature.title}</h2>
            <p>{page.feature.copy}</p>
            <Link href={contact} className="service-inline-cta">
              Discuss your requirements <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="service-review-board">
            <div className="service-review-heading">
              <span>
                <ClipboardCheck size={22} aria-hidden="true" />
              </span>
              <div>
                <strong>What we'll plan together</strong>
                <p>{page.name}</p>
              </div>
            </div>
            <ol>
              {page.feature.points.map((point, i) => (
                <li key={point}>
                  <span className="service-review-number">0{i + 1}</span>
                  <p>{point}</p>
                  <Check size={17} aria-hidden="true" />
                </li>
              ))}
            </ol>
            <div className="service-review-note">
              <FileCheck2 size={18} aria-hidden="true" />
              <span>A shared brief before production starts.</span>
            </div>
          </div>
        </div>
      </section>
      <section id="how-we-work" className="service-section service-journey">
        <div className="container-custom">
          <div className="service-section-heading">
            <h2>
              How we work.
              <br />
              <span>To a clear handover.</span>
            </h2>
            <p>Know what happens next, what we need from you and where your feedback fits.</p>
          </div>
          <ol className="service-journey-grid">
            {page.steps.map(([title, copy], i) => (
              <li key={title}>
                <div className="service-step-top">
                  <span>0{i + 1}</span>
                  <span className="service-step-dot" aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
          <div className="service-brief-banner">
            <div>
              <h3>Have a project in mind?</h3>
              <p>Share your requirements. We'll confirm scope, timing and pricing.</p>
            </div>
            <Link href={contact} className="btn-hard">
              {page.action}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
