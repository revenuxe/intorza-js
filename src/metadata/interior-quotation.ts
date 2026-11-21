import { createMetadata } from "@/lib/next-seo";
import { breadcrumbSchema, faqPageSchema, softwareAppSchema } from "@/lib/seo";
import { quotationFaqs } from "@/data/quotation-page";
import { SITE_URL } from "@/lib/site";

const title = "Interior Quotation Tool for Designers & Contractors | Intorza";
const description =
  "Create room-wise BOQs, cost materials and labour, calculate GST and share branded PDF quotations on WhatsApp. Manage approvals, invoices, payments and teams.";
export const metadata = createMetadata({ title, description, path: "/interior-quotation" });
export const structuredData = [
  {
    ...softwareAppSchema({
      url: `${SITE_URL}/interior-quotation`,
      description:
        "Interior quotation software for designers and contractors to prepare itemized proposals, export PDFs and connect accepted quotations to invoicing.",
    }),
    featureList: [
      "Room-wise BOQ and quotations",
      "Material and labour costing",
      "Starter rate library",
      "BOQ to quotation",
      "GST calculations",
      "Multiple quotation layouts",
      "Custom colours and themes",
      "Branded PDF proposals",
      "WhatsApp PDF sharing",
      "Client approval tracking",
      "GST invoices and payment receipts",
      "Project and payment management",
      "Team management",
    ],
  },
  breadcrumbSchema([{ name: "Interior Quotation", path: "/interior-quotation" }]),
  faqPageSchema(quotationFaqs),
];
