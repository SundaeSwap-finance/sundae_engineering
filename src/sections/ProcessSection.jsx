import React from "react";
import SectionIntro from "../components/SectionIntro.jsx";

const workSteps = [
  {
    term: "We listen",
    detail: "We look at where you spend the most time.",
  },
  {
    term: "We design",
    detail: "We get to work and design a solution.",
  },
  {
    term: "We refine",
    detail: "We gather feedback and ensure reliability.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="border-t border-stroke-subtle bg-deep px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto w-full max-w-content">
        <SectionIntro
          index="02"
          label="How we work"
          titleClassName="max-w-[18ch]"
          title={
            <>
              It starts with a <span className="marker">conversation</span>.
            </>
          }
        />

        <ol role="list" className="mt-12 border-b border-stroke-subtle">
          {workSteps.map((step, index) => (
            <li
              key={step.term}
              className="grid gap-3 border-t border-stroke-subtle py-6 md:grid-cols-[4rem_17rem_1fr] md:items-baseline md:gap-10"
            >
              <span
                aria-hidden="true"
                className="font-display text-3xl font-semibold leading-none text-fg-muted"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-tight text-fg">
                {step.term}
              </h3>
              <p className="max-w-[52ch] text-pretty leading-8 text-fg-secondary">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
