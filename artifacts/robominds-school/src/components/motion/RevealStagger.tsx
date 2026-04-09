"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { fadeUp, staggerContainer, viewportOnce } from "@/lib/animations";

type DivProps = HTMLMotionProps<"div">;

export function RevealStagger({ className, children, ...props }: DivProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ className, children, ...props }: DivProps) {
  return (
    <motion.div className={className} variants={fadeUp} {...props}>
      {children}
    </motion.div>
  );
}
