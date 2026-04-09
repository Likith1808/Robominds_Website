"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { viewportOnce } from "@/lib/animations";

type SectionRevealProps = HTMLMotionProps<"section">;

/** Full section fades/slides up when scrolled into view (SAGAN-style). */
export function SectionReveal({ children, className, ...props }: SectionRevealProps) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.section>
  );
}
