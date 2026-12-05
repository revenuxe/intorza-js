import ContactGuide from "@/components/content/ContactGuide";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  SITE_ADDRESS_TEXT,
  SITE_EMAIL,
  SITE_MAP_URL,
  SITE_PHONE,
  SITE_PHONE_E164,
} from "@/lib/site";

export default function Contact({ initialSubject = "" }: { initialSubject?: string }) {
  const info = [
    {
      icon: Mail,
      title: "Email Us",
      detail: SITE_EMAIL,
      href: `mailto:${SITE_EMAIL}`,
    },
    { icon: Phone, title: "Call Us", detail: SITE_PHONE, href: `tel:${SITE_PHONE_E164}` },
    { icon: MapPin, title: "Our Bengaluru Address", detail: SITE_ADDRESS_TEXT, href: SITE_MAP_URL },
    { icon: Clock, title: "Business Hours", detail: "Mon - Sat: 9AM - 6PM IST" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <div className="container-custom max-w-6xl pt-0 md:pt-10">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Contact Intorza</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Ask about the quotation software, get product support, or discuss drawing, visualization
            and estimation services for your interior project. Our team is based in HBR Layout,
            Nagavara, Bengaluru.
          </p>
        </div>

        <section className="container-custom max-w-6xl py-12">
          <div>
            <h2 className="mb-5 font-display text-2xl font-bold">Other ways to reach us</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {info.map((item) => (
                <div
                  key={item.title}
                  id={item.icon === MapPin ? "bengaluru-office" : undefined}
                  className="flex gap-4 rounded-2xl border border-border bg-card p-5"
                >
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold">{item.title}</h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block break-words text-sm text-primary hover:underline"
                      >
                        {item.detail}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section-padding">
          <ContactGuide />
          <div className="container-custom max-w-2xl text-center mt-16">
            <Button size="lg" asChild>
              <a href={`tel:${SITE_PHONE_E164}`}>Call {SITE_PHONE}</a>
            </Button>
          </div>
        </section>
        <section id="enquiry" className="page-enquiry" aria-label="Contact Intorza">
          <div className="container-custom max-w-3xl">
            <div className="page-enquiry-form">
              <ContactForm initialSubject={initialSubject} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
