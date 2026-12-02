import React from "react";

export default function HeroSection() {
  return (
    <section className="px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
      <div className="mx-auto w-full max-w-content">
        <p className="mono-label text-fg-muted">
          For small firms, practices and independent professionals
        </p>
        <h1 className="mt-9 max-w-[22ch] text-balance font-display text-[clamp(2.375rem,6vw,5rem)] font-semibold leading-[1.04] tracking-tight text-fg">
          We build the systems where AI and people{" "}
          <span className="marker">work together</span>.
        </h1>
        <p className="mt-9 max-w-[46ch] text-pretty text-xl leading-9 text-fg-secondary">
          Whether you're adopting AI, or just need reliable software built
          specifically for your team, we help you find the right balance.
        </p>
        <a href="#contact" className="btn btn-primary mt-9">
          Tell us about your work
        </a>
      </div>
    </section>
  );
}
