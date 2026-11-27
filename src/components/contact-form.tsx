"use client";

import { useState, type FormEvent } from "react";
import { contactPage, footer } from "@/lib/content";

/**
 * There is no form backend yet, so the enquiry is handed to the visitor's
 * mail client with everything composed, rather than faking a submission.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [handedOff, setHandedOff] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const lines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      company.trim() ? `Company: ${company.trim()}` : "",
      "",
      message.trim(),
    ].filter((line) => line !== "");

    const subject = encodeURIComponent(
      `Project enquiry — ${name.trim() || "Narynth Labs"}`,
    );
    const body = encodeURIComponent(lines.join("\n"));

    window.location.href = `mailto:${footer.email}?subject=${subject}&body=${body}`;
    setHandedOff(true);
  };

  return (
    <form className="contact-form-card" onSubmit={onSubmit}>
      <div className="contact-form-head">
        <span className="card-glyph">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-[18px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="6" width="16" height="12" rx="2.2" />
            <path d="m4.8 7.4 7.2 5.4 7.2-5.4" />
          </svg>
        </span>
        <h2>{contactPage.form.title}</h2>
      </div>

      <div className="contact-fields">
        <div className="field-row">
          <div className="field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="contact-company">Company (optional)</label>
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-message">What are you building?</label>
          <textarea
            id="contact-message"
            name="message"
            required
            placeholder="The problem, the timeline, and anything already in place."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
      </div>

      <div className="contact-form-foot">
        <button type="submit" className="contact-submit">
          {contactPage.form.submit}
        </button>
        <p className="contact-note">{contactPage.form.note}</p>
      </div>

      <p role="status" aria-live="polite" className="contact-status">
        {handedOff ? contactPage.form.handedOff : ""}
      </p>
    </form>
  );
}
