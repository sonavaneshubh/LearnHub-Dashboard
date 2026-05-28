"use client"

import { motion } from "framer-motion"

export function GradientGlow({ className }: { className?: string }) {
  return (
    <motion.div
      className={`absolute -inset-1 opacity-30 blur-2xl ${className}`}
      animate={{ opacity: [0.2, 0.35, 0.2] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      aria-hidden
    />
  )
}
