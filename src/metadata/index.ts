import { createMetadata } from "@/lib/next-seo";
import { faqPageSchema, softwareAppSchema, websiteSchema } from "@/lib/seo";
const TITLE = "Interior Design CRM & Quotation Software | Intorza";
const DESCRIPTION =
  "Grow your interior business with Intorza. Manage clients, create room-wise quotations and branded PDFs, and connect projects, invoices and payments in one CRM.";
export const metadata = createMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/",
});
export const structuredData = [websiteSchema(), softwareAppSchema(), faqPageSchema()];
