"use client"

import { motion } from "framer-motion"
import { ArrowUp } from "lucide-react"

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="border-t border-white/06 bg-[#020617] py-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <span
          className="text-xl tracking-widest text-white/40"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="text-[#FF5F1F]">M</span>AVEN
          <span className="text-[#FF5F1F]">.</span>
        </span>

        {/* Center */}
        <p className="text-xs text-white/25">
          © {new Date().getFullYear()} Alex Maven. All rights reserved.
        </p>

        {/* Scroll to top */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollTop}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all hover:border-[#FF5F1F]/30 hover:text-[#FF5F1F]"
          aria-label="Back to top"
        >
          <ArrowUp size={15} />
        </motion.button>
      </div>
    </footer>
  )
}
