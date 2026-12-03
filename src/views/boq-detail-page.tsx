import ServiceDetail from "@/components/website/ServiceDetail";
import BoqServiceVisual from "@/components/website/BoqServiceVisual";
import ServiceExample from "@/components/website/ServiceExample";
import { boqExamples } from "@/data/service-examples";
import { boqDetailPages, boqDetailPath, boqDetailFaqs } from "@/data/boq-detail-pages";

export default function BoqDetailPage({ page }: { page: (typeof boqDetailPages)[number] }) {
  return <ServiceDetail kind="boq" title={page.name} intro={page.intro} visual={<BoqServiceVisual slug={page.slug}/>} details={page.details} inputs={page.inputs} related={boqDetailPages.filter(item => item.slug !== page.slug).map(item => ({ title: item.name, href: boqDetailPath(item.slug) }))} faqs={boqDetailFaqs(page)} example={<ServiceExample example={boqExamples[page.slug]}/>}/>
}
