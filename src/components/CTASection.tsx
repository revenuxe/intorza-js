import { ArrowRight, FileText, Receipt, Users } from "lucide-react";
import Link from "next/link";

const CTASection = ({ quotation = false }: { quotation?: boolean }) => {
  const actions = [
    { icon: FileText, label: "Create Quotation" },
    { icon: Receipt, label: "Generate Invoice" },
    { icon: Users, label: "Manage Clients" },
  ];
  return (
    <section className="section-padding relative overflow-hidden border-t border-border bg-primary">
      <div className="container-custom relative z-10">
        <div className="max-w-4xl text-left">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            {quotation ? (
              <>
                Build Your Next
                <br />
                Interior Quotation in Intorza
              </>
            ) : (
              <>
                Make space for your
                <br />
                next great project.
              </>
            )}
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground max-w-2xl mb-10">
            {quotation
              ? "Bring your work items, pricing and client details together, then move from the proposal to the project with a clearer record of the agreed scope."
              : "Join hundreds of interior designers and contractors who have streamlined their business operations with Intorza."}
          </p>
          <div className="mb-10 grid gap-4 sm:grid-cols-3">
            {actions.map((a) => (
              <a
                key={a.label}
                href="https://app.intorza.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-primary-foreground/30 px-5 py-4 font-display text-sm font-medium text-primary-foreground transition-transform duration-150 hover:-translate-y-1 hover:shadow-none"

              >
                <a.icon className="w-5 h-5" />
                {a.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="https://app.intorza.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hard-light btn-hard-hover"
            >
              Get Started Now <ArrowRight className="w-4 h-4" />
            </a>
            <Link href="/contact" className="btn-hard-light-ghost">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
