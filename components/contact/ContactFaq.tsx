"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Minus } from "lucide-react";

const CONTACT_FAQS: { question: string; answer: string }[] = [
  {
    question: "How fast will I get a reply?",
    answer:
      "We read every message ourselves - usually within a couple of days. There's no ticket system or auto-reply, just a real inbox.",
  },
  {
    question: "Can I request a new tool?",
    answer:
      "Yes. Tell us the file formats you need converted in the message box, and we'll look at adding it to the tool list.",
  },
  {
    question: "I found a bug - what should I include?",
    answer:
      "The tool's page URL, your browser, and what you did before it went wrong. A screenshot helps too, if you can attach one in your reply.",
  },
  {
    question: "Do you store the files I convert?",
    answer:
      "No. Every tool runs fully in your browser - files are never uploaded anywhere, including when you write to us about one.",
  },
  {
    question: "Is my message kept private?",
    answer:
      "Yes. Your name, email and message are only used to read and reply to you - never shared, sold or used for anything else.",
  },
  {
    question: "Do you offer phone or chat support?",
    answer: "Not yet - email is the only way to reach us for now, and we keep it that way on purpose: one real inbox, no bots.",
  },
];

export default function ContactFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mt-16 sm:mt-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="inline-flex items-center rounded-full border border-border-decorative bg-surface-raised px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            FAQ
          </span>
          <h2 className="mt-4 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
            Contact Questions
          </h2>
          <p className="mt-3 max-w-sm text-text-muted">
            Quick answers about getting in touch, reporting a bug or asking for a new tool.
          </p>
        </div>

        <div className="flex flex-col">
          {CONTACT_FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-b border-border-decorative py-5 first:pt-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <span className="font-heading font-semibold text-ink">{item.question}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen ? "border-primary bg-primary text-white" : "border-border-control text-primary"
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                  </span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 text-text-muted">{item.answer}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
