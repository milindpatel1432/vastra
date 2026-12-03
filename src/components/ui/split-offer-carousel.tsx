"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Check, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SplitOfferItem {
  id: string
  name: string
  subtitle: string
  price: number
  originalPrice?: number
  imageUrl: string
  tag?: string
}

interface SplitOfferCarouselProps {
  id: string
  eyebrow?: string
  title: string
  items: SplitOfferItem[]
  accentTone?: "dark" | "gold"
  onQuickAdd?: (name: string) => void
  className?: string
}

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`
}

function SplitOfferCard({
  item,
  accentTone = "dark",
  onQuickAdd,
}: {
  item: SplitOfferItem
  accentTone: "dark" | "gold"
  onQuickAdd?: (name: string) => void
}) {
  const [added, setAdded] = React.useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (added) return
    setAdded(true)
    onQuickAdd?.(item.name)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex w-[272px] flex-shrink-0 items-stretch gap-3 rounded-[4px] border border-black/8 bg-white p-2.5 shadow-[0_8px_24px_rgba(24,20,18,0.05)] sm:w-[335px] sm:gap-3.5 md:w-[365px]"
    >
      {/* Left Portrait Thumbnail */}
      <div className="relative aspect-[3/3.8] w-[92px] shrink-0 overflow-hidden rounded-[2px] bg-[#efeae2] sm:w-[114px]">
        <img
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Right Info + Circular Quick Action */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-1 pr-1 text-left">
        <div>
          {item.tag && (
            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b8c7e]">
              {item.tag}
            </p>
          )}
          <h3 className="line-clamp-2 font-serif text-[16px] font-normal leading-snug text-[#1c1816]">
            {item.name}
          </h3>
          <p className="mt-1 line-clamp-1 text-[11px] text-[#7a7067]">
            {item.subtitle}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[13px] font-semibold text-[#1c1816]">
              {formatInr(item.price)}
            </span>
            {item.originalPrice && item.originalPrice > item.price && (
              <span className="text-[11px] text-[#a0958b] line-through">
                {formatInr(item.originalPrice)}
              </span>
            )}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={handleAdd}
            aria-label={`Add ${item.name} to bag`}
            className={cn(
              "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-white shadow-sm transition-colors",
              added
                ? "bg-[#1f4d36]"
                : accentTone === "gold"
                  ? "bg-[#c99318] hover:bg-[#b58212]"
                  : "bg-[#181412] hover:bg-[#3a312b]",
            )}
          >
            {added ? (
              <Check className="size-3.5" strokeWidth={2} />
            ) : (
              <ShoppingBag className="size-3.5" strokeWidth={1.8} />
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

export function SplitOfferCarousel({
  id,
  eyebrow,
  title,
  items,
  accentTone = "dark",
  onQuickAdd,
  className,
}: SplitOfferCarouselProps) {
  const railRef = React.useRef<HTMLDivElement>(null)

  const scrollRail = (direction: -1 | 1) => {
    const el = railRef.current
    if (!el) return
    const step = Math.max(320, el.clientWidth * 0.65)
    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    })
  }

  return (
    <div id={id} className={cn("mx-auto max-w-[1440px] px-6 md:px-14", className)}>
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          {eyebrow && (
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8d8279]">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-[clamp(28px,3.2vw,42px)] font-normal leading-none tracking-[-0.02em] text-[#1c1816]">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={`Scroll ${title} left`}
            onClick={() => scrollRail(-1)}
            className="grid size-8 cursor-pointer place-items-center rounded-full border border-black/12 bg-white text-[#1c1816] transition hover:border-black/30"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            aria-label={`Scroll ${title} right`}
            onClick={() => scrollRail(1)}
            className="grid size-8 cursor-pointer place-items-center rounded-full border border-black/12 bg-white text-[#1c1816] transition hover:border-black/30"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <SplitOfferCard
            key={item.id}
            item={item}
            accentTone={accentTone}
            onQuickAdd={onQuickAdd}
          />
        ))}
      </div>
    </div>
  )
}
