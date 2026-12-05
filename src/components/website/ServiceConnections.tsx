import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { serviceLandings, type ServiceKind } from "@/data/service-landings";
import { serviceEditorial } from "@/data/service-editorial";

export function ServiceDeliverables({ kind }: { kind: ServiceKind }) {
  const content = serviceEditorial[kind];
  const contact = `/contact?subject=${encodeURIComponent(serviceLandings[kind].name)}`;
  return (
    <section className="service-section service-deliverables">
      <div className="container-custom">
        <div className="service-section-heading">
          <div>
            <p className="service-kicker">What your scope can include</p>
            <h2>
              A clear brief.
              <br />
              <span>A useful handover.</span>
            </h2>
          </div>
          <p>{content.result}</p>
        </div>
        <div className="service-deliverable-grid">
          {content.deliverables.map(([title, copy], index) => (
            <article key={title}>
              <span className="service-deliverable-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
        <div className="service-brief-banner">
          <div>
            <h3>Not sure which deliverables you need?</h3>
            <p>
              Send the files you have and tell us what the next review or presentation needs to
              achieve.
            </p>
          </div>
          <Link href={contact} className="btn-hard">
            Review my brief <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function ServiceConnections({ kind }: { kind: ServiceKind }) {
  return (
    <section className="service-section service-connections">
      <div className="container-custom">
        <div className="service-section-heading">
          <div>
            <p className="service-kicker">Connected project support</p>
            <h2>
              The next step.
              <br />
              <span>Connected to your brief.</span>
            </h2>
          </div>
          <p>
            Explore related support when your project moves from design decisions to documentation,
            presentation or a new client conversation.
          </p>
        </div>
        <nav className="service-connection-grid" aria-label="Connected interior project services">
          {serviceEditorial[kind].connections.map(([target, copy]) => (
            <Link href={serviceLandings[target].path} key={target}>
              <Check size={20} />
              <h3>{serviceLandings[target].name}</h3>
              <p>{copy}</p>
              <span>
                Explore {serviceLandings[target].name.toLowerCase()} <ArrowUpRight size={17} />
              </span>
            </Link>
          ))}
        </nav>
        <Link href="/services" className="service-inline-cta">
          View all interior project services <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
