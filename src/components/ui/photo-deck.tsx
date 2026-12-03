"use client"

import * as React from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

// Adapted from 21st.dev Stacked Card Image Carousel (id: 36181),
// Photo Deck (id: 46730), and Card Shuffle Deck (id: 46765)
export interface PhotoDeckItem {
  id: string
  label: string
  subtitle: string
  image: string
  href: string
}

interface PhotoDeckProps {
  items: PhotoDeckItem[]
  activeIndex: number
  onIndexChange: (index: number) => void
  onPauseChange?: (paused: boolean) => void
  className?: string
}

const DECK_TRANSITION = {
  type: "spring" as const,
  stiffness: 260,
  damping: 26,
  mass: 0.9,
}

export function PhotoDeck({
  items,
  activeIndex,
  onIndexChange,
  onPauseChange,
  className,
}: PhotoDeckProps) {
  const total = items.length
  const [leaving, setLeaving] = React.useState<{
    index: number
    dir: 1 | -1
  } | null>(null)
  const prevIndexRef = React.useRef(activeIndex)
  const timeoutRef = React.useRef<number | null>(null)

  const dragX = useMotionValue(0)
  const dragRotate = useTransform(dragX, [-220, 0, 220], [-12, 0, 12])

  // Trigger physical card fling whenever activeIndex changes (from arrows, list hover, or autoplay)
  React.useEffect(() => {
    const prev = prevIndexRef.current
    if (prev === activeIndex || total <= 1) return

    const forwardDist = (activeIndex - prev + total) % total
    const backwardDist = (prev - activeIndex + total) % total
    const dir: 1 | -1 = forwardDist <= backwardDist ? 1 : -1

    prevIndexRef.current = activeIndex
    dragX.set(0)
    setLeaving({ index: prev, dir })

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => {
      setLeaving(null)
    }, 270)
  }, [activeIndex, dragX, total])

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [])

  const step = (delta: -1 | 1) => {
    const nextIdx = (activeIndex + delta + total) % total
    onIndexChange(nextIdx)
  }

  return (
    <div
      onMouseEnter={() => onPauseChange?.(true)}
      onMouseLeave={() => onPauseChange?.(false)}
      className={cn("flex w-full max-w-[330px] flex-col sm:max-w-[440px]", className)}
    >
      <div className="mb-3 flex items-center justify-end">
        <a
          href={items[activeIndex]?.href ?? "#new-arrivals"}
          className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8d8279] transition hover:text-[#1c1816]"
        >
          <span>CRAFTED TO BE WATCHED</span>
          <ArrowRight className="size-2.5" strokeWidth={1.8} />
        </a>
      </div>

      {/* Physical 3D Layered Photo Stack */}
      <div className="relative aspect-[4/4.05] w-full select-none">
        {items.map((item, idx) => {
          const stackPos = (idx - activeIndex + total) % total
          const isFront = stackPos === 0
          const isLeaving = leaving?.index === idx

          // Rest pose for each depth layer in the fanned pile
          let targetX = 0
          let targetY = 0
          let targetRotate = 0
          let targetScale = 1
          let targetOpacity = 1
          let zIndex = 40 - stackPos * 10

          if (isLeaving) {
            targetX = leaving.dir * 195
            targetY = -14
            targetRotate = leaving.dir * 10
            targetScale = 0.95
            targetOpacity = 0.85
            zIndex = 50
          } else if (stackPos === 1) {
            targetX = 22
            targetY = 8
            targetRotate = 3.5
            targetScale = 0.96
            targetOpacity = 0.95
          } else if (stackPos === 2) {
            targetX = 38
            targetY = 16
            targetRotate = 6.5
            targetScale = 0.92
            targetOpacity = 0.88
          } else if (stackPos >= 3) {
            targetX = -14
            targetY = 10
            targetRotate = -3
            targetScale = 0.93
            targetOpacity = 0.82
          }

          return (
            <motion.div
              key={item.id}
              style={{
                zIndex,
                x: isFront && !isLeaving ? dragX : undefined,
                rotate: isFront && !isLeaving ? dragRotate : undefined,
              }}
              animate={{
                x: targetX,
                y: targetY,
                rotate: targetRotate,
                scale: targetScale,
                opacity: targetOpacity,
              }}
              transition={DECK_TRANSITION}
              drag={isFront && !isLeaving ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.62}
              onDragEnd={(_, info) => {
                if (
                  Math.abs(info.offset.x) > 70 ||
                  Math.abs(info.velocity.x) > 340
                ) {
                  step(info.offset.x < 0 ? 1 : -1)
                }
              }}
              onClick={() => {
                if (!isFront && !isLeaving) {
                  onIndexChange(idx)
                }
              }}
              className={cn(
                "group absolute inset-0 overflow-hidden rounded-[6px] border border-black/8 bg-[#ebe5dc] shadow-[0_22px_50px_rgba(24,20,18,0.16)]",
                isFront
                  ? "cursor-grab active:cursor-grabbing"
                  : "cursor-pointer",
              )}
            >
              <img
                src={item.image}
                alt={item.label}
                draggable={false}
                className={cn(
                  "h-full w-full object-cover object-top transition-all duration-500",
                  isFront
                    ? "brightness-100 group-hover:scale-[1.03]"
                    : "brightness-[0.9] saturate-[0.88]",
                )}
              />

              {/* Caption Overlay on Front Card */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300",
                  isFront
                    ? "opacity-0 group-hover:opacity-100"
                    : "opacity-0",
                )}
              />
              {isFront && (
                <a
                  href={item.href}
                  onPointerDown={(e) => e.stopPropagation()}
                  className="absolute inset-x-5 bottom-4 z-10 flex items-end justify-between text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <div className="text-left">
                    <p className="font-serif text-[20px] leading-none">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[11px] text-white/80">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="grid size-8 place-items-center rounded-full bg-white text-[#1c1816] shadow-sm">
                    <ArrowRight className="size-3.5" />
                  </span>
                </a>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Rolling Odometer Counter (< 2 / 4 >) */}
      <div className="mt-8 flex items-center justify-center gap-4 text-[11px] font-medium text-[#5c524b]">
        <button
          type="button"
          aria-label="Previous trend"
          onClick={() => step(-1)}
          className="grid size-7 cursor-pointer place-items-center rounded-full border border-black/12 bg-white text-[#1c1816] transition hover:border-black/35"
        >
          <ChevronLeft className="size-3.5" />
        </button>

        <div className="flex min-w-[44px] items-center justify-center gap-1 tabular-nums tracking-wider">
          <div className="relative h-4 w-3 overflow-hidden text-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={activeIndex}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -12, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="block font-semibold text-[#1c1816]"
              >
                {activeIndex + 1}
              </motion.span>
            </AnimatePresence>
          </div>
          <span>/</span>
          <span>{total}</span>
        </div>

        <button
          type="button"
          aria-label="Next trend"
          onClick={() => step(1)}
          className="grid size-7 cursor-pointer place-items-center rounded-full border border-black/12 bg-white text-[#1c1816] transition hover:border-black/35"
        >
          <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  )
}
