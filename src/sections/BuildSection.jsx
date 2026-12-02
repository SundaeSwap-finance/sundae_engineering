import React from "react";
import SectionIntro from "../components/SectionIntro.jsx";

const offerings = [
  {
    name: "AI set up around your work",
    detail:
      "We help set up AI to do routine or laborious jobs for you in a fraction of the time, so you can do what you do best.",
  },
  {
    name: "Tailored software when needed",
    detail:
      "When no tool fits, we build targeted software that works for you and your team.",
  },
];

const firstJobs = [
  "Indexing company data for easy retrieval",
  "Automating tedious company procedures",
  "Ensuring safety and compliance checkpoints",
  "Building agents that work around the clock",
];

export default function BuildSection() {
  return (
    <section
      id="build"
      className="border-t border-stroke-subtle px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-content">
        <SectionIntro
          index="01"
          label="How we can help"
          titleClassName="max-w-[20ch]"
          title={
            <>
              Some work needs AI. Some needs{" "}
              <span className="marker">software built for you</span>.
            </>
          }
        />

        <div className="mt-12 grid border-y border-stroke-subtle md:grid-cols-2">
          {offerings.map((offering) => (
            <div
              key={offering.name}
              className="border-stroke-subtle py-8 first:border-b md:py-10 md:first:border-b-0 md:first:border-r md:first:pr-12 md:last:pl-12"
            >
              <h3 className="font-display text-2xl font-semibold tracking-tight text-fg">
                {offering.name}
              </h3>
              <p className="mt-4 max-w-[42ch] text-pretty leading-8 text-fg-secondary">
                {offering.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-[22rem_1fr] md:gap-12">
          <h3 className="font-display text-2xl font-semibold tracking-tight text-fg">
            Let's start by:
          </h3>
          <ul role="list" className="grid gap-y-2 leading-7 text-fg-secondary">
            {firstJobs.map((job) => (
              <li key={job}>{job}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
