"use client";

import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

import { fadeUp, staggerContainer } from "@/lib/animations";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  bgColor?: string;
}

export default function PageBanner({ title, subtitle, breadcrumb, bgColor }: PageBannerProps) {
  return (
    <div
      data-hero-banner="true"
      className="relative overflow-hidden px-4 py-16"
      style={{
        background:
          bgColor ||
          "linear-gradient(135deg, hsl(220,60%,20%) 0%, hsl(220,60%,30%) 60%, hsl(205,65%,40%) 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] gradient-mesh" />

      {/* Decorative circles */}
      <div
        className="absolute top-0 right-0 h-64 w-64 rounded-full opacity-10"
        style={{ background: "hsl(24,90%,56%)", transform: "translate(30%, -30%)" }}
      />
      <div
        className="absolute bottom-0 left-0 h-48 w-48 rounded-full opacity-10"
        style={{ background: "hsl(205,65%,55%)", transform: "translate(-30%, 30%)" }}
      />

      <motion.div
        className="relative z-10 mx-auto max-w-7xl"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={fadeUp}
          className="mb-4 flex items-center gap-1 text-sm text-blue-200"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="font-medium text-white">{breadcrumb || title}</span>
        </motion.div>

        <motion.h1 variants={fadeUp} className="mb-3 text-3xl font-bold text-white md:text-5xl">
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p variants={fadeUp} className="max-w-2xl text-base text-blue-200 md:text-lg">
            {subtitle}
          </motion.p>
        )}
        <motion.div
          variants={fadeUp}
          className="mt-4 h-1 w-16 rounded-full bg-amber-400"
        />
      </motion.div>
    </div>
  );
}
