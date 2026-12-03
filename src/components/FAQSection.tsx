import { homepageFaqs } from "@/lib/seo";
import { ChevronDown } from "lucide-react";
export default function FAQSection({
  faqs = homepageFaqs,
  title = "Frequently asked questions",
}: {
  faqs?: Array<{ q: string; a: string }>;
  title?: string;
}) {
  return (
    <section data-faq-section className="section-padding bg-muted/30">
      <div className="container-custom max-w-4xl">
        <h2 className="font-display text-3xl font-bold mb-8">{title}</h2>
        <div className="service-faq-list">
          {faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}<ChevronDown size={18} aria-hidden="true"/></summary>
              <p className="mt-3 text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
