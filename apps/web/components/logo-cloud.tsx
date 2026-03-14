"use client"

import { motion } from "framer-motion"

const brands = [
  { name: "Stripe", style: "font-bold tracking-tight" },
  { name: "Shopify", style: "font-semibold tracking-wide" },
  { name: "HubSpot", style: "font-bold" },
  { name: "Notion", style: "font-semibold italic" },
  { name: "Figma", style: "font-bold tracking-tighter" },
  { name: "Webflow", style: "font-semibold" },
  { name: "Linear", style: "font-bold tracking-wide" },
  { name: "Framer", style: "font-semibold tracking-tight" },
  { name: "Loom", style: "font-bold" },
  { name: "Intercom", style: "font-semibold tracking-wide" },
]

// Duplicate for seamless loop
const all = [...brands, ...brands]

export default function LogoCloud() {
  return (
    <section className="bg-[#020617] py-16">
      {/* Divider */}
      <div className="mx-auto mb-10 max-w-6xl px-6">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-white/08" />
          <p
            className="text-xs font-medium uppercase tracking-[0.3em] text-white/30"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Brands I&apos;ve Scaled
          </p>
          <div className="h-px flex-1 bg-white/08" />
        </div>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-[#020617] to-transparent" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-[#020617] to-transparent" />

        <div className="flex animate-marquee gap-16 whitespace-nowrap">
          {all.map((brand, i) => (
            <motion.div
              key={i}
              whileHover={{ color: "#FF5F1F" }}
              className="group flex cursor-default items-center gap-3 text-white/20 transition-colors duration-300"
            >
              <span
                className={`text-xl ${brand.style}`}
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {brand.name}
              </span>
              {i < all.length - 1 && (
                <span className="h-1 w-1 rounded-full bg-[#FF5F1F]/30 group-hover:bg-[#FF5F1F]/60" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
