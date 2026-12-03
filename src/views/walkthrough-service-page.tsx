import ServiceDetail from "@/components/website/ServiceDetail";
import { WalkthroughServiceVisual } from "@/components/website/WalkthroughVisual";
import { walkthroughServicePages, walkthroughServicePath, walkthroughServiceFaqs } from "@/data/walkthrough-service-pages";

export default function WalkthroughServicePage({ page }: { page: (typeof walkthroughServicePages)[number] }) {
  return <ServiceDetail kind="walkthrough" title={page.name} intro={page.intro} visual={<WalkthroughServiceVisual slug={page.slug} name={page.name} title={page.visualTitle}/>} details={page.details} inputs={page.inputs} related={page.related.map(slug => walkthroughServicePages.find(item => item.slug === slug)).filter(item => item !== undefined).map(item => ({ title: item.name, href: walkthroughServicePath(item.slug) }))} faqs={walkthroughServiceFaqs(page)}/>
}
