import React from "react";
import Mark from "../components/Mark.jsx";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../config.js";

export default function SiteFooter() {
  return (
    <footer className="border-t border-stroke-subtle px-5 py-12 sm:px-8">
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Mark className="h-7 w-7" />
          <span className="font-display text-base font-semibold tracking-tight text-fg">Sundae Engineering</span>
        </div>
        <p className="max-w-[40ch] text-sm leading-6 text-fg-muted">
          AI setup and custom software for small firms and practices.
        </p>
        <a href={CONTACT_MAILTO} className="mono-label text-fg-muted transition-colors hover:text-accent-ink">
          {CONTACT_EMAIL}
        </a>
      </div>
    </footer>
  );
}
