import React from "react";
import ContactForm from "../components/ContactForm.jsx";
import SectionIntro from "../components/SectionIntro.jsx";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "../config.js";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-stroke-subtle px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-content gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <SectionIntro
            index="03"
            label="Contact"
            titleClassName="max-w-[16ch]"
            title={
              <>
                Tell us about the work that takes longer{" "}
                <span className="marker">than it should</span>.
              </>
            }
          >
            The first conversation is free. You can also email{" "}
            <a className="link-accent" href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>.
          </SectionIntro>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
