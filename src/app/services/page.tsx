import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServicePageFrame } from "@/components/website/ServiceLanding";
import { serviceLandings } from "@/data/service-landings";
import { serviceEditorial } from "@/data/service-editorial";
import { JsonLd, createMetadata } from "@/lib/next-seo";
import { breadcrumbSchema } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const title = "Interior Project Support Services | 3D, Drawings, BOQ & Websites | Intorza";
const description =
  "Explore Intorza services for interior designers, architects and contractors: 3D rendering, working drawings, BOQ estimation, walkthroughs and studio websites.";
export const metadata = createMetadata({ title, description, path: "/services" });
const services = Object.values(serviceLandings);

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Services", path: "/services" }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/services#webpage`,
            url: `${SITE_URL}/services`,
            name: title,
            description,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: services.map((service, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: serviceEditorial[service.kind].heading,
                url: SITE_URL + service.path,
              })),
            },
          },
        ]}
      />
      <ServicePageFrame>
        <div className="web-design-page">
          <section className="web-main-hero">
            <div className="container-custom">
              <p className="web-eyebrow">For designers, architects and contractors</p>
              <h1 className="services-directory-heading">
                Interior project support.
                <br />
                From design to presentation.
              </h1>
              <p className="web-intro">
                Find the right support for your next client review, drawing package, project
                estimate or studio website. Choose a service below, or send your brief and we will
                help define the scope.
              </p>
              <Link href="/contact?subject=Interior%20project%20support" className="btn-hard">
                Help me scope my project <ArrowUpRight size={18} />
              </Link>
            </div>
          </section>
          <section className="container-custom web-section">
            <div className="web-section-title">
              <p className="web-eyebrow">Explore our services</p>
              <h2>Choose the support your project needs.</h2>
            </div>
            <div className="services-directory-grid">
              {services.map((service) => (
                <article key={service.path}>
                  <p className="web-eyebrow">{serviceEditorial[service.kind].audience}</p>
                  <h2>
                    <Link href={service.path}>
                      {serviceEditorial[service.kind].heading}
                      <ArrowUpRight size={22} />
                    </Link>
                  </h2>
                  <p>{serviceEditorial[service.kind].result}</p>
                  <nav aria-label={`${service.name} options`}>
                    {service.offerings.map((item) => (
                      <Link key={item.href} href={item.href}>
                        {item.title}
                        <ArrowUpRight size={15} />
                      </Link>
                    ))}
                  </nav>
                  {service.collections.map((collection) => (
                    <details key={collection.title}>
                      <summary>{collection.title}</summary>
                      <nav aria-label={collection.title}>
                        {collection.links.map((item) => (
                          <Link href={item.href} key={item.href}>
                            {item.title}
                          </Link>
                        ))}
                      </nav>
                    </details>
                  ))}
                </article>
              ))}
            </div>
          </section>
          <section className="web-contact">
            <div className="container-custom">
              <p className="web-eyebrow">One brief. A coordinated starting point.</p>
              <h2>Need more than one service?</h2>
              <p>
                Share your project stage, available files and intended output. We can discuss the
                relevant services together and agree responsibilities, timing and deliverables
                before production.
              </p>
              <Link
                href="/contact?subject=Combined%20project%20services"
                className="btn-hard-light"
              >
                Discuss my project <ArrowUpRight size={18} />
              </Link>
            </div>
          </section>
        </div>
      </ServicePageFrame>
    </>
  );
}
