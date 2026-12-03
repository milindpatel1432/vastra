"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { PhotoDeck, type PhotoDeckItem } from "@/components/ui/photo-deck"

const RANGE_CATEGORIES: PhotoDeckItem[] = [
  {
    id: "kanjivaram",
    label: "Kanjivaram",
    subtitle: "Pure mulberry silk · Temple zari",
    image: "/moods/mood-1.jpg",
    href: "#best-sellers",
  },
  {
    id: "banarasi",
    label: "Banarasi",
    subtitle: "Handwoven katan · Antique brocade",
    image: "/moods/mood-2.jpg",
    href: "#new-arrivals",
  },
  {
    id: "bridal",
    label: "Bridal",
    subtitle: "Sindoori reds · Ceremonial heirloom",
    image: "/moods/mood-6.jpg",
    href: "#bridal-collection",
  },
  {
    id: "festive",
    label: "Festive",
    subtitle: "Saffron, emerald & sunlit gold",
    image: "/moods/mood-3.jpg",
    href: "#seasonal-special",
  },
]

export default function LatestTrendsSection() {
  const [activeIndex, setActiveIndex] = React.useState(1)
  const [isPaused, setIsPaused] = React.useState(false)

  const total = RANGE_CATEGORIES.length

  React.useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [isPaused, total])

  return (
    <section
      id="latest-trends"
      aria-labelledby="latest-trends-heading"
      className="w-full overflow-hidden bg-[#f8f6f2] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-14 lg:grid-cols-[300px_minmax(0,1fr)_270px] xl:grid-cols-[320px_minmax(0,1fr)_290px]">
        {/* Left Column: Explore Collection Pill + LATEST TRENDS + Discover Now + Stories Behind The Drape */}
        <div className="flex flex-col items-start text-left">
          <a
            href="#new-arrivals"
            className="inline-flex items-center rounded-full border border-black/15 bg-white/75 px-3 py-1 text-[10px] font-medium tracking-[0.06em] text-[#4c4540] transition hover:border-black/35 hover:text-[#1c1816]"
          >
            Explore Collection
          </a>

          <h2
            id="latest-trends-heading"
            className="mt-5 text-[clamp(56px,6.2vw,84px)] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-[#16181d]"
            style={{ fontFamily: '"Barlow Condensed", system-ui, sans-serif' }}
          >
            LATEST
            <br />
            TRENDS
          </h2>

          <a
            href="#new-arrivals"
            className="mt-5 inline-flex items-center rounded-full bg-[#600c18] px-5 py-2.5 text-[10.5px] font-semibold tracking-[0.06em] text-white shadow-[0_10px_24px_rgba(96,12,24,0.22)] transition hover:bg-[#75101f]"
          >
            Discover Now
          </a>

          <div className="mt-12 max-w-[270px] md:mt-16">
            <h3 className="font-serif text-[20px] font-normal italic leading-snug text-[#1c1816]">
              Stories Behind The Drape
            </h3>
            <p className="mt-2 text-[11.5px] leading-[1.6] text-[#6b625b]">
              Every saree carries a story woven into its silk — inspired by the
              loom, shaped by the hands that finish its border.
            </p>
          </div>
        </div>

        {/* Center Column: 21st.dev Stacked Photo Deck Shuffle Carousel */}
        <div className="flex flex-col items-center justify-center">
          <PhotoDeck
            items={RANGE_CATEGORIES}
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
            onPauseChange={setIsPaused}
          />
        </div>

        {/* Right Column: Explore The Range Interactive List */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex flex-col text-left"
        >
          <h3 className="mb-3 font-serif text-[22px] font-normal tracking-[-0.01em] text-[#1c1816]">
            Explore The Range
          </h3>

          <ul className="divide-y divide-black/10 border-t border-b border-black/10">
            {RANGE_CATEGORIES.map((category, idx) => {
              const isActive = idx === activeIndex
              return (
                <li key={category.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className="group flex w-full cursor-pointer items-center justify-between py-3.5 text-left transition-colors focus:outline-none"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-all duration-300",
                          isActive
                            ? "scale-100 bg-[#600c18]"
                            : "scale-0 bg-transparent",
                        )}
                      />
                      <span
                        className={cn(
                          "text-[13.5px] transition-all duration-200",
                          isActive
                            ? "translate-x-0.5 font-semibold text-[#1c1816]"
                            : "font-normal text-[#6b625b] group-hover:text-[#1c1816]",
                        )}
                      >
                        {category.label}
                      </span>
                    </div>

                    <ArrowRight
                      className={cn(
                        "size-3.5 transition-all duration-200",
                        isActive
                          ? "translate-x-0 text-[#600c18] opacity-100"
                          : "-translate-x-1 text-[#8d8279] opacity-0 group-hover:translate-x-0 group-hover:opacity-75",
                      )}
                      strokeWidth={1.7}
                    />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
