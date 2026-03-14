"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  TrendingUp,
  Search,
  Megaphone,
  BarChart3,
  Mail,
  Globe,
  Target,
  Layers,
} from "lucide-react"

const services = [
  {
    icon: TrendingUp,
    title: "Growth Strategy",
    description:
      "Full-funnel growth systems built for sustainable scale. From acquisition to retention — every touchpoint optimized.",
    size: "col-span-2 md:col-span-1",
    accent: true,
  },
  {
    icon: Search,
    title: "SEO & Content",
    description:
      "Organic dominance through technical SEO, content architecture, and strategic keyword targeting.",
    size: "col-span-2 md:col-span-1",
    accent: false,
  },
  {
    icon: Megaphone,
    title: "Performance Ads",
    description:
      "Meta, Google, TikTok — data-driven campaigns that turn ad spend into compounding revenue.",
    size: "col-span-2",
    accent: false,
    wide: true,
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "GA4, Looker Studio, custom dashboards. Clarity from your data.",
    size: "col-span-2 md:col-span-1",
    accent: false,
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description:
      "Lifecycle sequences and campaigns that nurture leads and maximize LTV.",
    size: "col-span-2 md:col-span-1",
    accent: false,
  },
  {
    icon: Globe,
    title: "Brand Positioning",
    description:
      "Carve your category. Define your voice. Own your niche with razor-sharp brand strategy.",
    size: "col-span-2 md:col-span-1",
    accent: false,
  },
  {
    icon: Target,
    title: "CRO",
    description:
      "A/B testing, landing page optimization, UX heuristics. More conversions without more spend.",
    size: "col-span-2 md:col-span-1",
    accent: false,
  },
  {
    icon: Layers,
    title: "MarTech Stack",
    description:
      "Architect your marketing tech to work seamlessly — CRM, automation, attribution, and beyond.",
    size: "col-span-2",
    accent: false,
    wide: true,
  },
]

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0]
  index: number
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className={`group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] ${service.size} ${
        service.accent
          ? "bg-[#FF5F1F]"
          : "border border-white/06 bg-[#0A0F1E]/80 hover:border-[#FF5F1F]/20 hover:bg-[#0D1220]"
      }`}
    >
      {/* Subtle grid bg */}
      {!service.accent && (
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(255,95,31,0.05) 0%, transparent 50%)",
          }}
        />
      )}

      <div className="relative z-10 flex h-full flex-col">
        <div
          className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${
            service.accent ? "bg-white/20" : "bg-[#FF5F1F]/10"
          }`}
        >
          <service.icon
            size={20}
            className={service.accent ? "text-white" : "text-[#FF5F1F]"}
          />
        </div>
        <h3
          className={`mb-2 text-lg font-bold ${service.accent ? "text-white" : "text-white"}`}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {service.title}
        </h3>
        <p
          className={`text-sm leading-relaxed ${
            service.accent ? "text-white/80" : "text-white/45"
          }`}
        >
          {service.description}
        </p>
        {service.wide && !service.accent && (
          <div className="mt-4 flex flex-wrap gap-2">
            {["Meta Ads", "Google Ads", "TikTok Ads", "YouTube"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#FF5F1F]/20 bg-[#FF5F1F]/08 px-3 py-1 text-xs text-[#FF5F1F]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function Services() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="services" className="bg-[#020617] py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#FF5F1F]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Services
          </p>
          <h2
            className="text-5xl text-white md:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            WHAT I DO
            <span className="text-[#FF5F1F]">.</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
