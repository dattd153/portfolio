"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Menu } from "lucide-react"

const links = [
  { label: "Work", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#stats" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-dark py-3" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
          {/* Logo */}
          <a
            href="#"
            className="font-display text-2xl tracking-widest text-white"
            style={{ fontFamily: "var(--font-display, 'Bebas Neue')" }}
          >
            <span className="text-[#FF5F1F]">M</span>AVEN
            <span className="ml-0.5 text-[#FF5F1F]">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="group relative text-sm font-medium text-white/60 transition-colors hover:text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#FF5F1F] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollTo("#contact")
              }}
              className="hidden rounded-full bg-[#FF5F1F] px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:shadow-[0_0_20px_rgba(255,95,31,0.5)] hover:brightness-110 md:block"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Hire Me
            </a>
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg p-2 text-white/60 hover:text-white md:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Bottom Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed bottom-0 left-0 right-0 z-[70] rounded-t-3xl bg-[#0A0F1E] p-8 shadow-2xl"
              style={{ border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span className="text-[#FF5F1F]">M</span>AVEN
                  <span className="text-[#FF5F1F]">.</span>
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full bg-white/10 p-2 text-white"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {links.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    onClick={() => scrollTo(link.href)}
                    className="w-full rounded-xl px-4 py-4 text-left text-lg font-semibold text-white/80 transition-colors hover:bg-white/05 hover:text-white"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {link.label}
                  </motion.button>
                ))}
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo("#contact")
                  }}
                  className="mt-4 block rounded-full bg-[#FF5F1F] py-4 text-center text-base font-semibold text-white"
                >
                  Hire Me
                </motion.a>
              </div>
              {/* Safe area spacer */}
              <div className="h-safe-area-inset-bottom mt-4" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
