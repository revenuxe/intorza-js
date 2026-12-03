"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import QuotationComparison from "./QuotationComparison";

export default function QuotationAlternatives() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const expandFromLink = () => { if (window.location.hash === "#compare-quotation-tools" && disclosure.current) disclosure.current.open = true; };
    expandFromLink();
    window.addEventListener("hashchange", expandFromLink);
    return () => window.removeEventListener("hashchange", expandFromLink);
  }, []);
  return <section className="quote-research-section"><div className="container-custom"><details ref={disclosure} id="compare-quotation-tools" className="quote-alternatives"><summary><span><strong>Choosing a quotation tool?</strong><span>Compare workflows and review the source pages.</span></span><ChevronDown size={20}/></summary><QuotationComparison embedded/></details></div></section>;
}
