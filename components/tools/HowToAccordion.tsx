"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function HowToAccordion({ title, steps }: { title: string; steps: string[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border-decorative bg-surface">
      <h2 className="border-b border-border-decorative px-5 py-4 font-heading text-base font-bold text-ink">
        {title}
      </h2>
      <div className="flex flex-col divide-y divide-border-decorative">
        {steps.map((step, index) => {
          const isOpen = openIndex === index;
          // Steps written as "Short label. Longer detail." show the label in
          // the header and the rest in the collapsible body; a plain
          // one-sentence step just gets a generic "Step N" header instead of
          // repeating the same sentence twice.
          const sentenceSplit = step.match(/^([^.]{1,40}\.)\s+(.+)$/);
          const label = sentenceSplit ? sentenceSplit[1] : `Step ${index + 1}`;
          const detail = sentenceSplit ? sentenceSplit[2] : step;
          return (
            <div key={step}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center gap-3 px-5 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="flex-1 font-semibold text-ink">{label}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0 text-primary"
                  >
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </motion.span>
                </button>
              </h3>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <p className="break-words px-5 pb-4 pl-14 text-text-muted">{detail}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
