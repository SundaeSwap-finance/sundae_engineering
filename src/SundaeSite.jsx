import React from "react";
import SiteFooter from "./layout/SiteFooter.jsx";
import SiteHeader from "./layout/SiteHeader.jsx";
import BuildSection from "./sections/BuildSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import ProcessSection from "./sections/ProcessSection.jsx";

export default function SundaeSite() {
  return (
    <div className="min-h-screen bg-base text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-btn focus:bg-raised focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <BuildSection />
        <ProcessSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
