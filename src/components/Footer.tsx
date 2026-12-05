import Image from "next/image";
import Link from "next/link";
import FooterMenu from "@/components/FooterMenu";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import {
  SITE_ADDRESS_TEXT,
  SITE_EMAIL,
  SITE_MAP_URL,
  SITE_PHONE,
  SITE_PHONE_E164,
} from "@/lib/site";
import { serviceLandings } from "@/data/service-landings";
import PageEnquiry from "./PageEnquiry";

const groups = [
  {
    title: "Product",
    links: [
      ["Interior quotations", "/interior-quotation"],
      ["AI quotation builder", "/ai-quotation-builder"],
      ["Pricing", "/#pricing"],
      ["Watch a demo", "/demo-videos"],
    ],
  },
  {
    title: "Services",
    links: [
      ["All interior project services", "/services"],
      ["Website development", "/services/website-development"],
      ["3D rendering", "/services/3d-interior-rendering"],
      ["Working drawings", "/services/2d-interior-working-drawings"],
      ["BOQ & estimation", "/services/interior-boq-cost-estimation"],
      ["Walkthrough & 360", "/services/3d-walkthrough-360-visualization"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Intorza", "/about"],
      ["Guides & resources", "/articles"],
      ["Contact us", "/contact"],
    ],
  },
];
const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/intorza/", icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/intorza/", icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@Intorza", icon: Youtube },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Intorza/61595329928865/",
    icon: Facebook,
  },
];
const legal = [
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Cookies", "/cookies"],
  ["Refunds", "/refund"],
];

export default function Footer() {
  return (
    <>
      <PageEnquiry />
      <footer id="contact" className="site-footer">
        <div className="footer-shell">
          <div className="footer-main">
            <div className="footer-brand">
              <Link href="/" aria-label="Intorza home" className="footer-logo">
                <Image
                  src="/intorza-logo.webp"
                  alt="Intorza"
                  width={1080}
                  height={219}
                  sizes="170px"
                />
              </Link>
              <p>Your interior business. Better connected.</p>
              <div className="footer-contact-actions">
                <a href={`tel:${SITE_PHONE_E164}`}>
                  <Phone size={15} aria-hidden="true" />
                  {SITE_PHONE}
                </a>
                <a href={`mailto:${SITE_EMAIL}`} aria-label={`Email ${SITE_EMAIL}`}>
                  <Mail size={17} aria-hidden="true" />
                  <span>Email us</span>
                </a>
              </div>
            </div>
            <nav className="footer-navigation" aria-label="Footer links">
              {groups.map((group) => (
                <FooterMenu key={group.title} title={group.title}>
                  <ul>
                    {group.links.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href} prefetch={false}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </FooterMenu>
              ))}
            </nav>
          </div>
          <div className="footer-service-directory">
            <div className="footer-directory-intro">
              <div>
                <h2>Services for your interior design business</h2>
                <p>
                  Explore visualization, documentation, estimation and website support for your
                  practice.
                </p>
              </div>
              <Link href="/services">Explore all services ↗</Link>
            </div>
            <nav className="footer-service-groups" aria-label="Interior project service directory">
              {Object.values(serviceLandings).map((service) => (
                <FooterMenu key={service.kind} title={service.name}>
                  <ul>
                    <li>
                      <Link href={service.path} prefetch={false}>
                        All {service.name.toLowerCase()}
                      </Link>
                    </li>
                    {service.offerings.slice(0, 6).map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} prefetch={false}>
                          {item.title}
                        </Link>
                      </li>
                    ))}
                    {service.collections
                      .flatMap((collection) => collection.links)
                      .slice(0, 3)
                      .map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} prefetch={false}>
                            {item.title}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </FooterMenu>
              ))}
            </nav>
          </div>
          <div className="footer-local">
            <address>
              <a href={SITE_MAP_URL} target="_blank" rel="noopener noreferrer">
                <MapPin size={16} aria-hidden="true" />
                <span>{SITE_ADDRESS_TEXT}</span>
              </a>
            </address>
            <nav aria-label="Social media" className="footer-socials">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Intorza on ${label} (opens in a new tab)`}
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Intorza. All rights reserved.</p>
            <nav aria-label="Legal links">
              {legal.map(([label, href]) => (
                <Link key={href} href={href} prefetch={false}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
