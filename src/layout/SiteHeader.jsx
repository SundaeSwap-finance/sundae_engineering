import React from "react";
import Mark from "../components/Mark.jsx";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../config.js";

const navLinks = [
  { href: "#build", label: "How we can help" },
  { href: "#process", label: "How we work" },
  { href: "#contact", label: "Contact" },
];

function AvailabilityStrip() {
  return (
    <div className="bg-ink px-5 py-2.5 sm:px-8">
      <div className="mx-auto flex w-full max-w-content items-center justify-between gap-4">
        <p className="mono-label flex items-center gap-2.5 text-[var(--ink-contrast-muted)]">
          <span className="status-dot" aria-hidden="true" />
          Taking on a small number of clients
        </p>
        <a
          href={CONTACT_MAILTO}
          className="mono-label hidden text-[var(--ink-contrast-muted)] transition-colors hover:text-accent focus-visible:outline-accent sm:block"
        >
          {CONTACT_EMAIL}
        </a>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  return (
    <>
      <AvailabilityStrip />
      <header className="sticky top-0 z-50 border-b border-stroke-subtle bg-[var(--surface-base-trans)] px-5 py-4 backdrop-blur sm:px-8">
        <div className="mx-auto flex w-full max-w-content items-center justify-between gap-3 sm:gap-5">
          <a href="/" className="flex items-center gap-2.5" aria-label="Sundae Engineering, home">
            <Mark className="h-8 w-8" />
            <span className="whitespace-nowrap font-display text-base font-semibold tracking-tight text-fg sm:text-xl">
              Sundae Engineering
            </span>
          </a>
          <nav
            className="nav-pill hidden items-center gap-1 border border-stroke-subtle px-1.5 py-1 lg:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-pill px-3.5 py-1.5 text-sm text-fg-secondary transition-colors hover:bg-deep hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="btn btn-primary whitespace-nowrap">
            <span className="sm:hidden">Contact</span>
            <span className="hidden sm:inline">Get in touch</span>
          </a>
        </div>
      </header>
    </>
  );
}
