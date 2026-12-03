import Image from "next/image";
import WorkingDrawingVisual from "./WorkingDrawingVisual";
import RenderingRoomVisual from "./RenderingRoomVisual";
import RenderingInputVisual from "./RenderingInputVisual";
import { renderingServices, renderingServicePath } from "@/data/3d-rendering-services";
import { drawingServicePages, drawingServicePath } from "@/data/drawing-service-pages";
import type { ServiceKind } from "@/data/service-landings";

export default function OfferingVisual({ kind, href }: { kind: ServiceKind; href: string }) {
  let content;
  if (kind === "drawings") {
    const page = drawingServicePages.find(item => drawingServicePath(item.slug) === href);
    content = <WorkingDrawingVisual kind={page?.visual ?? 0} compact/>;
  } else if (kind === "rendering") {
    const page = renderingServices.find(item => renderingServicePath(item.slug) === href);
    content = page ? "cardLabel" in page ? <RenderingInputVisual slug={page.slug}/> : <RenderingRoomVisual service={page}/> : <WorkingDrawingVisual compact/>;
  } else if (kind === "boq") {
    content = <div className="offering-boq-sheet"><span>Room / work / quantity</span>{["Wardrobe", "TV unit", "Ceiling"].map(item => <div key={item}><strong>{item}</strong><i/><i/></div>)}<div><span>Review the scope</span><i/></div></div>;
  } else {
    content = <div className={`offering-photo-study offering-photo-${kind}`}>{kind === "website" && <div><span>Your studio.</span><i/><i/></div>}<Image src="/services/interior-concept.webp" alt="" width={1536} height={1024} sizes="(max-width: 767px) 45vw, 30vw"/>{kind === "walkthrough" && <svg viewBox="0 0 400 220" aria-hidden="true"><path d="M40 190Q170 105 350 160" fill="none" stroke="white" strokeWidth="3" strokeDasharray="7 6"/><circle cx="40" cy="190" r="6" fill="white"/><circle cx="350" cy="160" r="6" fill="white"/></svg>}</div>;
  }
  return <div className={`service-offering-art offering-art-${kind}`} aria-hidden="true">{content}</div>;
}
