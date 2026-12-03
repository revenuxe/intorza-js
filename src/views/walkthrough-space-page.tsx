import ServiceDetail from "@/components/website/ServiceDetail";
import { WalkthroughSpaceVisual } from "@/components/website/WalkthroughVisual";
import { walkthroughSpaceFaqs, walkthroughSpacePages } from "@/data/walkthrough-space-pages";
import { walkthroughServicePages, walkthroughServicePath } from "@/data/walkthrough-service-pages";

export default function WalkthroughSpacePage({ page }: { page: (typeof walkthroughSpacePages)[number] }) {
  return <ServiceDetail kind="walkthrough" title={`${page.name} 3D Walkthrough`} intro={page.intro} visual={<WalkthroughSpaceVisual name={page.name} focus={page.focus} variant={page.variant}/>} details={page.details} inputs={page.inputs} related={page.related.map(slug => walkthroughServicePages.find(item => item.slug === slug)).filter(item => item !== undefined).map(item => ({ title: item.name, href: walkthroughServicePath(item.slug) }))} faqs={walkthroughSpaceFaqs(page)}/>
}
