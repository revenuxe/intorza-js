import Link from "next/link";
import ProductWorkflow from "./ProductWorkflow";
import { serviceLandings } from "@/data/service-landings";
import { FileText, Layers3, Receipt, Users, Ruler, Check, LayoutDashboard, ChevronDown } from "lucide-react";
import Image from "next/image";
import { productImageDimensions } from "@/data/product-images";

const tools = [
  { title: "Interior quotations", icon: FileText, href: "/interior-quotation", points: ["Itemized work scope", "Quantities and rates", "Tax calculations", "PDF proposals"], note: "Keep project details, specifications and rates handy. Review the scope before sharing your quotation.", action: "Create a quotation" },
  { title: "Project management", icon: Layers3, href: "/interior-project-management", points: ["Project records", "Client context", "Team assignments", "Connected quotations"], note: "Start with the client and the project details. Keep the accepted quotation connected as work progresses.", action: "Organize your projects" },
  { title: "Invoices & payments", icon: Receipt, href: "/interior-invoice-software", points: ["Invoice generation", "Payment records", "Outstanding balances", "Billing history"], note: "Review the accepted quotation and billing details before generating the invoice. Record payments as they arrive.", action: "Manage your billing" },
  { title: "Client management", icon: Users, href: "/interior-design-crm", points: ["Contact details", "Client projects", "Quotation records", "Payment context"], note: "Bring contact details and project records together so your next client conversation starts with the right context.", action: "Connect your clients" },
  { title: "Site measurements", icon: Ruler, href: "/interior-site-measurement", points: ["Measurement projects", "Site visit planning", "Team assignments", "Location details"], note: "Add the site and project details, assign the visit and keep measurements organized for the next step.", action: "Plan your site visits" },
  { title: "Business dashboard", icon: LayoutDashboard, href: "/interior-design-dashboard", points: ["Project overview", "Revenue records", "Quotation status", "Payment totals"], note: "Your overview reflects recorded business activity. Keep quotations, invoices and payments up to date.", action: "View your workspace" },
  { title: "Team collaboration", icon: Users, href: "/interior-team-management", points: ["Team members", "Role management", "Project assignments", "Attendance records"], note: "Add your team, organize roles and connect people to their project assignments.", action: "Explore team management" },
  { title: "Quotation tracking", icon: FileText, href: "/interior-quotation-management", points: ["Saved quotations", "Client proposals", "Quotation status", "Connected projects"], note: "Keep proposals organized and record the next step as clients review your quotations.", action: "Keep proposals organized" },
];

const toolImages: Record<string, string> = {
  "/interior-quotation": "/quotation-preview.webp",
  "/interior-project-management": "/my-project-preview.webp",
  "/interior-invoice-software": "/invoice-preview.webp",
  "/interior-design-crm": "/clients-preview.webp",
  "/interior-site-measurement": "/site-measurement-preview.webp",
  "/interior-design-dashboard": "/dashboard-preview.webp",
  "/interior-team-management": "/team-preview.webp",
  "/interior-quotation-management": "/my-quotation-preview.webp",
};

export default function StudioExperience() {
  return <>
    <section id="features" className="studio-explore section-padding"><div className="container-custom">
      <div className="studio-section-heading"><h2>Interior business software.<br/><span>Built around your studio.</span></h2><p>Purpose-built tools for the business behind beautiful interiors. Find your starting point.</p></div>
      <div className="studio-category-grid">{tools.map((tool, index) => <article className={`studio-category-card tone-${index}`} key={tool.title}>
        <div className="category-heading"><span className="category-icon"><tool.icon size={32} strokeWidth={1.5}/></span><div><h3>{tool.title}</h3><Link href={tool.href}>Explore the tool</Link></div></div>
        <Link href={tool.href} className="category-preview" aria-label={`Explore ${tool.title.toLowerCase()}`}>
          <div className="category-preview-toolbar" aria-hidden="true"><span className="preview-window-dots"><i/><i/><i/></span><span>Intorza workspace</span><span className="preview-toolbar-icon"><tool.icon size={14}/></span></div>
          <div className="category-preview-screen"><Image src={toolImages[tool.href]} alt={`Intorza ${tool.title.toLowerCase()} screen`} {...productImageDimensions[toolImages[tool.href]]} sizes="(max-width: 767px) 90vw, (max-width: 1280px) 45vw, 560px" className="category-product-image"/></div>
        </Link>
        <ul>{tool.points.map(point => <li key={point}><Check size={16}/>{point}</li>)}</ul>
        <details><summary>Good to know<ChevronDown size={16}/></summary><p>{tool.note}</p></details>
        <Link className="category-action" href={tool.href}>{tool.action}</Link>
      </article>)}</div>
    </div></section>
    <ProductWorkflow/>
    <section className="home-services service-section"><div className="container-custom"><div className="studio-section-heading"><h2>Software for the business.<br/><span>Support for the project.</span></h2><p>Need more than a workspace? Explore separately scoped services for your next interior project or studio website.</p></div><div className="home-service-grid">{Object.values(serviceLandings).map(item => <Link href={item.path} key={item.path}><span className="service-offering-icon">{item.kind === "website" ? <LayoutDashboard size={24}/> : item.kind === "rendering" ? <Layers3 size={24}/> : item.kind === "boq" ? <Receipt size={24}/> : item.kind === "drawings" ? <Ruler size={24}/> : <FileText size={24}/>}</span><h3>{item.name}</h3><p>{item.benefits.join(" / ")}</p><span className="service-offering-link">Explore the service</span></Link>)}</div></div></section>
  </>;
}
