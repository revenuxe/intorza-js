"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Check, FileText, Mail, MessageCircle } from "lucide-react";
import WorkingDrawingVisual from "./WorkingDrawingVisual";
import type { ServiceKind } from "@/data/service-landings";

const explanations = {
  website: { title: "Turn a visit into a conversation.", intro: "Explore how a visitor moves from your portfolio to a useful project enquiry.", tabs: ["Portfolio", "Project story", "Enquiry"], stages: [
    ["Make your work easy to find.", "Lead with selected projects. Help visitors recognize the spaces and services that fit their needs.", "Organized project galleries", "Clear routes into each project"],
    ["Give the images some context.", "Pair the project photography with its brief, materials and design decisions.", "Project-specific information", "A contact option close to the work"],
    ["Make the next step clear.", "Ask for useful project details and offer the contact options your studio actually uses.", "A focused enquiry form", "Phone or WhatsApp where appropriate"],
  ] },
  rendering: { title: "From a plan to a clearer picture.", intro: "See how layout information, a visual study and focused feedback work together.", tabs: ["Layout", "Visualize", "Review"], stages: [
    ["Start with the room geometry.", "Share the current layout, dimensions and openings so the view starts from the right project information.", "Dimensioned plans and elevations", "Rooms and views agreed upfront"],
    ["Bring materials and light into view.", "Use the selected perspectives to explain furniture, finishes and the atmosphere of the proposed space.", "Materials and furniture references", "Project-specific camera views"],
    ["Review the design details together.", "Gather feedback around the layout, lighting and finishes before the agreed files are finalized.", "One consolidated set of comments", "Changes tied to the agreed scope"],
  ] },
  drawings: { title: "One design. Different views.", intro: "Switch between the drawing types used to communicate an interior design.", tabs: ["Plan", "Elevation", "Detail"], stages: [
    ["Explain where things belong.", "A plan shows furniture, room relationships and the positions supplied in your approved layout.", "Verified site dimensions", "Furniture and openings in context"],
    ["Show the design from the front.", "Elevations describe the arrangement of panels, storage, finishes and selected vertical dimensions.", "External and internal arrangements", "Material references where supplied"],
    ["Clarify the important connections.", "Selected details help your team discuss depth, interfaces and the agreed documentation level.", "Views defined by the project brief", "Vendor and site checks remain essential"],
  ] },
  boq: { title: "See the structure behind the total.", intro: "Follow an illustrative example from a drawing to quantities and an estimate.", tabs: ["Drawings", "Quantities", "Estimate"], stages: [
    ["Establish the measurement basis.", "Use the available drawings and specifications to identify the work included in the estimate.", "Current drawings and scope", "Units and assumptions made explicit"],
    ["Keep each quantity visible.", "Separate work items by their description, quantity and unit so the team can review the basis.", "Room-wise or item-wise structure", "Quantities checked against the drawings"],
    ["Apply the agreed pricing inputs.", "Connect reviewed quantities to supplied rates. Check the assumptions before relying on the result.", "Project-specific pricing inputs", "A reviewed basis for your quotation"],
  ] },
  walkthrough: { title: "Guide attention through the space.", intro: "Explore how viewpoints, a camera route and review priorities shape a walkthrough brief.", tabs: ["Viewpoint", "Camera route", "Review"], stages: [
    ["Choose what the viewer should see.", "Identify the rooms, focal points and spatial relationships that explain the design.", "Key views agreed with your team", "A defined presentation purpose"],
    ["Connect the important moments.", "Plan the camera route around arrival points, transitions and the spaces included in the scope.", "A deliberate sequence of views", "A route suited to the available model"],
    ["Review the sequence with a clear brief.", "Gather comments on the route, materials and design before final production and delivery.", "Consolidated project feedback", "Output format and scope confirmed"],
  ] },
};

function WebsiteJourney({ step }: { step: number }) {
  return <div className="explain-browser"><div className="explain-browser-bar"><strong>Your studio.</strong><span>Work / Studio / Contact</span></div>{step < 2 ? <><Image src="/services/interior-concept.webp" alt="AI-generated interior concept inside an illustrative portfolio layout" width={1536} height={1024} sizes="(max-width: 767px) 90vw, 45vw"/><div className="explain-browser-copy"><span>{step === 0 ? "Selected work" : "Project story"}</span><h4>{step === 0 ? "Spaces with a point of view." : "The choices behind the space."}</h4><div className="explain-browser-tags">{(step === 0 ? ["Residential", "Commercial", "Interiors"] : ["Brief", "Materials", "Design details"]).map(label => <span key={label}>{label}</span>)}</div></div></> : <div className="explain-enquiry"><MessageCircle size={28}/><h4>Tell us about your project.</h4><div>Project type <span>Interior design</span></div><div>Project location <span>Your city</span></div><div>What do you have in mind?<span>Scope, timing and project details</span></div><p><Mail size={16}/>A clear route to your studio</p></div>}<p className="explain-art-note">Illustrative website layout; no enquiry is submitted.</p></div>;
}

function QuantityStudy({ estimate }: { estimate: boolean }) {
  const rows = [{ item: "Wardrobe", qty: 4.2, rate: 1800 }, { item: "TV unit", qty: 4.8, rate: 2000 }, { item: "Ceiling", qty: 8, rate: 1100 }];
  return <div className="explain-quantity-sheet"><div><FileText size={22}/><span>Illustrative BOQ</span></div><h4>{estimate ? "Review the pricing inputs." : "Make the quantities clear."}</h4><table><thead><tr><th>Work item</th><th>Quantity</th>{estimate && <th>Amount</th>}</tr></thead><tbody>{rows.map(row => <tr key={row.item}><th scope="row">{row.item}</th><td>{row.qty} m²</td>{estimate && <td>₹{(row.qty * row.rate).toLocaleString("en-IN")}</td>}</tr>)}</tbody></table>{estimate && <div className="explain-estimate-total"><span>Example work value</span><strong>₹25,960</strong></div>}<p>Illustrative quantities{estimate ? " and rates" : ""}, not a project quotation. {estimate ? "Example excludes taxes." : "Verify measurements and units."}</p></div>;
}

function RenderStudy({ route, review }: { route?: boolean; review?: boolean }) {
  return <div className="explain-render-study"><div><Image src="/services/interior-concept.webp" alt="AI-generated living-room concept used to illustrate design viewpoints and review" width={1536} height={1024} sizes="(max-width: 767px) 90vw, 45vw"/>{route && <svg viewBox="0 0 600 400" className="explain-route" aria-hidden="true"><path d="M70 330Q240 230 500 300" fill="none" stroke="white" strokeWidth="3" strokeDasharray="8 7"/><circle cx="70" cy="330" r="11" fill="#b94f29" stroke="white" strokeWidth="3"/><circle cx="500" cy="300" r="11" fill="#b94f29" stroke="white" strokeWidth="3"/></svg>}{review && <div className="explain-review-pins"><span>Lighting</span><span>Finishes</span><span>Joinery</span></div>}</div><p>{route ? "Illustrative camera route, not a playable tour." : review ? "Example review priorities on an AI-generated concept." : "AI-generated living-room concept, not a client project."}</p></div>;
}

export default function ServiceExplainer({ kind, resultVisual }: { kind: ServiceKind; resultVisual?: ReactNode }) {
  const [active, setActive] = useState(0);
  const content = explanations[kind];
  const [heading, copy, firstPoint, secondPoint] = content.stages[active];
  let art: ReactNode;
  if (kind === "website") art = <WebsiteJourney step={active}/>;
  else if (kind === "drawings") art = <div className="explain-drawing-sheet"><WorkingDrawingVisual kind={[0,8,9][active]}/><p>Illustrative {content.tabs[active].toLowerCase()} study. Not to scale.</p></div>;
  else if (kind === "boq") art = active === 0 ? <div className="explain-drawing-sheet"><WorkingDrawingVisual/><p>Example source drawing. Not to scale.</p></div> : <QuantityStudy estimate={active === 2}/>;
  else if (kind === "rendering" && active === 0) art = <div className="explain-drawing-sheet"><WorkingDrawingVisual/><p>Illustrative plan, not a measured client drawing.</p></div>;
  else if (kind === "rendering" && active === 1 && resultVisual) art = <div className="explain-topic-result">{resultVisual}</div>;
  else art = <RenderStudy route={kind === "walkthrough" && active === 1} review={active === 2}/>;
  return <section className="service-explainer-section"><div className="container-custom"><div className="visual-section-heading"><h2>{content.title}</h2><p>{content.intro}</p></div><div className="visual-step-tabs" role="tablist" aria-label={`${kind} visual explanation`}>{content.tabs.map((tab,index) => <button key={tab} id={`service-explain-${index}`} type="button" role="tab" aria-selected={index === active} aria-controls="service-explainer-panel" tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => { if (!["ArrowRight","ArrowLeft","Home","End"].includes(event.key)) return; event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? 2 : (active + (event.key === "ArrowRight" ? 1 : -1) + 3) % 3; setActive(next); document.getElementById(`service-explain-${next}`)?.focus(); }}>{tab}</button>)}</div><div className="visual-explainer-panel" role="tabpanel" id="service-explainer-panel" aria-labelledby={`service-explain-${active}`} tabIndex={0}><div className="visual-explainer-art">{art}</div><div className="visual-explainer-copy"><h3>{heading}</h3><p>{copy}</p><ul>{[firstPoint,secondPoint].map(point => <li key={point}><Check size={17}/>{point}</li>)}</ul></div></div></div></section>;
}
