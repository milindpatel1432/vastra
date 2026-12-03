"use client"

import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"

interface OccasionEdit {
  id: string
  title: string
  subtitle: string
  image: string
  href: string
}

const OCCASION_EDITS: OccasionEdit[] = [
  {
    id: "wedding-edit",
    title: "The Wedding Edit",
    subtitle: "Kanjivaram, brocade & heirloom weaves",
    image: "/moods/mood-5.jpg",
    href: "#bridal-collection",
  },
  {
    id: "heritage-weaves",
    title: "Heritage Weaves",
    subtitle: "Handwoven silk from master looms",
    image: "/moods/mood-4.jpg",
    href: "#best-sellers",
  },
  {
    id: "the-new-drape",
    title: "The New Drape",
    subtitle: "Lighter weaves in luminous modern palettes",
    image: "/moods/mood-1.jpg",
    href: "#lookbook-2026",
  },
  {
    id: "private-atelier",
    title: "Private Atelier",
    subtitle: "Made-to-order pieces from our studio",
    image: "/signatures/sig-6.jpg",
    href: "#seasonal-special",
  },
]

export default function OccasionEditsSection() {
  return (
    <section
      id="occasion-edits"
      aria-labelledby="occasion-edits-heading"
      className="w-full bg-[#faf8f5] py-16 md:py-22"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        {/* Header matching reference screenshot */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 md:mb-9">
          <div>
            <p className="mb-1.5 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#8d8279]">
              CURATED BY THE MOOD
            </p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2
                id="occasion-edits-heading"
                className="text-[clamp(34px,4vw,52px)] font-extrabold uppercase leading-[0.94] tracking-[-0.01em] text-[#16181d]"
                style={{
                  fontFamily: '"Barlow Condensed", system-ui, sans-serif',
                }}
              >
                EDITS FOR
              </h2>
              <span
                className="text-[clamp(30px,3.6vw,44px)] leading-none text-[#c9961a]"
                style={{
                  fontFamily:
                    '"Dancing Script", "Cormorant Garamond", cursive',
                }}
              >
                every occasion
              </span>
            </div>
          </div>

          <a
            href="#new-arrivals"
            className="inline-flex items-center gap-2 pb-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#7c7269] transition hover:text-[#16181d]"
          >
            <span>VIEW ALL CATEGORIES</span>
            <ArrowRight className="size-3" strokeWidth={1.7} />
          </a>
        </div>

        {/* 4 Portrait Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {OCCASION_EDITS.map((edit, idx) => (
            <motion.a
              key={edit.id}
              href={edit.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex aspect-[3/3.65] w-full flex-col justify-end overflow-hidden rounded-[2px] bg-[#ebe5dc]"
            >
              <img
                src={edit.image}
                alt={edit.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle Dark Gradient Overlay at Bottom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              />

              {/* Bottom Editorial Copy + EXPLORE NOW -> */}
              <div className="relative z-10 flex w-full min-w-0 flex-col p-5 text-left">
                <p className="line-clamp-1 text-[10.5px] leading-snug text-white/80">
                  {edit.subtitle}
                </p>
                <h3 className="mt-1 font-serif text-[23px] font-normal leading-[1.1] text-white">
                  {edit.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/95 transition-transform duration-300 group-hover:translate-x-1">
                  <span>EXPLORE NOW</span>
                  <ArrowRight className="size-3" strokeWidth={1.7} />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
