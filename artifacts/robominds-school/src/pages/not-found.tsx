"use client";

import { Link } from "wouter";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";

import { fadeUp, staggerContainer } from "@/lib/animations";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <motion.div
        className="max-w-md text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          variants={fadeUp}
          className="mb-4 text-8xl font-bold"
          style={{ color: "hsl(220,60%,25%)" }}
        >
          404
        </motion.div>
        <motion.h1 variants={fadeUp} className="mb-3 text-2xl font-bold text-gray-900">
          Page Not Found
        </motion.h1>
        <motion.p variants={fadeUp} className="mb-8 text-gray-500">
          The page you are looking for does not exist. Let us get you back on track.
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/"
              className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 font-bold text-white transition-colors hover:bg-amber-600"
            >
              <Home className="h-4 w-4" />
              Go Home
            </Link>
          </motion.div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.history.back()}
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
