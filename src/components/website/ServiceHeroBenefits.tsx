import { Check } from "lucide-react";
import { serviceLandings, type ServiceKind } from "@/data/service-landings";

export default function ServiceHeroBenefits({ kind }: { kind: ServiceKind }) {
  return (
    <ul className="service-hero-benefits">
      {serviceLandings[kind].benefits.map((benefit) => (
        <li key={benefit}>
          <Check size={15} aria-hidden="true" />
          <span>{benefit}</span>
        </li>
      ))}
    </ul>
  );
}
