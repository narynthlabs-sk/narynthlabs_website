"use client";

import { useState, type FormEvent } from "react";
import { contactPage, footer } from "@/lib/content";
import { editorial } from "@/lib/editorial";
import { editorialClasses as styles } from "@/components/editorial/classes";

/**
 * No form backend exists yet, so the enquiry is handed to the visitor's mail
 * client fully composed — the same honest handoff as the contact page. No fake
 * success state is shown.
 */
export function EditorialEnquiry() {
  const [handedOff, setHandedOff] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    const name = value("name");

    const lines = [
      `Name: ${name}`,
      `Email: ${value("email")}`,
      value("company") ? `Company: ${value("company")}` : "",
      value("service") ? `Service: ${value("service")}` : "",
      value("budget") ? `Budget: ${value("budget")}` : "",
      "",
      value("message"),
    ].filter((line) => line !== "");

    const subject = encodeURIComponent(
      `Project enquiry — ${name || "Narynth Labs"}`,
    );
    const body = encodeURIComponent(lines.join("\n"));

    window.location.href = `mailto:${footer.email}?subject=${subject}&body=${body}`;
    setHandedOff(true);
  };

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="ed-name" className={styles.label}>
            Name
          </label>
          <input
            id="ed-name"
            name="name"
            autoComplete="name"
            required
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="ed-email" className={styles.label}>
            Work email
          </label>
          <input
            id="ed-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="ed-company" className={styles.label}>
          Company / organisation
        </label>
        <input
          id="ed-company"
          name="company"
          autoComplete="organization"
          className={styles.input}
        />
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="ed-service" className={styles.label}>
            Service required
          </label>
          <select
            id="ed-service"
            name="service"
            required
            defaultValue=""
            className={styles.select}
          >
            <option value="" disabled>
              Select a service
            </option>
            {editorial.services.items.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="ed-budget" className={styles.label}>
            Estimated project budget
          </label>
          <input
            id="ed-budget"
            name="budget"
            placeholder="A range, if you have one in mind"
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="ed-message" className={styles.label}>
          Tell us about your project
        </label>
        <textarea
          id="ed-message"
          name="message"
          required
          placeholder="What you're building, what is in the way, and when you need it."
          className={styles.textarea}
        />
      </div>

      <div className={styles.formFoot}>
        <button type="submit" className={styles.submit}>
          {editorial.contact.submit}
          <span aria-hidden="true">↗</span>
        </button>
        <p className={styles.formNote}>{contactPage.form.note}</p>
      </div>

      <p role="status" aria-live="polite" className={styles.status}>
        {handedOff ? contactPage.form.handedOff : ""}
      </p>
    </form>
  );
}
