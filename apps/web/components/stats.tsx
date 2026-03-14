"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView } from "framer-motion"

const stats = [
  { value: 150, suffix: "%", label: "Average ROI Delivered", prefix: "+" },
  { value: 48, suffix: "+", label: "Brands Scaled", prefix: "" },
  { value: 8, suffix: "M+", label: "Ad Spend Managed", prefix: "$" },
  { value: 99, suffix: "%", label: "Client Retention Rate", prefix: "" },
]

function CountUp({
  target,
  inView,
}: {
  target: number
  inView: boolean
}) {
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const duration = 1800
    const startTime = performance.now()
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.round(easeOut(progress) * target))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target])

  return <>{count}</>
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="stats" className="relative overflow-hidden bg-[#020617] py-24">
      {/* Orange glow */}
      <div
        className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #FF5F1F 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          ref={ref}
          className="mb-16 text-center"
        >
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#FF5F1F]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            By The Numbers
          </p>
          <h2
            className="text-5xl text-white md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            RESULTS THAT SPEAK
            <span className="text-[#FF5F1F]">.</span>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/06 bg-[#0A0F1E]/80 p-8 text-center transition-all duration-300 hover:border-[#FF5F1F]/20"
            >
              {/* Hover gradient */}
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, rgba(255,95,31,0.08) 0%, transparent 60%)",
                }}
              />

              <div className="relative">
                <div
                  className="mb-2 text-6xl font-bold leading-none text-white md:text-7xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span className="text-[#FF5F1F]">{stat.prefix}</span>
                  <CountUp target={stat.value} inView={inView} />
                  <span className="text-[#FF5F1F]">{stat.suffix}</span>
                </div>
                <p
                  className="text-sm text-white/40"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 rounded-2xl border border-[#FF5F1F]/15 bg-[#FF5F1F]/05 p-8 text-center"
        >
          <p
            className="text-xl text-white/70 md:text-2xl"
            style={{ fontFamily: "var(--font-heading)", fontStyle: "italic" }}
          >
            &ldquo;Alex didn&apos;t just grow our revenue — she rebuilt how we think about
            marketing altogether.&rdquo;
          </p>
          <p className="mt-4 text-sm text-[#FF5F1F]">— CEO, NovaBrand</p>
        </motion.div>
      </div>
    </section>
  )
}
