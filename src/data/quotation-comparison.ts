// Public vendor pages reviewed on 23 November 2026. These are published
// capabilities, not results of hands-on product testing or plan guarantees.
export const comparisonReviewedOn = "23 November 2026";

export const comparisonAxes = [
  { key: "ai", label: "AI & starting a quotation" },
  { key: "costing", label: "Room-wise costing & rates" },
  { key: "tax", label: "GST & commercial details" },
  { key: "presentation", label: "Presentation & client review" },
  { key: "payments", label: "Payments & billing" },
  { key: "operations", label: "Beyond the quotation" },
] as const;

type ComparisonKey = (typeof comparisonAxes)[number]["key"];
export type ComparisonFeatures = Record<ComparisonKey, string>;
type Competitor = {
  id: string;
  name: string;
  focus: string;
  summary: string;
  consider: string;
  intorzaFit: string;
  features: ComparisonFeatures;
  sources: { label: string; url: string }[];
};

export const intorzaComparison: ComparisonFeatures = {
  ai: "Editable drafts from a floor plan or project brief. Review quantities and rates; AI uses credits.",
  costing: "Room-wise BOQs, material and labour costing, reusable material and hardware rates.",
  tax: "Configurable GST, discounts, business GSTIN and quotation payment stages.",
  presentation:
    "Custom layouts, colours and branded PDFs; WhatsApp PDF sharing and recorded approval status.",
  payments:
    "UPI ID, payment QR image and bank details in the document; invoices, receipts and recorded part payments.",
  operations:
    "Connected client records, projects, site measurements, dashboard and team assignments.",
};

export const quotationCompetitors: Competitor[] = [
  {
    id: "houscade",
    name: "Houscade",
    focus: "Proposals & client decisions",
    summary:
      "Connects floor-plan-based quoting with online client decisions, payment links and studio administration.",
    consider:
      "Worth evaluating if online proposal approval, Razorpay collection or accounting exports are central to your process.",
    intorzaFit:
      "Choose Intorza when your daily work centres on editable BOQs, branded PDFs and payment instructions in the proposal, followed by connected invoicing.",
    features: {
      ai: "Advertises AI floor-plan-to-BOQ generation and AI-drafted client messages.",
      costing: "Room-based BOQs, a studio material catalogue and saved rates.",
      tax: "GST on quoted work, payment milestones and accounting exports.",
      presentation:
        "Branded PDFs, shareable proposals, version-locked revisions and online client decisions.",
      payments: "Advertises Razorpay and UPI payment links, alongside invoices and milestones.",
      operations:
        "CRM, client portal, procurement, time tracking and studio roles; check plan access.",
    },
    sources: [
      { label: "Product & workflow", url: "https://houscade.in/" },
      { label: "Plans & limits", url: "https://houscade.in/pricing" },
    ],
  },
  {
    id: "pakka",
    name: "Pakka",
    focus: "WhatsApp-led execution",
    summary:
      "Organises sales, design, money and site work into connected desks for interior and design-build firms.",
    consider:
      "Worth evaluating for WhatsApp-driven site reporting, quality-check-linked payments and multi-person payment approval.",
    intorzaFit:
      "Choose Intorza when you want to work directly in a quotation workspace, review an AI draft and move the accepted proposal into projects and billing.",
    features: {
      ai: "Talk to Quote drafts BOQ lines from a brief and floor plan, using your own library rates.",
      costing: "Saved rate cards, recipes and bundles; missing prices are flagged for review.",
      tax: "Room- or workstream-based proposals with GST and a payment plan.",
      presentation: "Branded proposal links with device verification and proposal-open tracking.",
      payments:
        "Payment schedules, client receipts, QC-linked payables and a second-person approval process.",
      operations: "Sales, Design, Money and Ops desks; site teams can report through WhatsApp.",
    },
    sources: [
      { label: "Sales Desk", url: "https://www.pakka.work/sales-desk" },
      { label: "Money Desk", url: "https://www.pakka.work/money-desk" },
    ],
  },
  {
    id: "dzynflow",
    name: "DzynFlow",
    focus: "Interactive proposals & pricing AI",
    summary:
      "DesignQuote emphasises room-wise proposals, AI pricing assistance and visibility into client engagement.",
    consider:
      "Worth evaluating for live proposal analytics, selectable finish tiers and AI margin suggestions.",
    intorzaFit:
      "Choose Intorza when you want AI to help establish an editable scope, then present your reviewed costing, brand and payment details in a client-ready PDF.",
    features: {
      ai: "Advertises pricing suggestions, generated descriptions and quotation intelligence.",
      costing: "Room-wise quotations, scope presets and pricing packages.",
      tax: "Advertises automatic GST, discounts, totals and business GSTIN fields.",
      presentation: "Live links, view tracking, finish tiers, client decisions and themed PDFs.",
      payments:
        "FinFlow advertises project expenses, payments and margin tracking. Confirm your required collection flow.",
      operations:
        "Suite includes quotation, CRM/calendar and finance tools; availability depends on the plan.",
    },
    sources: [
      { label: "DesignQuote features", url: "https://dzynflow.com/interior-quotation-software" },
      { label: "AI quoting", url: "https://dzynflow.com/interior-design-quotation-ai" },
      { label: "Project finance", url: "https://dzynflow.com/interior-design-finance-software" },
    ],
  },
  {
    id: "decorics",
    name: "Decorics",
    focus: "Studio presentation & fee options",
    summary:
      "Builds proposals around room libraries, studio identity and alternative ways to charge design fees.",
    consider:
      "Worth evaluating if side-by-side fee options, a public portfolio and mobile proposal pages are your priorities.",
    intorzaFit:
      "Choose Intorza when AI-assisted scope preparation, material and hardware rates, and connected quotation-to-invoice records are central to your work.",
    features: {
      ai: "The reviewed quotation page emphasises reusable libraries; AI floor-plan drafting is not described there.",
      costing: "Room and project-type libraries, starter rates and multiple measurement modes.",
      tax: "Advertises CGST/SGST or IGST selection from client state and GSTIN, plus discounts.",
      presentation: "Studio-branded web proposals and matching PDFs; multiple fee options on Pro.",
      payments:
        "Payment schedules, invoices, receipts, UPI and bank instructions, plus project-money records.",
      operations: "Client enquiries, public studio portfolio and project spending summaries.",
    },
    sources: [
      { label: "Quotation features", url: "https://decorics.com/quotations" },
      { label: "Billing & studio workflow", url: "https://decorics.com/" },
    ],
  },
  {
    id: "decorflow",
    name: "DecorFlow",
    focus: "Procurement & studio operations",
    summary:
      "Connects surveys and costing to quotations, procurement, deliveries, invoicing and a client portal.",
    consider:
      "Worth evaluating when purchase orders, goods receipts and vendor-bill checks are key requirements.",
    intorzaFit:
      "Choose Intorza when your priority is preparing, branding and revising client quotations with payment instructions, then keeping billing and project records together.",
    features: {
      ai: "Publishes plan-based AI credits for quotation, BOQ and room-design generation.",
      costing: "Room-based BOQs, material/labour splits, catalogue rates and markups.",
      tax: "GST quotation breakdowns, quotation revisions and stage-wise GST invoices.",
      presentation: "Client PDFs, version histories and portal review; WhatsApp sharing is manual.",
      payments:
        "Milestone billing and recorded payments; its FAQ says client portal payments are not available.",
      operations:
        "CRM, site surveys, purchase orders, delivery records and vendor-bill comparison.",
    },
    sources: [
      { label: "Quotation features", url: "https://decorflow.in/features/quotation-software" },
      { label: "Workflow & payment FAQ", url: "https://decorflow.in/faq" },
      { label: "AI & plan availability", url: "https://decorflow.in/pricing" },
    ],
  },
  {
    id: "inbecto",
    name: "Inbecto",
    focus: "Drawings, ordering & job costing",
    summary:
      "Combines quoting with dimensioned joinery drawings, vendor orders and project cost tracking.",
    consider:
      "Worth evaluating for drawing-led sales, window fabrication, purchase/work orders and payroll alongside interiors.",
    intorzaFit:
      "Choose Intorza when a floor plan or brief should lead into a reviewable quotation draft, branded PDFs and connected client, invoice and payment records.",
    features: {
      ai: "Design studio offers room planning and AI imagery; floor-plan-to-BOQ AI is not established by the reviewed interior page.",
      costing: "Room/item pricing with dimensioned kitchen, wardrobe and furniture drawings.",
      tax: "GST invoicing and branded quotation terms; confirm any specific quotation tax split you need.",
      presentation: "Own-logo quotations, design selections and client project links.",
      payments: "Bank details, invoices, payment tracking and costs compared with contract value.",
      operations: "Purchase/work orders, site reports, attendance, leave and payroll.",
    },
    sources: [
      { label: "Interior studio workflow", url: "https://inbecto.com/for/interior-designers" },
      { label: "Room planning & AI imagery", url: "https://inbecto.com/design" },
    ],
  },
  {
    id: "interioflow",
    name: "Interioflow",
    focus: "Approval trails & client portal",
    summary:
      "Emphasises quotation history, code-confirmed client decisions and site-based materials and payment records.",
    consider:
      "Worth evaluating if formal change approvals, material allocation and a dedicated client portal drive your workflow.",
    intorzaFit:
      "Choose Intorza when your focus is AI-assisted quotation preparation, reusable rates and branded proposals with UPI or bank details, followed by invoicing.",
    features: {
      ai: "The reviewed feature page focuses on approvals and site records; AI quotation drafting is not described there.",
      costing: "Site materials, labour and custom priced lines, with a vendor rate book.",
      tax: "GST by line/material, additive quotation versions and a recorded change history.",
      presentation: "PDF quotations, emailed-code approvals, design sign-off and a client portal.",
      payments: "Milestone-linked fees, collection stages and paid/pending records.",
      operations: "Material stock and allocation, site milestones and role-based staff access.",
    },
    sources: [
      { label: "Features & approval workflow", url: "https://interioflow.in/features" },
      { label: "Site licensing & plans", url: "https://interioflow.in/pricing" },
    ],
  },
];
