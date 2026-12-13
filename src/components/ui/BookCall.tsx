import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";

const PHONE_DISPLAY = "052-658-9291";
const PHONE_LINK = "tel:+972526589291";
const WHATSAPP_NUMBER = "972526589291";

interface BookCallProps {
  /** Value of the contact form's "במה אפשר לעזור?" field to preselect. */
  service: string;
  /**
   * Opening line of the WhatsApp message. Names the page, so Dana knows
   * which service the inquiry came from.
   */
  whatsappText: string;
  /** "dark" for dark sections (hero, closing call to action), "light" otherwise. */
  tone?: "dark" | "light";
  className?: string;
}

/** The three ways to book an intro call: contact form, WhatsApp and phone. */
export default function BookCall({ service, whatsappText, tone = "dark", className = "" }: BookCallProps) {
  const secondary =
    tone === "dark"
      ? "border-2 border-white text-white hover:bg-white hover:text-[var(--foreground)]"
      : "border-2 border-[var(--foreground)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white";
  const phoneText = tone === "dark" ? "text-white/80 hover:text-white" : "text-[var(--text-secondary)] hover:text-[var(--foreground)]";

  return (
    <div className={`flex flex-col sm:flex-row flex-wrap gap-4 items-center ${className}`}>
      <Link href={`/contact?service=${service}`} className="btn btn-accent text-lg px-8 py-4">
        לתיאום שיחת היכרות
      </Link>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn text-lg px-8 py-4 transition-all duration-300 ${secondary}`}
      >
        <span className="flex items-center gap-2">
          <MessageCircle size={18} aria-hidden="true" />
          הודעה בוואטסאפ
        </span>
      </a>
      <a href={PHONE_LINK} className={`flex items-center gap-2 text-lg transition-colors ${phoneText}`}>
        <Phone size={18} aria-hidden="true" />
        <span dir="ltr">{PHONE_DISPLAY}</span>
      </a>
    </div>
  );
}
