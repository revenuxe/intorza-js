import ServiceDetail from "@/components/website/ServiceDetail";
import WebsitePlanningVisual from "@/components/website/WebsitePlanningVisual";
import ServicePresentationVisual from "@/components/website/ServicePresentationVisual";
import type { WebsiteDevelopmentPageData } from "@/data/website-audience-pages";

export default function WebsiteAudiencePage({ page }: { page: WebsiteDevelopmentPageData }) {
  const photographic = ["designer-editorial", "studio-grid", "portfolio-board", "case-study-sequence"].includes(page.visualization);
  return <ServiceDetail kind="website" title={page.title.replace(" | Intorza", "")} intro={page.intro} visual={photographic ? <ServicePresentationVisual kind="website" label={page.label}/> : <WebsitePlanningVisual page={page}/>} details={page.priorities.map(item => [item.title, item.copy])} inputs={page.contentChecklist} related={page.relatedLinks.map(item => ({ title: item.label, href: item.href }))} faqs={page.faq} context={{ title: "The thinking behind your website", copy: page.pointOfView }}/>
}
