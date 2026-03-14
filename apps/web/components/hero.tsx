"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { ArrowRight, TrendingUp, Star, Zap } from "lucide-react"

const niches = ["Growth Engines.", "SEO Machines.", "Viral Brands.", "Market Leaders."]

function TypewriterText() {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [deleting, setDeleting] = useState(false)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    const current = niches[index]!
    if (!deleting && displayed === current) {
      timeout.current = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed === "") {
      setDeleting(false)
      setIndex((i) => (i + 1) % niches.length)
    } else if (!deleting) {
      timeout.current = setTimeout(
        () => setDisplayed(current.slice(0, displayed.length + 1)),
        60
      )
    } else {
      timeout.current = setTimeout(
        () => setDisplayed(displayed.slice(0, -1)),
        35
      )
    }
    return () => clearTimeout(timeout.current)
  }, [displayed, deleting, index])

  return (
    <span className="relative text-[#FF5F1F]" style={{ fontFamily: "var(--font-display)" }}>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ repeat: Infinity, duration: 0.9 }}
        className="ml-1 inline-block h-[0.85em] w-1 bg-[#FF5F1F] align-middle"
      />
    </span>
  )
}

// Floating badge component
function Badge({ icon: Icon, text, delay }: { icon: React.ElementType; text: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: "backOut" }}
      className="glass flex items-center gap-2 rounded-full px-4 py-2"
    >
      <Icon size={14} className="text-[#FF5F1F]" />
      <span className="text-xs font-medium text-white/80">{text}</span>
    </motion.div>
  )
}

// Aura/orb visual for right side
function HeroVisual() {
  return (
    <div className="relative flex h-full items-center justify-center">
      {/* Main aura glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="h-80 w-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,95,31,0.25) 0%, rgba(255,95,31,0.08) 40%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </div>
      {/* Rotating ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute h-72 w-72 rounded-full"
        style={{
          border: "1px dashed rgba(255,95,31,0.3)",
        }}
      />
      {/* Orbit dot */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute h-72 w-72 rounded-full"
        style={{ transformOrigin: "center" }}
      >
        <div
          className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#FF5F1F]"
          style={{ boxShadow: "0 0 12px #FF5F1F" }}
        />
      </motion.div>

      {/* Inner portrait card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 flex h-52 w-44 flex-col items-center justify-end overflow-hidden rounded-3xl pb-6"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,95,31,0.12) 0%, rgba(10,15,30,0.9) 100%)",
          border: "1px solid rgba(255,95,31,0.25)",
          boxShadow: "0 20px 60px rgba(255,95,31,0.15), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}
      >
        {/* Abstract person silhouette */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 120 140" className="h-36 w-28 opacity-80">
            <defs>
              <linearGradient id="personGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF5F1F" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FF5F1F" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            {/* Head */}
            <circle cx="60" cy="35" r="22" fill="url(#personGrad)" />
            {/* Body */}
            <path
              d="M20 140 Q20 85 60 85 Q100 85 100 140"
              fill="url(#personGrad)"
              opacity="0.7"
            />
          </svg>
        </div>

        <div className="relative z-10 text-center">
          <p
            className="text-lg font-bold text-white"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Alex Maven
          </p>
          <p className="text-xs text-[#FF5F1F]">Marketing Strategist</p>
        </div>
      </motion.div>

      {/* Floating stat cards */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="glass absolute -right-4 top-16 rounded-2xl px-4 py-3"
        style={{ animationDelay: "0.5s" }}
      >
        <p className="text-xs text-white/50">Avg. ROI</p>
        <p
          className="text-2xl font-bold text-[#FF5F1F]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          +150%
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="glass absolute -left-4 bottom-20 rounded-2xl px-4 py-3"
      >
        <p className="text-xs text-white/50">Brands Scaled</p>
        <p
          className="text-2xl font-bold text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          48+
        </p>
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#020617]">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Gradient blob */}
      <div
        className="absolute -top-40 -left-40 h-96 w-96 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #FF5F1F 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute -bottom-40 right-0 h-96 w-96 rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #FF5F1F 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 pt-24 pb-16 md:grid-cols-2 md:gap-8 md:pt-0">
        {/* Left: Text */}
        <div className="flex flex-col justify-center">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#FF5F1F]/20 bg-[#FF5F1F]/08 px-4 py-2"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5F1F]" />
            <span className="text-sm text-[#FF5F1F]">Available for projects</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-4 text-5xl leading-none text-white md:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-display)", letterSpacing: "0.02em" }}
          >
            I TURN BRANDS INTO
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6 min-h-[1.2em] text-5xl leading-none md:text-6xl lg:text-7xl"
          >
            <TypewriterText />
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mb-8 max-w-md text-base leading-relaxed text-white/50"
          >
            Full-funnel marketing strategist with 8+ years scaling DTC brands,
            SaaS platforms, and B2B enterprises from obscurity to category
            dominance.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mb-10 flex flex-wrap gap-3"
          >
            <button
              onClick={() => scrollTo("#projects")}
              className="group flex items-center gap-2 rounded-full bg-[#FF5F1F] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:shadow-[0_0_30px_rgba(255,95,31,0.5)] hover:brightness-110"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              View My Work
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/70 transition-all hover:border-white/30 hover:text-white"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Let&apos;s Talk
            </button>
          </motion.div>

          {/* Floating badges row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-2"
          >
            <Badge icon={TrendingUp} text="Growth Marketing" delay={0.65} />
            <Badge icon={Zap} text="Performance Ads" delay={0.75} />
            <Badge icon={Star} text="Brand Strategy" delay={0.85} />
          </motion.div>
        </div>

        {/* Right: Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden h-[500px] md:flex"
        >
          <HeroVisual />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 pt-2"
        >
          <div className="h-2 w-0.5 rounded-full bg-[#FF5F1F]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
