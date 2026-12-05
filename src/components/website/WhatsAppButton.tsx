import { SITE_PHONE_E164 } from "@/lib/site";

export default function WhatsAppButton({ subject }: { subject: string }) {
  const message = `Hi Intorza, I would like to discuss ${subject}.`;
  const href = `https://wa.me/${SITE_PHONE_E164.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
  return (
    <a
      className="service-whatsapp-button"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp about ${subject} (opens in a new tab)`}
    >
      <span className="service-whatsapp-icon" aria-hidden="true" />
      WhatsApp chat
    </a>
  );
}
