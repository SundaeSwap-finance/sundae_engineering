import React from "react";
import SectionMark from "./SectionMark.jsx";

/**
 * The opening of a numbered section: index and label, headline, and an optional lead paragraph.
 * `title` may contain one `.marker` span. `titleClassName` sets the headline's measure.
 */
export default function SectionIntro({ index, label, title, titleClassName = "max-w-[20ch]", children }) {
  return (
    <>
      <SectionMark index={index} label={label} />
      <h2
        className={`mt-7 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-5xl ${titleClassName}`}
      >
        {title}
      </h2>
      {children ? <p className="mt-6 max-w-[60ch] text-pretty text-lg leading-8 text-fg-secondary">{children}</p> : null}
    </>
  );
}
