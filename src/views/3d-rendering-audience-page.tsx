import ServiceDetail from "@/components/website/ServiceDetail";
import ThreeDRenderingAudienceVisual from "@/components/website/ThreeDRenderingAudienceVisual";
import type { ThreeDRenderingAudience } from "@/data/3d-rendering-audience-pages";

export default function ThreeDRenderingAudiencePage({ page }: { page: ThreeDRenderingAudience }) {
  return <ServiceDetail kind="rendering" title={page.title.replace(" | Intorza", "")} intro={page.intro} visual={<ThreeDRenderingAudienceVisual page={page}/>} details={page.priorities.map(item => [item.title, item.copy])} inputs={page.inputs} related={page.related.map(item => ({ title: item.label, href: item.href }))} faqs={page.faqs} context={{ title: page.approachHeading, copy: page.approach }}/>
}
