import Image from "next/image";
import { Camera, Check, Compass, Layers3 } from "lucide-react";

export default function ServicePresentationVisual({ kind, label }: { kind: "website" | "rendering" | "walkthrough"; label?: string }) {
  if (kind === "website") return <figure className="service-portfolio-preview">
    <div className="service-portfolio-navigation"><strong>Your studio.</strong><span>Selected work</span><span>Get in touch</span></div>
    <div className="service-portfolio-photo"><Image src="/services/interior-concept.webp" alt="Illustrative interior portfolio layout featuring a contemporary living room" width={1536} height={1024} sizes="(max-width: 767px) 90vw, 45vw" loading="eager"/><span>Residential / Design study</span></div>
    <div className="service-portfolio-copy"><p>{label ?? "Interior design portfolio"}</p><h3>Your projects.<br/>A considered first impression.</h3><div><span><Layers3 size={15}/>Project stories</span><span><Check size={15}/>Clear enquiry paths</span></div></div>
    <figcaption>Illustrative website concept with an AI-generated interior study.</figcaption>
  </figure>;
  return <figure className="service-render-preview">
    <div className="service-render-toolbar"><span>{kind === "rendering" ? <Compass size={17}/> : <Camera size={17}/>}<strong>{label ?? (kind === "rendering" ? "Interior visualization" : "Walkthrough concept")}</strong></span><span>Design study</span></div>
    <div className="service-render-photo"><Image src="/services/interior-concept.webp" alt="AI-generated contemporary apartment concept with a linen sofa, walnut joinery and warm lighting" width={1536} height={1024} sizes="(max-width: 767px) 90vw, 45vw" loading="eager"/>{kind === "walkthrough" && <svg viewBox="0 0 600 400" aria-hidden="true" className="service-camera-route"><path d="M65 335Q240 240 500 315" fill="none" stroke="white" strokeWidth="2" strokeDasharray="7 7"/><circle cx="65" cy="335" r="9" fill="#b94f29" stroke="white" strokeWidth="3"/><circle cx="500" cy="315" r="9" fill="#b94f29" stroke="white" strokeWidth="3"/></svg>}<span className="service-render-photo-label">{kind === "rendering" ? "Materials. Light. Atmosphere." : "Plan the journey through the space."}</span></div>
    <div className="service-render-palette"><span>{kind === "rendering" ? "A material-led perspective" : "Connected spaces, considered viewpoints"}</span><div aria-label="Illustrated material palette"><i style={{background:"#a4633c"}}/><i style={{background:"#283b54"}}/><i style={{background:"#c5b7a2"}}/><i style={{background:"#e5d7c1"}}/></div></div>
    <figcaption>AI-generated concept, not a client project{kind === "walkthrough" ? " or playable tour" : ""}.</figcaption>
  </figure>;
}
