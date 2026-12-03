import { Check, Layers3 } from "lucide-react";
import { PRO_MONTHLY_PRICE, PRO_ORIGINAL_PRICE } from "@/lib/site";

const ProCTA = ({ quotation = false, description }: { quotation?: boolean; description?: string }) => {
  const price = `\u20B9${PRO_MONTHLY_PRICE.toLocaleString("en-IN")}`;
  const originalPrice = `\u20B9${PRO_ORIGINAL_PRICE.toLocaleString("en-IN")}`;
  return <section id="pricing" className="pro-pricing" aria-labelledby="pro-plan-title"><div className="container-custom">
    <div className="pro-plan-card">
      <div className="pro-plan-summary">
        <div className="pro-plan-name"><span aria-hidden="true"><Layers3 size={22} strokeWidth={1.5}/></span><strong>Intorza Pro</strong></div>
        <h2 id="pro-plan-title">{quotation ? <>Client-ready quotes.<br/>One simple plan.</> : <>Professional tools.<br/>One simple plan.</>}</h2>
        <p>{description ?? (quotation ? "Create unlimited quotations and branded PDFs. Keep clients, projects and invoicing connected as your studio grows." : "Unlimited quotations, professional PDFs, connected invoicing and team collaboration in one workspace.")}</p>
        <ul className="pro-plan-inclusions" aria-label="Pro plan includes">{["Quotations", "PDF exports", "Invoicing", "Team tools"].map(feature => <li key={feature}><Check size={16} aria-hidden="true"/>{feature}</li>)}</ul>
      </div>
      <div className="pro-plan-purchase">
        <div className="pro-price-heading"><span>Monthly plan</span><del aria-label={`Original monthly price ${originalPrice}`}>{originalPrice}</del></div>
        <div className="pro-price"><strong>{price}</strong><span>/ month</span></div>
        <p className="pro-price-currency">Billed in INR</p>
        <a href="https://app.intorza.com/" target="_blank" rel="noopener noreferrer" className="pro-plan-button">Get Intorza Pro</a>
        <p className="pricing-assurance pro-plan-assurance"><span>Cancel anytime</span><span>Instant access</span></p>
        <p className="pro-plan-note">AI generation uses credits. Review plan limits in the app.</p>
      </div>
    </div>
  </div></section>;
};
export default ProCTA;
