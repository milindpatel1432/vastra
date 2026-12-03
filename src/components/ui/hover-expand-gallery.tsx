"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

// Adapted from 21st.dev Hover Expand Gallery (kedhareswer/hover-expand-gallery, id: 27010)
// and Collapsing Cards Accordion (aloksivastava1025/cue-collapsing-cards-accordion, id: 45440)
export interface AccordionOfferPanel {
  id: string
  index: string
  verticalLabel: string
  displayWord: string
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  href: string
  image: string
  overlayTint?: string
}

interface HoverExpandGalleryProps {
  panels: AccordionOfferPanel[]
  defaultActiveIndex?: number
  className?: string
}

export function HoverExpandGallery({
  panels,
  defaultActiveIndex = 2,
  className,
}: HoverExpandGalleryProps) {
  const [activeIndex, setActiveIndex] = React.useState(defaultActiveIndex)

  return (
    <div
      className={cn(
        "flex h-[620px] w-full flex-col gap-2 sm:h-[660px] lg:h-[460px] lg:flex-row lg:gap-2.5",
        className,
      )}
    >
      {panels.map((panel, idx) => {
        const isActive = idx === activeIndex
        return (
          <div
            key={panel.id}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setActiveIndex(idx)
              }
            }}
            className={cn(
              "group relative cursor-pointer overflow-hidden rounded-[2px] border border-black/10 bg-[#1a1614] outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isActive
                ? "flex-[4.5] lg:flex-[5.2]"
                : "flex-[0.85] lg:flex-[0.78]",
            )}
          >
            {/* Image: Full vivid color when active, grayscale when collapsed */}
            <img
              src={panel.image}
              alt={panel.title}
              loading="lazy"
              className={cn(
                "absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out",
                isActive
                  ? "scale-100 grayscale-0 brightness-95"
                  : "scale-105 grayscale brightness-[0.65] contrast-110",
              )}
            />

            {/* Optional Accent Warm Tint when Expanded */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 transition-opacity duration-700",
                isActive ? "opacity-100" : "opacity-0",
              )}
              style={{
                background:
                  panel.overlayTint ??
                  "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(16,8,8,0.72) 100%)",
              }}
            />

            {/* Collapsed Rail Overlay: Index + Vertical Wordmark */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 flex items-center justify-between px-4 py-4 transition-opacity duration-300 lg:flex-col lg:px-2 lg:py-5",
                isActive ? "opacity-0" : "opacity-100",
              )}
            >
              <span className="text-[10px] font-semibold tracking-[0.2em] text-white/80">
                {panel.index}
              </span>

              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/85 lg:[writing-mode:vertical-rl] lg:rotate-180">
                {panel.verticalLabel}
              </span>

              <span className="hidden size-1.5 rounded-full bg-white/55 lg:block" />
            </div>

            {/* Expanded Content: Giant Display Wordmark + Bottom Editorial CTA */}
            <div
              className={cn(
                "relative z-10 flex h-full w-full flex-col justify-between p-5 text-left transition-all duration-500 sm:p-7",
                isActive
                  ? "translate-y-0 opacity-100 delay-100"
                  : "pointer-events-none translate-y-3 opacity-0",
              )}
            >
              {/* Top Row: Index + Eyebrow Pill */}
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full border border-white/25 bg-black/30 px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/95 backdrop-blur-sm">
                  {panel.eyebrow}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.2em] text-white/75">
                  {panel.index}
                </span>
              </div>

              {/* Center Big Translucent Display Word ("SALE", etc.) */}
              <div className="pointer-events-none my-auto flex items-center justify-center select-none">
                <span
                  className="text-[clamp(64px,8.5vw,126px)] font-extrabold uppercase leading-none tracking-[0.06em] text-white/32 drop-shadow-[0_6px_28px_rgba(0,0,0,0.28)]"
                  style={{
                    fontFamily: '"Barlow Condensed", system-ui, sans-serif',
                  }}
                >
                  {panel.displayWord}
                </span>
              </div>

              {/* Bottom Title + Description + Link */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-[380px]">
                  <h3 className="font-serif text-[clamp(22px,2.2vw,30px)] font-normal leading-[1.1] text-white">
                    {panel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[12px] text-white/80">
                    {panel.description}
                  </p>
                </div>

                <a
                  href={panel.href}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#181412] shadow-md transition hover:bg-[#f4eee5]"
                >
                  <span>{panel.ctaLabel}</span>
                  <ArrowRight className="size-3" strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
