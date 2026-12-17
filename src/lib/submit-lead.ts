import { getSourceData, type SourceData } from "@/lib/source-tracking";
import { sendLeadToHub } from "@/lib/hub-lead";
import { trackFormLead } from "@/lib/gtag";

export interface LeadInput {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message?: string;
  smsConsent?: string;
  /** Name of the form, for Google Analytics (generate_lead form_name). */
  form: string;
}

/**
 * The site's lead submit (moved here from ContactForm, unchanged): email via EmailJS with the visit's source,
 * then the lead to the Hub, then the Google Analytics lead event. Throws if the email send fails.
 */
export async function submitLead(lead: LeadInput, sourceData?: SourceData | null): Promise<void> {
  const sd = sourceData || getSourceData();
  const firstVisitFormatted = sd.first_visit_at
    ? new Date(sd.first_visit_at).toLocaleDateString("en-CA", { timeZone: "America/Toronto" })
    : "-";
  const emailjs = (await import("@emailjs/browser")).default;
  await emailjs.send(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
    {
      from_name: lead.name,
      phone: lead.phone,
      email: lead.email || "",
      service: lead.service || "Not specified",
      message: `${lead.message || ""}\n\n--- SMS Consent ---\n${lead.smsConsent || "No SMS consent"}`,
      source: sd.source || "unknown",
      utm_source: sd.utm_source || "-",
      utm_medium: sd.utm_medium || "-",
      utm_campaign: sd.utm_campaign || "-",
      gclid: sd.gclid || "-",
      fbclid: sd.fbclid || "-",
      referrer: sd.referrer || "direct",
      landing_page: sd.landing_page || "-",
      first_visit: firstVisitFormatted,
    },
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
  );
  sendLeadToHub({ name: lead.name, phone: lead.phone, email: lead.email || "", service: lead.service || "", message: lead.message || "" });
  trackFormLead(lead.form);
}
