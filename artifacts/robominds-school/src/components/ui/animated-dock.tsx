import * as React from "react";
import { useRef } from "react";
import type { MotionValue } from "framer-motion";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import { cn } from "@/lib/utils";

export interface DockItemData {
  link: string;
  Icon: React.ReactNode;
  target?: string;
  rel?: string;
  /** Background / ring for this dock pill (Tailwind classes) */
  itemClassName?: string;
  "aria-label"?: string;
}

export interface AnimatedDockProps {
  className?: string;
  items: DockItemData[];
}

export function AnimatedDock({ className, items }: AnimatedDockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto flex h-16 items-end gap-3 rounded-2xl border border-white/10 bg-gray-800/70 px-3 pb-3 shadow-md backdrop-blur-sm sm:gap-4 sm:px-4",
        className,
      )}
    >
      {items.map((item, index) => (
        <DockItem
          key={index}
          mouseX={mouseX}
          className={item.itemClassName}
        >
          <a
            href={item.link}
            target={item.target}
            rel={
              item.rel ??
              (item.target === "_blank" ? "noopener noreferrer" : undefined)
            }
            className="flex h-full w-full grow items-center justify-center"
            aria-label={item["aria-label"]}
          >
            {item.Icon}
          </a>
        </DockItem>
      ))}
    </motion.div>
  );
}

interface DockItemProps {
  mouseX: MotionValue<number>;
  children: React.ReactNode;
  className?: string;
}

function DockItem({ mouseX, children, className }: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? {
      left: 0,
      width: 0,
    };
    return val - bounds.left - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const iconScale = useTransform(width, [40, 80], [1, 1.5]);
  const iconSpring = useSpring(iconScale, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className={cn(
        "flex aspect-square w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary text-secondary-foreground",
        className,
      )}
    >
      <motion.div
        style={{ scale: iconSpring }}
        className="flex h-full w-full grow items-center justify-center"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
