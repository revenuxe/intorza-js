"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import ContactForm from "./ContactForm";
import WhatsAppButton from "./website/WhatsAppButton";
import { SITE_EMAIL, SITE_PHONE, SITE_PHONE_E164 } from "@/lib/site";

export default function PageEnquiry() {
  const pathname = usePathname();
  const [selected, setSelected] = useState<{ path: string; subject: string } | null>(null);
  const section = useRef<HTMLElement>(null);
  const routeLabel =
    pathname === "/"
      ? "Intorza product and services"
      : pathname.split("/").filter(Boolean).at(-1)!.replace(/-/g, " ");
  const serviceCategory = pathname.startsWith("/services/")
    ? pathname.split("/")[2].replace(/-/g, " ")
    : "";
  const defaultSubject = (
    serviceCategory && serviceCategory !== routeLabel
      ? `${serviceCategory} / ${routeLabel}`
      : routeLabel
  ).replace(/^./, (char) => char.toUpperCase());
  const subject = selected?.path === pathname ? selected.subject : defaultSubject;

  useEffect(() => {
    if (pathname === "/contact") return;
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor =
        event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== "/contact" ||
        !url.searchParams.has("subject")
      )
        return;
      event.preventDefault();
      setSelected({
        path: pathname,
        subject: url.searchParams.get("subject")?.slice(0, 200) || defaultSubject,
      });
      window.history.pushState(null, "", "#enquiry");
      const firstField = section.current?.querySelector<HTMLInputElement>('input[name="name"]');
      const destination = firstField?.closest("label") ?? firstField ?? section.current;
      const headerBottom =
        document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 80;
      window.scrollTo({
        top: destination
          ? window.scrollY + destination.getBoundingClientRect().top - headerBottom - 24
          : window.scrollY,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      if (firstField) firstField.focus({ preventScroll: true });
      else section.current?.focus({ preventScroll: true });
    };
    // Capture before Next's link handler; the original URL remains a no-JS fallback.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, defaultSubject]);

  if (pathname === "/contact" || pathname.startsWith("/admin")) return null;
  return (
    <section
      id="enquiry"
      ref={section}
      tabIndex={-1}
      className="page-enquiry"
      aria-label="Discuss your project with Intorza"
    >
      <div className="container-custom page-enquiry-grid">
        <div className="page-enquiry-copy">
          <h2>
            Let’s talk about
            <br />
            your next step.
          </h2>
          <p>
            Tell us what you need help with. Share your project stage, available files or product
            question so our team can respond with the right context.
          </p>
          <div className="page-enquiry-topic">
            <span>Your enquiry</span>
            <strong>{subject}</strong>
          </div>
          <p className="page-enquiry-expectation">
            We will review your requirements and discuss the scope, timing and next steps with you.
          </p>
          <WhatsAppButton subject={subject} />
          <div className="page-enquiry-contact">
            <a href={`tel:${SITE_PHONE_E164}`}>
              <Phone size={17} />
              {SITE_PHONE}
            </a>
            <a href={`mailto:${SITE_EMAIL}`}>
              <Mail size={17} />
              Email our team
            </a>
          </div>
        </div>
        <div className="page-enquiry-form">
          <ContactForm key={pathname} initialSubject={subject} />
        </div>
      </div>
    </section>
  );
}
