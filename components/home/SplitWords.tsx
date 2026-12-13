"use client";

import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

const WORD = {
  hidden: { opacity: 0, y: "0.45em", filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
} as const;

/** Splits text (and simple <span>text</span> children) into word spans, keeping each span's styling. */
function split(node: ReactNode, key: string): ReactNode[] {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part, i) =>
      /^\s+$/.test(part) || part === "" ? (
        part
      ) : (
        <motion.span key={`${key}-${i}`} variants={WORD} className="inline-block will-change-[transform,filter]">
          {part}
        </motion.span>
      ),
    );
  }
  if (Array.isArray(node)) return node.flatMap((child, i) => split(child, `${key}-${i}`));
  if (isValidElement<{ children?: ReactNode }>(node)) {
    const kids = node.props.children;
    // A styled run of text: give every word its own copy of the wrapper.
    if (typeof kids === "string" && node.type !== "br") {
      return split(kids, key).map((part, i) =>
        typeof part === "string" ? part : cloneElement(node as ReactElement<{ children?: ReactNode }>, { key: `${key}-w${i}` }, part),
      );
    }
    if (kids !== undefined) return split(Children.toArray(kids), key);
  }
  return [node];
}

/**
 * A heading whose words rise out of a blur one after another as it
 * scrolls into view (once). Screen readers get the same text; reduced
 * motion gets plain text.
 */
export default function SplitWords({
  as = "h2",
  id,
  className,
  children,
  stagger = 0.06,
}: {
  as?: "h2" | "p";
  id?: string;
  className?: string;
  children: ReactNode;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return (
      <Plain id={id} className={className}>
        {children}
      </Plain>
    );
  }
  const Tag = as === "p" ? motion.p : motion.h2;
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {split(children, "w")}
    </Tag>
  );
}
