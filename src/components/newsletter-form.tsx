"use client";

import { useState, type FormEvent } from "react";
import { footer } from "@/lib/content";

/**
 * There is no subscription backend yet, so the address is handed to the
 * visitor's mail client rather than pretending to store it.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = email.trim();
    if (!address) return;

    const subject = encodeURIComponent("Newsletter signup");
    const body = encodeURIComponent(
      `Please add ${address} to the Narynth Labs newsletter.`,
    );
    window.location.href = `mailto:${footer.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="newsletter-form" onSubmit={onSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        {footer.newsletter.placeholder}
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder={footer.newsletter.placeholder}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <button type="submit">{footer.newsletter.cta}</button>
    </form>
  );
}
