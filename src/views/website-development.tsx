import ServiceLanding from "@/components/website/ServiceLanding";
import { websiteDevelopmentFaqs } from "@/data/service-faqs";
export { websiteDevelopmentFaqs } from "@/data/service-faqs";
export default function WebsiteDevelopmentPage({ faqs = websiteDevelopmentFaqs }: { faqs?: Array<{ q: string; a: string }> }) { return <ServiceLanding kind="website" faqs={faqs}/>; }
