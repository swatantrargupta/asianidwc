"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_WHATSAPP_NUMBER } from "@/src/lib/contact";

const services = [
  "Interior design",
  "Waterproofing",
  "Construction",
  "Renovation",
  "Something else",
];

export default function ContactForm() {
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !service || !message) {
      setError("Please complete each field before continuing.");
      return;
    }

    const text = [
      "Hi ASIAN IDWC, I'd like to enquire about a home project.",
      "",
      `Name: ${name}`,
      `Service: ${service}`,
      "",
      "A little about my project:",
      message,
    ].join("\n");

    window.location.assign(
      `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <span className="eyebrow">TELL US A LITTLE ABOUT IT</span>
      <h2>What can we help with?</h2>
      <label htmlFor="contact-name">Your name</label>
      <input
        autoComplete="name"
        id="contact-name"
        maxLength={100}
        name="name"
        placeholder="How should we address you?"
        required
      />
      <label htmlFor="contact-service">I&apos;m interested in</label>
      <select defaultValue="" id="contact-service" name="service" required>
        <option disabled value="">Choose a service</option>
        {services.map((service) => <option key={service} value={service}>{service}</option>)}
      </select>
      <label htmlFor="contact-message">A little about your project</label>
      <textarea
        id="contact-message"
        maxLength={1500}
        minLength={10}
        name="message"
        placeholder="What are you hoping to change or create?"
        required
        rows={5}
      />
      <p className="contact-form-note">We&apos;ll open WhatsApp with your message ready to review and send.</p>
      {error && <p className="form-message form-error" role="alert">{error}</p>}
      <button className="button button-dark" type="submit">Continue to WhatsApp <span aria-hidden="true">↗</span></button>
    </form>
  );
}
