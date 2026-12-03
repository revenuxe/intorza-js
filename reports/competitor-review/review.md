# Competitor review and Intorza implementation

Reviewed 3 December 2026. Primary comparison: Dzylo, DecorFlow and Inbecto. Additional benchmarks: Infurnia and Houzz Pro. Public desktop and mobile screenshots for the three primary competitors are saved beside this report. This is a public-page and interface review, not a verified Google position, backlink or conversion-rate audit.

## What the competitors communicate well

| Site | Observed content and interface approach | Application to Intorza |
| --- | --- | --- |
| [Dzylo](https://dzylo.ai/) | Organizes its navigation around business functions. Feature sections connect a specific operational need to a product screen and a dedicated page. Customer evidence and demo links support the sales journey. | Make individual tools discoverable from the header and homepage. Pair each capability with its real screen and a useful next step. Only publish customer evidence Intorza can substantiate. |
| [DecorFlow](https://decorflow.in/) | Explains the project lifecycle, then connects workflow stages to feature pages. Its pages distinguish practical problems, features, audience and next actions. [Quotation page](https://decorflow.in/features/quotation-software). | Explain how measurements, quotations, projects and invoices relate. Keep claims limited to the functionality documented in Intorza's existing content. |
| [Inbecto](https://inbecto.com/) | Uses concise business language, desktop and phone product previews, an interactive job walkthrough, clear pricing access and a sample workspace. Its [interior designer page](https://inbecto.com/for/interior-designers) focuses on concrete jobs rather than broad marketing claims. | Use short descriptions, a keyboard-accessible workflow explorer, visible screenshots and direct pricing/demo links. Do not imply that Intorza offers a public demo workspace or competitor-only capabilities. |
| [Infurnia](https://www.infurnia.com/interior-design-software) | Separates design, visualization and documentation, and supports product explanations with visuals and customer stories. | Give each service a clear deliverable and review process, rather than mixing software features with human-delivered services. |
| [Houzz Pro](https://pro.houzz.com/pro) | Connects tools to specific trades and uses product video and customer stories to explain value. | Keep product demos easy to reach and provide service-specific enquiry paths. Genuine client stories would be valuable future evidence. |

## Search visibility: observations versus inference

These sites have descriptive page titles, dedicated capability pages, contextual internal links and useful workflow explanations. Those are observable characteristics. It is reasonable to infer that they help visitors and search engines understand the subject of each page. They do not establish why any specific domain ranks above another.

Actual ranking analysis needs query, country, device and date context, plus indexing and performance evidence. No Search Console account, competitor backlink dataset or verified position-tracking report was available in this review. A search result appearing in the research tool is not a measured Google rank.

Google's [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) emphasizes original, useful information and descriptive headings. It explicitly rejects the idea of a preferred word count. Its [page experience guidance](https://developers.google.com/search/docs/appearance/page-experience) discusses mobile usability and Core Web Vitals while making clear that strong experience scores do not guarantee top rankings.

## Changes applied to Intorza

- Fixed the header's double spacing: navigation is fixed and the mobile hero reserves a single, smaller top offset.
- Replaced the crowded logo/contact-pill arrangement with a compact brand mark and one mobile menu control. Desktop navigation groups product and service pages; the mobile dialog supports Escape and scroll restoration.
- Added a four-stage, keyboard-accessible product explorer using actual Intorza screens: site visit, quotation, project and invoice.
- Retained all eight product-screen cards and added clear discovery of the five separately scoped services.
- Rebuilt the five main service pages around an overview, visual, linked deliverables, outcome checklist, process, project inputs, FAQs and enquiry CTA.
- Rebuilt the service detail templates with unique topic content, visual examples, concise scope cards and expandable supporting explanations.
- Restructured the software feature pages around capabilities, a screen-supported workflow, practical guidance, preparation checklist, pricing and related tools.
- Added an optimized, clearly labelled AI-generated interior concept for the rendering service, walkthrough concept and illustrative studio website previews. Actual software screenshots remain separate.
- Preserved existing route addresses, metadata, structured data and original service FAQ answers. No competitor text, artwork, customer identities or unsupported capabilities were copied.

## Content rules for the redesign

Make the service or feature explicit in the heading or immediate explanation. Keep visible summaries short enough to scan; use expandable sections for optional depth. Explain what the user supplies, what they receive and what happens next. Keep quotation software, AI credit usage and separately scoped design services distinct.

Use Intorza's orange/navy identity and real product screenshots. Keep hero eyebrow text absent. Avoid invented customer logos, savings claims, awards or delivery promises. Improve trust with genuine project outputs, permissioned customer stories and clearer product documentation when those are available.

## Verification

`npm run check:responsive` checks every public route at 320px and 1440px, additional homepage widths, fixed-header clearance, equal mobile hero actions, navigation, image loading, the calculator, AI video settings and contact controls. Its results are written to `reports/ui-review/audit.json`. `npm run check:site` checks rendered pages, links, metadata, structured data, redirects, sitemap and hero imagery.

## Generated visual provenance

Tool: built-in `image_gen` using the imagegen skill. Project asset: `public/services/interior-concept.webp`, converted to optimized WebP from the generated original. It is explicitly presented as an AI-generated concept, not customer work. The generator's original is retained under Codex generated images.

Final generation prompt:

> Use case: photorealistic-natural. Asset: an original illustrative architectural visualization for Intorza's 3D interior rendering service webpage. Create a sophisticated photorealistic contemporary Indian urban apartment living room, architecturally believable, impeccably detailed. Wide landscape 3:2 composition with full room visible. Low oatmeal linen sectional sofa, sculptural dark walnut coffee table, restrained rust orange accent chair, matte plaster walls, walnut wall panels and stone media wall, subtle navy decorative accents, tall glazing on left with soft afternoon daylight filtered through sheer curtains, warm indirect cove lighting. Strong spatial depth, tasteful real materials and realistic fabric texture, editorial architectural photography, precise joinery, calm lived-in but uncluttered styling, premium design magazine quality. Eye-height architectural camera with correct verticals, no ultra-wide distortion. This is a standalone room visualization, no website layout, no interface, no text, no logos, no watermark, no people. Avoid cartoon, low-poly, line art, flat vector or excessive gold. Convey craftsmanship and material realism. No claims of an existing real property or client project.
