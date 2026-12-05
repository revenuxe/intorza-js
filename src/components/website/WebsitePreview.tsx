import { ArrowUpRight } from "lucide-react";
import type { WebsiteDevelopmentPageData } from "@/data/website-audience-pages";

export default function WebsitePreview({ page }: { page?: WebsiteDevelopmentPageData }) {
  const variant = page?.visualization ?? "overview";
  const heading =
    variant === "architecture-drawing"
      ? "Form. Space. Purpose."
      : variant === "contractor-sequence"
        ? "From plan to handover."
        : variant === "enquiry-flow"
          ? "Let’s talk about your space."
          : variant === "service-tree"
            ? "Design for the way you live."
            : variant === "case-study-sequence"
              ? "The courtyard residence."
              : variant === "studio-grid"
                ? "Many perspectives. One studio."
                : variant === "portfolio-board"
                  ? "An index of considered spaces."
                  : "Spaces with a signature.";
  return (
    <div
      className={`website-preview preview-${variant}`}
      role="img"
      aria-label={`Compact ${page?.label.toLowerCase() ?? "studio website"} layout concept`}
    >
      <div className="website-preview-nav">
        <strong>
          {variant === "architecture-drawing"
            ? "FORM / PRACTICE"
            : variant === "contractor-sequence"
              ? "BUILD / CO."
              : "ATELIER / STUDIO"}
        </strong>
        <span>Work &nbsp; About &nbsp; Contact</span>
      </div>
      <div className="website-preview-body">
        <div className="website-preview-editorial">
          <span>{page?.label ?? "Independent design practice"}</span>
          <strong>{heading}</strong>
          <div className="website-preview-rule" />
          <span className="website-preview-link">
            {variant === "enquiry-flow" ? "Start a conversation" : "Discover our work"}
            <ArrowUpRight size={13} />
          </span>
        </div>
        <div className="website-preview-art" aria-hidden="true">
          <i className="preview-arch" />
          <i className="preview-window" />
          <i className="preview-plinth" />
          <i className="preview-orb" />
        </div>
      </div>
      <div className="website-preview-footer">
        <span>
          {variant === "case-study-sequence"
            ? "Brief / Materials / Outcome"
            : "Interiors / Architecture / Objects"}
        </span>
        <span>Selected work — 01</span>
      </div>
    </div>
  );
}
