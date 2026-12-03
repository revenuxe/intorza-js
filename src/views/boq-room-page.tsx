import ServiceDetail from "@/components/website/ServiceDetail";
import BoqRoomVisual from "@/components/website/BoqRoomVisual";
import { boqRoomFaqs, boqRoomPages } from "@/data/boq-room-pages";
import { boqDetailPages, boqDetailPath } from "@/data/boq-detail-pages";

export default function BoqRoomPage({ page }: { page: (typeof boqRoomPages)[number] }) {
  return <ServiceDetail kind="boq" title={`${page.name} Interior BOQ & Cost Estimation`} intro={page.intro} visual={<BoqRoomVisual slug={page.slug} name={page.name} focus={page.focus}/>} details={page.considerations} inputs={page.inputs} related={page.related.map(slug => boqDetailPages.find(item => item.slug === slug)).filter(item => item !== undefined).map(item => ({ title: item.name, href: boqDetailPath(item.slug) }))} faqs={boqRoomFaqs(page)}/>
}
