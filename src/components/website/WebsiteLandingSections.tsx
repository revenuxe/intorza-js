import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

export function WebsiteProcess({
  contact,
  focus = "your studio",
}: {
  contact: string;
  focus?: string;
}) {
  const steps = [
    [
      "Understand your practice",
      `We discuss ${focus}, your audience, your existing website and the projects you want to attract. You share the brand and project material available.`,
    ],
    [
      "Agree the website plan",
      "We map the pages, content and visitor journey, then confirm the features, responsibilities, review stages and timeline in your scope.",
    ],
    [
      "Design, build and refine",
      "We develop the agreed visual direction into responsive pages. You review the layouts and content at defined points so feedback stays clear.",
    ],
    [
      "Check, launch and hand over",
      "We check layouts, links and enquiry routes, review the final content with you and prepare the agreed launch and handover. Ongoing support can be scoped separately.",
    ],
  ];
  return (
    <section id="how-we-work" className="container-custom web-section">
      <div className="web-section-title">
        <p className="web-eyebrow">How we work</p>
        <h2>
          From your first brief
          <br />
          to a website ready to launch.
        </h2>
        <p>You know what we need from you, what comes next and when to review the work.</p>
      </div>
      <div className="web-priorities">
        {steps.map(([title, copy], index) => (
          <article key={title}>
            <span className="web-number">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
      <div className="web-project-note">
        <div>
          <strong>Have a website in mind?</strong>
          <p>Share your current site or a few references, plus the pages and features you need.</p>
        </div>
        <Link href={contact} className="btn-hard">
          Discuss my website <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export function WebsiteDeliverables({ contact }: { contact: string }) {
  return (
    <section className="web-sitemap">
      <div className="container-custom web-sitemap-grid">
        <div>
          <p className="web-eyebrow">What we build with you</p>
          <h2>
            A complete experience.
            <br />
            From browsing to enquiry.
          </h2>
          <p>
            Your proposal sets out the exact deliverables. We plan the essentials around how
            visitors discover your work and decide to contact you.
          </p>
          <Link href={contact} className="service-inline-cta">
            Get a website scope <ArrowUpRight size={16} />
          </Link>
        </div>
        <ul className="web-deliverables">
          {[
            [
              "A design that reflects your practice",
              "Typography, colour and page layouts shaped around your brand and approved content.",
            ],
            [
              "Pages that work across screens",
              "Responsive layouts with readable content, clear navigation and usable calls to action.",
            ],
            [
              "Project and service content",
              "A structure for selected work, project details and the services included in your agreed page plan.",
            ],
            [
              "Clear contact routes",
              "An enquiry journey using the agreed form, email, phone or WhatsApp options, checked before launch.",
            ],
            [
              "Page-level search foundations",
              "Descriptive headings, page titles, metadata and internal links for the pages in scope. Search rankings are not guaranteed.",
            ],
            [
              "A defined launch and handover",
              "Final review, agreed publishing responsibilities and guidance on the website setup. Hosting, content updates and ongoing support are confirmed in your proposal.",
            ],
          ].map(([title, copy]) => (
            <li key={title}>
              <Check size={19} />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
