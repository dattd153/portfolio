"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Send, Mail, Linkedin, Twitter } from "lucide-react"

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [magnetPos, setMagnetPos] = useState({ x: 0, y: 0 })
  const btnRef = useRef<HTMLButtonElement>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSending(true)
    await new Promise((r) => setTimeout(r, 1200))
    setSending(false)
    setSent(true)
  }

  // Magnetic button effect
  const handleMagnetMove = (e: React.MouseEvent) => {
    const btn = btnRef.current
    if (!btn) return
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setMagnetPos({ x: x * 0.35, y: y * 0.35 })
  }
  const handleMagnetLeave = () =>
    setMagnetPos({ x: 0, y: 0 })

  return (
    <section id="contact" className="bg-[#020617] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={ref} className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#FF5F1F]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Let&apos;s Collaborate
            </p>
            <h2
              className="mb-6 text-5xl leading-none text-white md:text-6xl lg:text-7xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              READY TO
              <br />
              <span className="text-[#FF5F1F]">GROW</span>
              <span className="text-white">?</span>
            </h2>
            <p className="mb-8 max-w-sm text-base leading-relaxed text-white/45">
              Whether you need a full-funnel strategy overhaul or a focused campaign — I&apos;m here to make it happen. Let&apos;s build something remarkable.
            </p>

            {/* Contact details */}
            <div className="mb-8 space-y-4">
              <a
                href="mailto:alex@mavenstrategy.co"
                className="group flex items-center gap-3 text-white/50 transition-colors hover:text-white"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/05 transition-colors group-hover:border-[#FF5F1F]/30 group-hover:bg-[#FF5F1F]/10">
                  <Mail size={16} className="text-[#FF5F1F]" />
                </div>
                <span className="text-sm" style={{ fontFamily: "var(--font-heading)" }}>
                  alex@mavenstrategy.co
                </span>
              </a>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Twitter, label: "Twitter" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="group flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/05 text-white/50 transition-all hover:border-[#FF5F1F]/30 hover:bg-[#FF5F1F]/10 hover:text-[#FF5F1F]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* Decorative element */}
            <div
              className="mt-12 hidden h-48 w-full max-w-xs rounded-2xl md:block"
              style={{
                background:
                  "radial-gradient(circle at 30% 50%, rgba(255,95,31,0.15) 0%, transparent 60%)",
                border: "1px solid rgba(255,95,31,0.1)",
              }}
            >
              <div className="flex h-full items-center justify-center p-6">
                <p
                  className="text-center text-4xl text-white/10"
                  style={{ fontFamily: "var(--font-display)", lineHeight: 1.1 }}
                >
                  YOUR NEXT BIG WIN STARTS HERE
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full min-h-80 flex-col items-center justify-center rounded-3xl border border-[#FF5F1F]/20 bg-[#FF5F1F]/05 p-12 text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF5F1F]">
                  <Send size={24} className="text-white" />
                </div>
                <h3
                  className="mb-2 text-3xl text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  MESSAGE SENT
                  <span className="text-[#FF5F1F]">!</span>
                </h3>
                <p className="text-sm text-white/50">
                  I&apos;ll get back to you within 24 hours. Let&apos;s make it happen.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/40"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-white/08 bg-white/04 px-4 py-3.5 text-sm text-white placeholder-white/25 outline-none transition-all focus:border-[#FF5F1F]/40 focus:ring-1 focus:ring-[#FF5F1F]/20"
                  />
                </div>
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/40"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    className="w-full rounded-xl border border-white/08 bg-white/04 px-4 py-3.5 text-sm text-white placeholder-white/25 outline-none transition-all focus:border-[#FF5F1F]/40 focus:ring-1 focus:ring-[#FF5F1F]/20"
                  />
                </div>
                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/40"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Tell Me About Your Project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="What are you trying to achieve? Budget range? Timeline?"
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-white/08 bg-white/04 px-4 py-3.5 text-sm text-white placeholder-white/25 outline-none transition-all focus:border-[#FF5F1F]/40 focus:ring-1 focus:ring-[#FF5F1F]/20"
                  />
                </div>

                {/* Magnetic Submit Button */}
                <motion.button
                  ref={btnRef}
                  type="submit"
                  animate={{ x: magnetPos.x, y: magnetPos.y }}
                  transition={{ type: "spring", stiffness: 150, damping: 15 }}
                  onMouseMove={handleMagnetMove}
                  onMouseLeave={handleMagnetLeave}
                  disabled={sending}
                  className="group relative w-full overflow-hidden rounded-full py-4 text-sm font-semibold text-white transition-all duration-300 disabled:opacity-70 hover:shadow-[0_0_40px_rgba(255,95,31,0.45)]"
                  style={{
                    fontFamily: "var(--font-heading)",
                    background: "#FF5F1F",
                  }}
                >
                  {sending ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="inline-block h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                      />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      Send Message
                      <Send
                        size={16}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </span>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
