import ServiceDetail from "@/components/website/ServiceDetail";
import RenderingInputVisual from "@/components/website/RenderingInputVisual";
import RenderingRoomVisual from "@/components/website/RenderingRoomVisual";
import ServicePresentationVisual from "@/components/website/ServicePresentationVisual";
import { renderingServices, renderingServicePath } from "@/data/3d-rendering-services";

export type RenderingService = (typeof renderingServices)[number];
export function renderingServiceFaqs(service: RenderingService) {
  return [
    { q: service.question, a: service.answer },
    { q: `What should I provide for ${service.label.toLowerCase()}?`, a: `Useful starting inputs include ${service.inputs.join(", ").toLowerCase()}. We review the available information before confirming the scope.` },
    { q: "How are cost, timing and revisions agreed?", a: "These depend on the spaces, views, detail level and available inputs. Share your requirements so scope, delivery format, review steps and pricing can be agreed before work starts." },
  ];
}
export default function RenderingServicePage({ service }: { service: RenderingService }) {
  const isGuide = "cardLabel" in service;
  const photographic = ["living-room-rendering", "full-home-visualization", "photorealistic-rendering", "design-concept-visualization"].includes(service.slug);
  return <ServiceDetail kind="rendering" title={service.label} intro={service.intro} visual={isGuide ? <RenderingInputVisual slug={service.slug}/> : photographic ? <ServicePresentationVisual kind="rendering" label={service.label}/> : <RenderingRoomVisual service={service}/>} details={service.considerations} inputs={service.inputs} related={renderingServices.filter(item => item.slug !== service.slug && ("cardLabel" in item) === isGuide).map(item => ({ title: item.label, href: renderingServicePath(item.slug) }))} faqs={renderingServiceFaqs(service)}/>
}
