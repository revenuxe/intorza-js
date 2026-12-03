"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

/** Start compact on phones and expand the navigation on larger screens. */
export default function FooterMenu({ title, children }: { title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const sync = () => { if (ref.current) ref.current.open = desktop.matches; };
    sync();
    desktop.addEventListener("change", sync);
    return () => desktop.removeEventListener("change", sync);
  }, []);
  return <details ref={ref} className="footer-menu"><summary>{title}<ChevronDown size={17} aria-hidden="true" /></summary>{children}</details>;
}
