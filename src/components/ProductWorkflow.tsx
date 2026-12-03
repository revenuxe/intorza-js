"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, FileText, Layers3, Receipt, Ruler } from "lucide-react";
import { productImageDimensions } from "@/data/product-images";

const projectStages = [
  { label: "Site visit", icon: Ruler, title: "Start with the details on site.", text: "Organize the measurement project, site location and team assignment before preparing your proposal.", image: "/site-measurement-preview.webp", href: "/interior-site-measurement", link: "Explore site measurements", points: ["Create a measurement project", "Assign the site visit", "Keep location details together"] },
  { label: "Quotation", icon: FileText, title: "Give the scope a clear price.", text: "Build an itemized quotation with quantities, rates and specifications. Review the proposal before exporting the PDF.", image: "/quotation-preview.webp", href: "/interior-quotation", link: "Explore quotation tools", points: ["Define the work items", "Review quantities and pricing", "Share a professional PDF"] },
  { label: "Project", icon: Layers3, title: "Keep the accepted work connected.", text: "Bring client details, the accepted quotation and project records into a workspace your team can follow.", image: "/my-project-preview.webp", href: "/interior-project-management", link: "Explore project management", points: ["Connect the client and quotation", "Organize project information", "Keep the team in context"] },
  { label: "Invoice", icon: Receipt, title: "See the billing behind the work.", text: "Create an invoice from an accepted quotation. Record payments and review the remaining balance against the right project.", image: "/invoice-preview.webp", href: "/interior-invoice-software", link: "Explore invoices and payments", points: ["Generate the invoice", "Record received payments", "Review outstanding balances"] },
];

export default function ProductWorkflow({ quotation = false }: { quotation?: boolean }) {
  const stages = quotation ? [projectStages[1], { ...projectStages[2], label: "Proposals", title: "Keep revisions and decisions in view.", text: "Find saved quotations, edit the scope as it changes and record the client's decision before moving forward.", image: "/my-quotation-preview.webp", href: "/interior-quotation-management", link: "Explore quotation management", points: ["Keep proposals together", "Review the current version", "Record quotation status"] }, projectStages[3]] : projectStages;
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return <section id="how-it-works" className="product-workflow service-section"><div className="container-custom">
    <div className="studio-section-heading"><h2>{quotation ? <>Build the proposal.<br/><span>Follow it through.</span></> : <>From the site visit<br/><span>to the final invoice.</span></>}</h2><p>{quotation ? "Create the quote, keep the accepted version clear and connect the next invoice. Explore each screen." : "See how Intorza connects the records behind an interior project. Choose a step to explore."}</p></div>
    <div role="tablist" aria-label="Interior project workflow" className="product-workflow-tabs">{stages.map((item, index) => <button key={item.label} type="button" role="tab" id={`workflow-tab-${index}`} aria-selected={active === index} aria-controls="workflow-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0 : event.key === "End" ? stages.length - 1 : (active + (event.key === "ArrowRight" ? 1 : -1) + stages.length) % stages.length;
      setActive(next); document.getElementById(`workflow-tab-${next}`)?.focus();
    }}><item.icon size={18}/><span>{item.label}</span></button>)}</div>
    <div id="workflow-panel" role="tabpanel" aria-labelledby={`workflow-tab-${active}`} tabIndex={0} className="product-workflow-panel"><div className="product-workflow-copy"><h3>{stage.title}</h3><p>{stage.text}</p><ul>{stage.points.map(point => <li key={point}><Check size={16}/>{point}</li>)}</ul><Link href={stage.href} className="service-inline-cta">{stage.link}</Link></div><div className="product-workflow-screen"><div className="category-preview-toolbar"><span className="preview-window-dots" aria-hidden="true"><i/><i/><i/></span><span>{stage.label} / Intorza workspace</span><stage.icon size={15}/></div><Image key={stage.image} src={stage.image} alt={`Intorza ${stage.label.toLowerCase()} workspace`} {...productImageDimensions[stage.image]} sizes="(max-width: 767px) 90vw, 65vw"/></div></div>
    <Link href="/demo-videos" className="workflow-demo-link">Watch the English & Hindi product demos</Link>
  </div></section>;
}
