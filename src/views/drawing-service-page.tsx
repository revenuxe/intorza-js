import ServiceDetail from "@/components/website/ServiceDetail";
import WorkingDrawingVisual from "@/components/website/WorkingDrawingVisual";
import ServiceExample from "@/components/website/ServiceExample";
import { drawingExamples } from "@/data/service-examples";
import { drawingServicePages, drawingServicePath, drawingDetailFaqs } from "@/data/drawing-service-pages";

export default function DrawingServicePage({ page }: { page: (typeof drawingServicePages)[number] }) {
  return <ServiceDetail kind="drawings" title={page.name} intro={page.intro} visual={<div className="service-drawing-board"><WorkingDrawingVisual kind={page.visual}/><p>Illustrative drawing concept. Not to scale.</p></div>} details={page.details} inputs={page.inputs} related={drawingServicePages.filter(item => item.slug !== page.slug).map(item => ({ title: item.name, href: drawingServicePath(item.slug) }))} faqs={drawingDetailFaqs(page)} example={<ServiceExample example={drawingExamples[page.slug]}/>}/>
}
