import { createMetadata } from "@/lib/next-seo";
import { breadcrumbSchema, faqPageSchema, softwareAppSchema } from "@/lib/seo";
import { quotationFaqs } from "@/data/quotation-page";
import { SITE_URL } from "@/lib/site";

const title = "Best Interior Quotation Tool for Interior Designers | Intorza";
const description =
  "Build room-wise interior quotations with GST, discounts, UPI and bank details, payment stages and branded PDFs. Connect approvals, invoices and payment tracking.";
export const metadata = createMetadata({ title, description, path: "/interior-quotation" });
export const structuredData = [
  {
    ...softwareAppSchema({
      url: `${SITE_URL}/interior-quotation`,
      description:
        "Interior quotation tool for interior designers with room-wise BOQs, material and labour costing, configurable GST, discounts, UPI and bank details, payment stages, branded PDFs and connected invoicing.",
    }),
    featureList: [
      "Room-wise BOQ and quotations",
      "Material and labour costing",
      "Starter rate library",
      "BOQ to quotation",
      "GST calculations",
      "Quotation discounts",
      "UPI ID and payment QR image",
      "Bank details and reusable payment templates",
      "Custom payment stages",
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
