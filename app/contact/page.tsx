import type { Metadata } from "next";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  CONTACT_WHATSAPP_NUMBER,
} from "@/src/lib/contact";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Tell ASIAN IDWC about your interior, waterproofing, construction or renovation project.",
};

export default function ContactPage() {
  return (
    <>
      <section className="contact-intro">
        <div>
          <span className="eyebrow">GOOD THINGS START WITH A HELLO</span>
          <h1>Tell us what<br />you&apos;re <em>thinking.</em></h1>
          <p>
            Whether you have a clear plan or just a first idea, we&apos;re here
            to listen. Tell us a little about your home and we&apos;ll take it
            from there.
          </p>
        </div>
        <div className="contact-intro-note">
          <span className="contact-note-mark">✳</span>
          <span>No pressure, no obligation.<br />Just a good place to begin.</span>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-details">
          <span className="eyebrow">PICK WHAT WORKS FOR YOU</span>
          <h2>We&apos;re just<br />a message <em>away.</em></h2>
          <p>Prefer to get in touch directly? Choose whichever is easiest.</p>
          <a className="contact-method contact-whatsapp" href={`https://wa.me/${CONTACT_WHATSAPP_NUMBER}`} rel="noreferrer" target="_blank">
            <span><strong>WhatsApp</strong><small>Start a chat with our team</small></span>
            <span className="contact-method-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="contact-method" href={`tel:${CONTACT_PHONE_HREF}`}>
            <span><strong>Call us</strong><small>{CONTACT_PHONE}</small></span>
            <span className="contact-method-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="contact-method" href={`mailto:${CONTACT_EMAIL}`}>
            <span><strong>Email us</strong><small>{CONTACT_EMAIL}</small></span>
            <span className="contact-method-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-form-wrap">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
