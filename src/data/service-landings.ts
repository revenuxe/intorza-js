import { websiteAudiencePages, websiteAudiencePath, websiteFocusPages, websiteFocusPath } from "./website-audience-pages";
import { renderingServices, renderingServicePath } from "./3d-rendering-services";
import { threeDRenderingAudiences, threeDRenderingAudiencePath } from "./3d-rendering-audience-pages";
import { drawingServicePages, drawingServicePath } from "./drawing-service-pages";
import { drawingFaqs } from "./working-drawings";
import { boqDetailPages, boqDetailPath } from "./boq-detail-pages";
import { boqRoomPages, boqRoomPath } from "./boq-room-pages";
import { boqFaqs } from "./boq-service";
import { walkthroughServicePages, walkthroughServicePath } from "./walkthrough-service-pages";
import { walkthroughSpacePages, walkthroughSpacePath } from "./walkthrough-space-pages";
import { websiteDevelopmentFaqs, threeDInteriorRenderingFaqs, walkthroughFaqs } from "./service-faqs";

export type ServiceKind = "website" | "rendering" | "drawings" | "boq" | "walkthrough";
export type ServiceLink = { title: string; href: string; copy?: string };
export type ServiceLandingData = {
  kind: ServiceKind;
  name: string;
  path: string;
  title: string;
  accent: string;
  intro: string;
  action: string;
  benefits: string[];
  offerings: ServiceLink[];
  feature: { title: string; copy: string; points: string[] };
  steps: Array<[string, string]>;
  inputs: string[];
  note: string;
  collections: Array<{ title: string; links: ServiceLink[] }>;
  faqs: ReadonlyArray<{ q: string; a: string }>;
};

const sentence = (text: string) => text.match(/^.*?[.!?](?:\s|$)/)?.[0].trim() ?? text;

export const serviceLandings: Record<ServiceKind, ServiceLandingData> = {
  website: {
    kind: "website", name: "Website development", path: "/services/website-development",
    title: "Studio websites.", accent: "Built around you.",
    intro: "Websites for interior designers and architects. Showcase your projects and give clients a simple way to get in touch.",
    action: "Plan my website", benefits: ["Project-led portfolios", "Designed for mobile", "Clear enquiry paths", "Scope agreed upfront"],
    offerings: [
      { title: "A portfolio with purpose", copy: "Selected work, organized galleries and project stories that show your point of view.", href: websiteFocusPath("interior-design-portfolio") },
      { title: "Detailed project pages", copy: "Give each space the context, imagery and design details it deserves.", href: websiteFocusPath("interior-design-project-pages") },
      { title: "Clear service pages", copy: "Help the right clients understand where your practice can help.", href: websiteFocusPath("interior-design-service-pages") },
      { title: "A simpler enquiry path", copy: "Connect forms, calls and WhatsApp to the work that inspires an enquiry.", href: websiteFocusPath("interior-website-enquiry-flow") },
    ],
    feature: { title: "Let your projects do the talking.", copy: "A considered portfolio turns a quick browse into a better understanding of your practice.", points: ["Lead with your strongest work", "Pair images with the brief and design decisions", "Keep contact options close to relevant projects"] },
    steps: [["Discover your studio", "Share your work, audience and goals."], ["Shape the pages", "Agree the structure, imagery and content."], ["Design & build", "Bring your identity into a responsive website."], ["Review & launch", "Refine the agreed details and prepare for launch."]],
    inputs: ["Your logo and brand direction", "Selected project images and details", "Your services and studio story", "Your preferred contact options"],
    note: "The final page count, features and timeline are agreed after reviewing your brief. Search visibility depends on content, competition and continued SEO work.",
    collections: [{ title: "Websites for your kind of practice", links: websiteAudiencePages.map(page => ({ title: page.label, href: websiteAudiencePath(page.slug) })) }, { title: "Explore website planning guides", links: websiteFocusPages.map(page => ({ title: page.label, href: websiteFocusPath(page.slug) })) }],
    faqs: websiteDevelopmentFaqs,
  },
  rendering: {
    kind: "rendering", name: "3D interior rendering", path: "/services/3d-interior-rendering",
    title: "3D rendering.", accent: "Your vision, in view.",
    intro: "Interior rendering for designers and architects. Present your layouts, materials and lighting before the work begins.",
    action: "Discuss renders", benefits: ["Room-specific views", "Materials & lighting", "A clear review process", "Agreed output formats"],
    offerings: renderingServices.map(page => ({ title: page.label, href: renderingServicePath(page.slug), copy: sentence(page.intro) })),
    feature: { title: "Make the design easier to imagine.", copy: "Use the right perspectives to communicate the details that a floor plan cannot show on its own.", points: ["Show the relationship between furniture and space", "Review finish combinations and visual atmosphere", "Agree the rooms, views and detail level before work starts"] },
    steps: [["Share the plans", "Send your layout, dimensions and references."], ["Define the views", "Agree the spaces, perspectives and detail level."], ["Review the draft", "Gather clear feedback from your project team."], ["Finalize the visuals", "Receive the agreed files after review."]],
    inputs: ["Dimensioned floor plans or layouts", "Material and furniture references", "Lighting and design direction", "Required rooms and camera views"],
    note: "Scope, pricing and timing depend on the spaces, complexity and supplied information. Illustrative concepts on this page are not completed client projects.",
    collections: [{ title: "Rendering for your practice", links: threeDRenderingAudiences.map(page => ({ title: page.label, href: threeDRenderingAudiencePath(page.slug) })) }],
    faqs: threeDInteriorRenderingFaqs,
  },
  drawings: {
    kind: "drawings", name: "Interior working drawings", path: "/services/2d-interior-working-drawings",
    title: "Working drawings.", accent: "Every detail, clear.",
    intro: "Turn approved interior layouts and specifications into a clear drawing set for your team to review.",
    action: "Plan my drawings", benefits: ["Layouts & elevations", "Project-specific details", "Defined drawing scope", "Coordinated review set"],
    offerings: drawingServicePages.map(page => ({ title: page.name, href: drawingServicePath(page.slug), copy: sentence(page.intro) })),
    feature: { title: "Give the details a common language.", copy: "Bring plans, elevations and selected sections together so your team can discuss the same design information.", points: ["Document the approved design direction", "Reference supplied dimensions and specifications", "Confirm the views and detail level each sheet needs"] },
    steps: [["Send the brief", "Share plans, measurements and design references."], ["Agree the sheets", "Define the drawing list and required details."], ["Review together", "Consolidate comments with your project contact."], ["Prepare the set", "Incorporate agreed changes and deliver the files."]],
    inputs: ["Verified site dimensions and layouts", "Approved designs or render references", "Material and hardware specifications", "Required drawing list and file formats"],
    note: "Drawings document the supplied design within the agreed scope. Site conditions, engineering, fabrication and installation requirements need review by the responsible professionals.",
    collections: [], faqs: drawingFaqs,
  },
  boq: {
    kind: "boq", name: "Interior BOQ & cost estimation", path: "/services/interior-boq-cost-estimation",
    title: "Interior BOQs.", accent: "Clearly costed.",
    intro: "BOQ and cost estimation for interior professionals. Bring rooms, quantities and pricing inputs into one structured estimate.",
    action: "Request a BOQ", benefits: ["Room-wise quantities", "Itemized cost inputs", "Quotation-ready scope", "Clear assumptions"],
    offerings: boqDetailPages.map(page => ({ title: page.name, href: boqDetailPath(page.slug), copy: sentence(page.intro) })),
    feature: { title: "A clearer basis for the next quotation.", copy: "Connect the project scope with the quantities and assumptions behind the estimate.", points: ["Group items by room or work category", "Keep quantities, units and rates visible", "Review the information before preparing the proposal"] },
    steps: [["Share your documents", "Send the plans, drawings and project scope."], ["Confirm the basis", "Agree specifications, units and pricing inputs."], ["Review the estimate", "Check quantities and assumptions together."], ["Prepare your proposal", "Use the reviewed information in your quotation."]],
    inputs: ["Plans and relevant working drawings", "Room list and work specifications", "Material selections and measurement basis", "Agreed rates or supplied pricing inputs"],
    note: "Estimates depend on the drawings, quantities and rates available at preparation. Actual execution costs may vary. BOQ preparation is a separate service; automatic software import is not implied.",
    collections: [{ title: "Explore room-specific BOQs", links: boqRoomPages.map(page => ({ title: page.name, href: boqRoomPath(page.slug) })) }],
    faqs: boqFaqs,
  },
  walkthrough: {
    kind: "walkthrough", name: "3D walkthrough & 360 visualization", path: "/services/3d-walkthrough-360-visualization",
    title: "3D walkthroughs.", accent: "See the whole space.",
    intro: "Walkthroughs and 360° views that help clients understand your interior design, room by room.",
    action: "Plan a tour", benefits: ["Planned camera journeys", "Connected room views", "Project-specific scope", "Defined review stages"],
    offerings: walkthroughServicePages.map(page => ({ title: page.name, href: walkthroughServicePath(page.slug), copy: page.summary })),
    feature: { title: "Bring the whole journey into view.", copy: "Choose the route and moments that explain your design, from the first arrival to the final room.", points: ["Agree the rooms and key viewpoints", "Show transitions and spatial relationships", "Define the source files and review stages upfront"] },
    steps: [["Share the design", "Send layouts, models and presentation goals."], ["Plan the journey", "Agree scenes, viewpoints and camera movement."], ["Review the sequence", "Consolidate feedback around the agreed route."], ["Deliver the visuals", "Receive the output in the agreed format."]],
    inputs: ["Floor plans and available 3D files", "Approved design and material direction", "Spaces and key moments to show", "Presentation format and review contact"],
    note: "Existing renders alone may not contain the source information needed for animation. Production scope, duration and timing are confirmed after reviewing the project files.",
    collections: [{ title: "Walkthroughs by space", links: walkthroughSpacePages.map(page => ({ title: page.name, href: walkthroughSpacePath(page.slug) })) }],
    faqs: walkthroughFaqs,
  },
};
