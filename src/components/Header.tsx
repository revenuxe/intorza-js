"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, FileText, LayoutDashboard, Layers3, Menu, Receipt, Ruler, Users, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const products = [
  { label: "Quotations", href: "/interior-quotation", icon: FileText },
  { label: "Dashboard", href: "/interior-design-dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/interior-project-management", icon: Layers3 },
  { label: "Invoices & payments", href: "/interior-invoice-software", icon: Receipt },
  { label: "Clients", href: "/interior-design-crm", icon: Users },
  { label: "Site measurements", href: "/interior-site-measurement", icon: Ruler },
  { label: "Team", href: "/interior-team-management", icon: Users },
  { label: "AI quotation builder", href: "/ai-quotation-builder", icon: FileText },
];
const services = [
  { label: "All interior project services", href: "/services" },
  { label: "Website development", href: "/services/website-development" },
  { label: "3D interior rendering", href: "/services/3d-interior-rendering" },
  { label: "Working drawings", href: "/services/2d-interior-working-drawings" },
  { label: "BOQ & cost estimation", href: "/services/interior-boq-cost-estimation" },
  { label: "Walkthrough & 360", href: "/services/3d-walkthrough-360-visualization" },
];
const links = [
  { label: "Pricing", href: "/#pricing" },
  { label: "Guides", href: "/articles" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const active = (href: string) => pathname === href ? "page" as const : undefined;

  useEffect(() => {
    if (!open) return;
    const activeDialog = dialog.current;
    activeDialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      activeDialog?.close();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  useEffect(() => {
    const closeDropdowns = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event.type === "pointerdown" && header.current?.contains(event.target as Node)) return;
      header.current?.querySelectorAll("details[open]").forEach(item => item.removeAttribute("open"));
    };
    document.addEventListener("pointerdown", closeDropdowns);
    document.addEventListener("keydown", closeDropdowns);
    return () => { document.removeEventListener("pointerdown", closeDropdowns); document.removeEventListener("keydown", closeDropdowns); };
  }, []);

  const close = () => {
    setOpen(false);
    header.current?.querySelectorAll("details[open]").forEach(item => item.removeAttribute("open"));
  };

  return <>
    <header ref={header} className="site-header">
      <div className="header-inner container-custom">
        <Link href="/" className="header-brand" aria-label="Intorza home" onClick={close}>
          <Image src="/intorza-logo.webp" alt="Intorza" width={1080} height={219} sizes="(max-width: 767px) 152px, 172px" loading="eager"/>
        </Link>
        <nav className="header-desktop-nav" aria-label="Main navigation">
          <details className="header-dropdown" name="header-navigation"><summary>Product<ChevronDown size={14}/></summary><div className="header-dropdown-panel product-dropdown">{products.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href)} onClick={close}><item.icon size={18}/><span>{item.label}</span></Link>)}</div></details>
          <details className="header-dropdown" name="header-navigation"><summary>Services<ChevronDown size={14}/></summary><div className="header-dropdown-panel">{services.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href)} onClick={close}>{item.label}</Link>)}</div></details>
          {links.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href)} onClick={close}>{item.label}</Link>)}
        </nav>
        <div className="header-account"><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="header-login">Log in</a><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="header-start">Get started</a></div>
        <button className="header-menu-button" onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open} aria-controls="mobile-navigation"><Menu size={22}/></button>
      </div>
    </header>
    <dialog ref={dialog} className="mobile-navigation-dialog" id="mobile-navigation" aria-labelledby="navigation-title" onCancel={() => setOpen(false)} onClose={() => setOpen(false)} onClick={event => { if (event.target === dialog.current) close(); }}>
      <div className="mobile-navigation-content"><div className="mobile-navigation-heading"><h2 id="navigation-title">Explore Intorza</h2><button aria-label="Close navigation" onClick={close} autoFocus><X size={22}/></button></div>
        <nav aria-label="Mobile navigation">
          <div className="mobile-primary-links">{links.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href)} onClick={close}>{item.label}</Link>)}</div>
          <details open><summary>Product<ChevronDown size={16}/></summary><div className="mobile-product-links">{products.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href)} onClick={close}><item.icon size={17}/>{item.label}</Link>)}</div></details>
          <details><summary>Services<ChevronDown size={16}/></summary><div className="mobile-service-links">{services.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href)} onClick={close}>{item.label}</Link>)}</div></details>
          <Link href="/demo-videos" className="mobile-demo-link" onClick={close}>Watch product demos</Link>
          <div className="mobile-account-links"><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="btn-hard-ghost">Log in</a><a href="https://app.intorza.com" target="_blank" rel="noopener noreferrer" className="btn-hard">Get started</a></div>
        </nav>
      </div>
    </dialog>
  </>;
}
