"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "NovaBrand DTC Scale-Up",
    category: "Growth Strategy · Paid Media",
    result: "+312% Revenue in 6 months",
    description:
      "Rebuilt the entire marketing funnel for a DTC skincare brand — from top-of-funnel awareness to post-purchase LTV maximization.",
    gradient: "from-[#FF5F1F]/30 via-[#FF8C00]/10 to-transparent",
    tags: ["Meta Ads", "Email", "CRO"],
    year: "2024",
  },
  {
    title: "SaaSFlow B2B Pipeline",
    category: "SEO · Content · ABM",
    result: "850% organic traffic growth",
    description:
      "Designed and executed a full content-led SEO strategy that made SaaSFlow the category authority in 9 months.",
    gradient: "from-violet-600/20 via-blue-600/10 to-transparent",
    tags: ["SEO", "Content", "LinkedIn"],
    year: "2024",
  },
  {
    title: "UrbanEats Restaurant Chain",
    category: "Local SEO · Social · Loyalty",
    result: "4.2x table bookings",
    description:
      "Multi-location marketing overhaul combining local SEO, UGC campaigns, and a loyalty program relaunch.",
    gradient: "from-emerald-600/20 via-teal-600/10 to-transparent",
    tags: ["Local SEO", "Social", "CRM"],
    year: "2023",
  },
  {
    title: "TechVault SaaS Launch",
    category: "Product Launch · Paid · PR",
    result: "12,000 users in 30 days",
    description:
      "Zero-to-hero product launch strategy combining paid acquisition, influencer seeding, and viral referral mechanics.",
    gradient: "from-pink-600/20 via-rose-600/10 to-transparent",
    tags: ["Product Hunt", "TikTok", "Referral"],
    year: "2023",
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const [hovered, setHovered] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative overflow-hidden rounded-3xl transition-transform duration-300 hover:scale-[1.02]"
      style={{
        border: "1px solid rgba(255,255,255,0.07)",
        background: "#0A0F1E",
      }}
    >
      {/* Gradient visual */}
      <div
        className={`relative h-48 w-full overflow-hidden bg-gradient-to-br ${project.gradient}`}
      >
        {/* Grid lines overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Year badge */}
        <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs text-white/60 backdrop-blur-sm">
          {project.year}
        </div>
        {/* Stat badge */}
        <div
          className="absolute bottom-4 left-4 rounded-xl px-4 py-2 backdrop-blur-sm"
          style={{ background: "rgba(255,95,31,0.15)", border: "1px solid rgba(255,95,31,0.3)" }}
        >
          <p className="text-xs text-[#FF5F1F]">Result</p>
          <p
            className="text-sm font-bold text-white"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {project.result}
          </p>
        </div>

        {/* Hover CTA overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
        >
          <div
            className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
            style={{ background: "#FF5F1F", boxShadow: "0 0 30px rgba(255,95,31,0.5)" }}
          >
            View Case Study
            <ArrowUpRight size={16} />
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p
          className="mb-1 text-xs font-medium text-[#FF5F1F]"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {project.category}
        </p>
        <h3
          className="mb-3 text-xl font-bold text-white"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {project.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-white/45">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/05 px-3 py-1 text-xs text-white/50"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true })

  return (
    <section id="projects" className="bg-[#020617] py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#FF5F1F]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Case Studies
            </p>
            <h2
              className="text-5xl text-white md:text-6xl lg:text-7xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              WORK THAT
              <br />
              <span className="text-[#FF5F1F]">HITS</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-white/40">
            Real results. Real clients. Every number is backed by data and delivered on time.
          </p>
        </motion.div>

        {/* Horizontal rule */}
        <div className="mb-12 h-px bg-white/08" />

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
