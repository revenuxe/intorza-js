import Image from "next/image";
import { Check, FileText, ShieldCheck } from "lucide-react";
const dashboardPreview = "/dashboard-preview.webp";

interface Props {
  title?: React.ReactNode;
  subtitle?: string;
  video?: { src: string; poster: string; width: number; height: number };
  primaryLabel?: string;
  planNote?: string;
  image?: { src: string; alt: string; width: number; height: number };
  secondaryLink?: { href: string; label: string };
  highlights?: Array<{ value: string; label: string; lines?: [string, string] }>;
  compactHighlights?: boolean;
  showProductHunt?: boolean;
}

const HeroSection = ({
  title,
  subtitle,
  video,
  primaryLabel = "Create Quotation",
  planNote,
  image,
  secondaryLink,
  highlights = [
    { value: "+45%", label: "Efficiency" },
    { value: "500+", label: "Professionals" },
  ],
}: Props) => {
  return (
    <section className="studio-hero">
      <div className="container-custom">
        <div className="studio-hero-layout">
        <div className="studio-hero-copy">
          <h1>{title ?? <>Interior Design CRM &amp; <span>Quotation Software</span></>}</h1>
          <p>{subtitle ?? "Build a stronger interior business, from first enquiry to final invoice. Bring clients, quotations, projects and payments together in one workspace."}</p>
          <div className="hero-actions flex flex-wrap justify-center gap-3">
            <a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="btn-hard btn-hard-hover">{primaryLabel}</a>
            <a href={secondaryLink?.href ?? "/demo-videos"} className="btn-hard-ghost btn-hard-hover">{secondaryLink?.label ?? "See it in action"}</a>
          </div>
          <p className="hero-reassurance"><ShieldCheck size={18}/> No credit card required <span aria-hidden="true">·</span> Set up in minutes</p>
          {planNote && <p className="hero-plan-note">{planNote}</p>}
        </div>
        <div className={`studio-hero-art ${video ? "has-video" : ""}`}>
        <div className="hero-orbit" aria-hidden="true"/>
        <div className="studio-product-window">
          <div className="studio-window-bar"><span className="window-controls" aria-hidden="true"><i/><i/><i/></span><span>Intorza / Your workspace</span><span className="window-live">Built for your studio</span></div>
          {video ? <video autoPlay muted loop playsInline controls={false} disablePictureInPicture preload="auto" poster={video.poster} width={video.width} height={video.height} aria-label="Intorza quotation builder demonstration"><source src={video.src} type="video/mp4"/></video> : <Image src={image?.src ?? dashboardPreview} alt={image?.alt ?? "Interior project management dashboard in Intorza"} width={image?.width ?? 1890} height={image?.height ?? 890} sizes="(max-width: 1280px) 94vw, 1200px" loading="eager" fetchPriority="high" className="h-auto w-full"/>}
          <p className="mobile-product-caption">Your studio.<br/>Your connected workspace.</p>
        </div>
        {!video && <div className="hero-quotation-card"><div className="hero-card-title"><FileText size={18}/><span>Interior quotations</span></div><Image src="/quotation-preview.webp" alt="Itemized quotation workspace in Intorza" width={1896} height={893} sizes="(max-width: 767px) 50vw, 280px"/><p>Clear scope. Confident proposals.</p></div>}
        <div className="hero-floating-note"><span><Check size={20}/></span><div><strong>Everything in its place.</strong><p>Clients, projects and payments.</p></div></div>
        <div className="hero-brand-seal" aria-hidden="true"><FileText size={24}/><span>Less admin.<br/>More creating.</span></div>
        </div>
        </div>
        <div className="studio-proof studio-proof-compact"><p>Built for <strong>interior professionals.</strong></p><div className="studio-proof-items">{highlights.map(h=><div key={h.label}><strong>{h.value}</strong><span>{h.label}</span></div>)}<div><strong>All in one</strong><span>Workspace</span></div></div></div>
      </div>
    </section>
  );
};
export default HeroSection;
