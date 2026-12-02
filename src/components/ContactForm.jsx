import React, { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../config.js";

function encodeForm(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

function RequiredNote() {
  return (
    <span className="font-normal normal-case tracking-normal">(required)</span>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const successRef = useRef(null);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data["bot-field"]) return;

    setStatus("submitting");
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeForm({ "form-name": "contact", ...data }),
      });
      const text = await response.text();
      if (!response.ok || text.includes('<div id="root">')) {
        throw new Error("Form backend not active");
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="panel rounded-card p-8"
        role="status"
        aria-live="polite"
      >
        <span className="status-dot" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg">
          Message sent.
        </h3>
        <p className="mt-3 max-w-[46ch] leading-7 text-fg-secondary">
          One of us will read it and write back from{" "}
          <a className="link-accent" href={CONTACT_MAILTO}>
            {CONTACT_EMAIL}
          </a>
          . You can write to that address directly any time.
        </p>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      className="panel grid gap-5 rounded-card p-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden" aria-hidden="true">
        <label>
          Leave this field empty:{" "}
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <label className="grid gap-2" htmlFor="name">
        <span className="mono-label text-fg-muted">
          Name <RequiredNote />
        </span>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          aria-required="true"
          className="field-input"
        />
      </label>

      <label className="grid gap-2" htmlFor="email">
        <span className="mono-label text-fg-muted">
          Email <RequiredNote />
        </span>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          required
          aria-required="true"
          className="field-input"
        />
      </label>

      <label className="grid gap-2" htmlFor="company">
        <span className="mono-label text-fg-muted">Firm or business</span>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          className="field-input"
        />
      </label>

      <div className="grid gap-2">
        <label className="mono-label text-fg-muted" htmlFor="message">
          What you&rsquo;d like off your plate <RequiredNote />
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-required="true"
          aria-describedby="message-hint"
          className="field-input resize-y"
        />
        <span id="message-hint" className="text-sm leading-6 text-fg-muted">
          A few sentences are enough.
        </span>
      </div>

      {status === "error" ? (
        <p role="alert" className="text-sm leading-6 text-fg-secondary">
          The form didn&rsquo;t send. Email the same message to{" "}
          <a className="link-accent" href={CONTACT_MAILTO}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      ) : null}

      <button
        type="submit"
        aria-disabled={submitting}
        aria-busy={submitting}
        className={`btn btn-primary mt-2 ${submitting ? "opacity-60" : ""}`}
      >
        {submitting ? "Sending…" : "Send message"}
      </button>

      <p className="sr-only" role="status" aria-live="polite">
        {submitting ? "Sending your message…" : ""}
      </p>
    </form>
  );
}
