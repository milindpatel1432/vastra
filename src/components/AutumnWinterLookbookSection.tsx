"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Feather,
  Heart,
  Info,
  Maximize2,
  Minus,
  Pause,
  Play,
  Plus,
  Ruler,
  Share,
  Sparkles,
  Star,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import sageImg from "@/assets/image/img.png"
import roseImg from "@/assets/image/img1.png"
import ivoryImg from "@/assets/image/img2.png"

interface LookColor {
  name: string
  hex: string
}

interface LookItem {
  id: string
  watermark: string
  titleLine1: string
  titleLine2: string
  shortLabel: string
  price: number
  rating: number
  reviews: number
  description: string
  image: string
  features: [string, string, string, string]
  colors: LookColor[]
}

const BLOUSE_SIZES = ["S", "M", "L", "XL", "2XL"] as const

const LOOKBOOK_ITEMS: LookItem[] = [
  {
    id: "ivory-organza",
    watermark: "Organza",
    titleLine1: "IVORY ORGANZA",
    titleLine2: "BLOOM",
    shortLabel: "Ivory Organza",
    price: 18400,
    rating: 4.8,
    reviews: 212,
    description:
      "Featherlight organza in warm ivory, hand-embroidered with delicate foliage motifs along a scalloped border. It falls in crisp, quiet folds and catches the light at every turn.",
    image: ivoryImg,
    features: [
      "Pure organza silk",
      "Airy & lightweight",
      "Hand embroidered border",
      "Blouse piece included",
    ],
    colors: [
      { name: "IVORY", hex: "#e5d9be" },
      { name: "ROSE", hex: "#e29cb1" },
      { name: "SAGE", hex: "#8e9b7b" },
    ],
  },
  {
    id: "rose-net",
    watermark: "Embroidered",
    titleLine1: "ROSE NET",
    titleLine2: "EMBROIDERED",
    shortLabel: "Rose Net",
    price: 21500,
    rating: 4.9,
    reviews: 184,
    description:
      "Sheer dusty-rose tulle silk layered with hand-tacked floral resham and antique sequin accents. Effortlessly fluid for sunlit receptions and evening soirées.",
    image: roseImg,
    features: [
      "Fine tulle silk",
      "Feather-soft drape",
      "Hand-tacked floral zari",
      "Blouse piece included",
    ],
    colors: [
      { name: "ROSE", hex: "#df9ca6" },
      { name: "IVORY", hex: "#e5d9be" },
      { name: "WINE", hex: "#741526" },
    ],
  },
  {
    id: "olive-sage",
    watermark: "Scallop Net",
    titleLine1: "OLIVE SAGE",
    titleLine2: "SCALLOP NET",
    shortLabel: "Olive Sage",
    price: 22900,
    rating: 4.9,
    reviews: 156,
    description:
      "Luminous sage-olive sheer net finished with scalloped metallic gota-patti borders and scattered floral bootis crafted by master karigars.",
    image: sageImg,
    features: [
      "Sheer silk net",
      "Gossamer fall",
      "Scallop zari border",
      "Blouse piece included",
    ],
    colors: [
      { name: "SAGE", hex: "#8e9b7b" },
      { name: "IVORY", hex: "#e5d9be" },
      { name: "ROSE", hex: "#df9ca6" },
    ],
  },
]

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`
}

const orbitCutoutVariants = {
  enter: (dir: number) => ({
    x: dir * 150,
    y: 40,
    rotate: dir * 10,
    scale: 0.94,
    opacity: 0,
  }),
  center: {
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir * -150,
    y: 40,
    rotate: dir * -10,
    scale: 0.94,
    opacity: 0,
  }),
}

export default function AutumnWinterLookbookSection({
  onQuickAdd,
}: {
  onQuickAdd?: (name: string, qty?: number) => void
}) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [direction, setDirection] = React.useState<1 | -1>(1)
  const [selectedSize, setSelectedSize] =
    React.useState<(typeof BLOUSE_SIZES)[number]>("M")
  const [selectedColorIndex, setSelectedColorIndex] = React.useState(0)
  const [quantity, setQuantity] = React.useState(1)
  const [isWishlisted, setIsWishlisted] = React.useState(false)
  const [isPlayingTour, setIsPlayingTour] = React.useState(false)
  const [isZoomOpen, setIsZoomOpen] = React.useState(false)
  const [status, setStatus] = React.useState<"idle" | "adding" | "added">(
    "idle",
  )

  const activeLook = LOOKBOOK_ITEMS[activeIndex]
  const activeColor =
    activeLook.colors[selectedColorIndex] ?? activeLook.colors[0]

  // Active look stays at top slot in the left Change look stack
  const orderedLooks = React.useMemo(() => {
    const total = LOOKBOOK_ITEMS.length
    return Array.from({ length: total }, (_, offset) => {
      const idx = (activeIndex + offset) % total
      return { look: LOOKBOOK_ITEMS[idx], idx, offset }
    })
  }, [activeIndex])

  // Optional auto-tour when user clicks "Watch lookbook"
  React.useEffect(() => {
    if (!isPlayingTour) return
    const timer = window.setInterval(() => {
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % LOOKBOOK_ITEMS.length)
      setSelectedColorIndex(0)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [isPlayingTour])

  const selectLook = (idx: number) => {
    setIsPlayingTour(false)
    if (idx === activeIndex) return
    const total = LOOKBOOK_ITEMS.length
    const forward = (idx - activeIndex + total) % total
    const backward = (activeIndex - idx + total) % total
    setDirection(forward <= backward ? 1 : -1)
    setActiveIndex(idx)
    setSelectedColorIndex(0)
    setQuantity(1)
    setStatus("idle")
  }

  const stepLook = (delta: -1 | 1) => {
    setIsPlayingTour(false)
    const total = LOOKBOOK_ITEMS.length
    const nextIdx = (activeIndex + delta + total) % total
    setDirection(delta)
    setActiveIndex(nextIdx)
    setSelectedColorIndex(0)
    setQuantity(1)
    setStatus("idle")
  }

  const handleColorClick = (colorName: string, colorIdx: number) => {
    setSelectedColorIndex(colorIdx)
    const matchingLookIdx = LOOKBOOK_ITEMS.findIndex(
      (item) => item.colors[0]?.name === colorName,
    )
    if (matchingLookIdx !== -1 && matchingLookIdx !== activeIndex) {
      selectLook(matchingLookIdx)
    }
  }

  const handleAddToCart = () => {
    if (status !== "idle") return
    setStatus("adding")
    setTimeout(() => {
      setStatus("added")
      onQuickAdd?.(
        `${activeLook.titleLine1} ${activeLook.titleLine2} · ${selectedSize} · ${activeColor.name}`,
        quantity,
      )
      setTimeout(() => setStatus("idle"), 1900)
    }, 400)
  }

  return (
    <section
      id="lookbook-2026"
      aria-label="Interactive Saree Lookbook"
      className="relative w-full overflow-hidden bg-[#f7f6f4] py-12 md:py-16"
    >
      {/* Subtle full-width studio radial warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_40%_45%,rgba(255,255,255,0.92),transparent_62%)]"
      />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-8 px-6 md:px-12 lg:grid-cols-[155px_minmax(0,1.05fr)_minmax(0,1fr)] xl:grid-cols-[175px_minmax(0,1.12fr)_490px]">
        {/* Column 1: "Change look" + Top Framed Card + Unboxed Cutouts + "New Drop 2026" */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-4 lg:h-[570px] lg:items-start">
          <div className="flex flex-col items-center lg:items-start">
            <div className="flex items-start gap-1">
              <span
                className="text-[26px] leading-none text-[#1c1816]"
                style={{
                  fontFamily:
                    '"Dancing Script", "Cormorant Garamond", cursive',
                }}
              >
                Change look
              </span>
              <svg
                viewBox="0 0 36 30"
                className="mt-3 size-6 text-[#3e3834]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 10 C12 2 24 6 24 22 M24 22 L19 17 M24 22 L29 17"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Stacked Looks: Active inside crisp soft-bordered portrait card, others free cutout */}
            <div className="mt-4 flex flex-row items-center gap-3.5 lg:flex-col lg:items-start lg:pl-4">
              {orderedLooks.map(({ look, idx, offset }) => {
                const isTop = offset === 0
                return (
                  <motion.button
                    key={look.id}
                    layout
                    type="button"
                    onClick={() => selectLook(idx)}
                    aria-label={`Select ${look.shortLabel}`}
                    transition={{
                      type: "spring",
                      stiffness: 330,
                      damping: 28,
                    }}
                    className={cn(
                      "group relative flex cursor-pointer items-center justify-center transition-all duration-300 focus:outline-none",
                      isTop
                        ? "h-[96px] w-[70px] rounded-[6px] border border-[#e7cdd3] bg-white/95 p-1 shadow-[0_10px_24px_rgba(182,128,140,0.2)] sm:h-[108px] sm:w-[78px]"
                        : "h-[84px] w-[62px] opacity-85 hover:opacity-100 sm:h-[96px] sm:w-[70px]",
                      offset === 1 && "lg:-ml-2",
                      offset === 2 && "lg:ml-2",
                    )}
                  >
                    <img
                      src={look.image}
                      alt={look.shortLabel}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </motion.button>
                )
              })}
            </div>
          </div>

          {/* Bottom-Left: "New Drop 2026" script annotation + curved arrow */}
          <div className="hidden items-center gap-1.5 pb-4 lg:flex">
            <div className="relative">
              <svg
                viewBox="0 0 46 28"
                className="mb-0.5 ml-14 size-7 text-[#4c4540]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 24 C14 14 26 8 40 8 M40 8 L33 4 M40 8 L35 14"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="block text-[22px] leading-none text-[#1c1816]"
                style={{
                  fontFamily:
                    '"Dancing Script", "Cormorant Garamond", cursive',
                }}
              >
                New Drop 2026
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: Center Free-Floating Cutout Model + Thin Orbit Ring + < > + Watch Lookbook Pill */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          {/* Faint Script Watermark behind model */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 -rotate-12 select-none text-[clamp(76px,9.5vw,136px)] leading-none text-[#1c1816]/[0.045]"
            style={{
              fontFamily: '"Dancing Script", "Cormorant Garamond", cursive',
            }}
          >
            {activeLook.watermark}
          </span>

          {/* Thin Circular Ring behind lower half of model */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[56%] size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1c1816]/[0.08] sm:size-[360px] lg:size-[420px]"
          />

          {/* Top-right Zoom / Full-view button */}
          <button
            type="button"
            onClick={() => setIsZoomOpen(true)}
            aria-label="Inspect saree full view"
            className="absolute right-2 top-2 z-20 grid size-8 cursor-pointer place-items-center rounded-full border border-black/8 bg-white/90 text-[#4c4540] shadow-sm transition hover:scale-105 hover:text-[#1c1816] sm:right-12"
          >
            <Maximize2 className="size-3.5" strokeWidth={1.7} />
          </button>

          <div className="relative flex w-full max-w-[460px] items-center justify-center">
            {/* Left Arrow on ring */}
            <button
              type="button"
              onClick={() => stepLook(-1)}
              aria-label="Previous look"
              className="absolute left-1 top-[56%] z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-[#4c4540] shadow-sm transition hover:scale-105 hover:text-[#1c1816] sm:left-3"
            >
              <ChevronLeft className="size-3.5" />
            </button>

            {/* Unboxed Cutout Model Stage */}
            <div className="relative flex h-[380px] w-full max-w-[340px] items-end justify-center sm:h-[500px] sm:max-w-[400px] lg:h-[580px]">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={activeLook.id}
                  custom={direction}
                  variants={orbitCutoutVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: "50% 120%" }}
                  className="absolute inset-0 flex items-end justify-center"
                >
                  <img
                    src={activeLook.image}
                    alt={`${activeLook.titleLine1} ${activeLook.titleLine2}`}
                    className="h-full w-full object-contain object-bottom drop-shadow-[0_22px_28px_rgba(24,18,14,0.14)] select-none"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Arrow on ring */}
            <button
              type="button"
              onClick={() => stepLook(1)}
              aria-label="Next look"
              className="absolute right-2 top-[56%] z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-[#4c4540] shadow-sm transition hover:scale-105 hover:text-[#1c1816] sm:right-3"
            >
              <ChevronRight className="size-3.5" />
            </button>
          </div>

          {/* Bottom Floating "Watch lookbook" Pill overlapping saree hem */}
          <div className="relative z-20 -mt-9 flex items-center gap-3 rounded-full border border-black/8 bg-white/95 py-1.5 pl-2 pr-3 shadow-[0_12px_30px_rgba(24,20,18,0.12)] backdrop-blur-md">
            <button
              type="button"
              onClick={() => setIsPlayingTour((p) => !p)}
              className="flex cursor-pointer items-center gap-2 pr-1 text-left focus:outline-none"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#600c18] text-white transition hover:bg-[#75101f]">
                {isPlayingTour ? (
                  <Pause className="size-3 fill-white" />
                ) : (
                  <Play className="size-3 translate-x-[0.5px] fill-white" />
                )}
              </span>
              <span className="text-[11px] font-medium text-[#1c1816]">
                {isPlayingTour ? "Playing lookbook" : "Watch lookbook"}
              </span>
            </button>

            <div className="h-5 w-px bg-black/10" />

            <div className="flex items-center gap-1">
              {LOOKBOOK_ITEMS.map((look, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => selectLook(idx)}
                    aria-label={`Switch to ${look.shortLabel}`}
                    className={cn(
                      "h-7 w-6 cursor-pointer overflow-hidden rounded-[4px] border bg-[#f7f5f1] p-0.5 transition-all",
                      isActive
                        ? "border-[#600c18] ring-1 ring-[#600c18]/30"
                        : "border-transparent opacity-65 hover:opacity-100",
                    )}
                  >
                    <img
                      src={look.image}
                      alt={look.shortLabel}
                      className="h-full w-full object-contain"
                    />
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Column 3: Right Buy Panel + Right-Edge Tilted ADD TO CART Capsule */}
        <div className="relative z-10 flex flex-col text-left">
          <div className="mb-2.5 flex items-center justify-between">
            <a
              href="#new-arrivals"
              className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#756b63] transition hover:text-[#1c1816]"
            >
              <span>Shop all sarees</span>
              <ArrowRight className="size-3" />
            </a>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeLook.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5 text-[#c9961a]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-2.5 fill-[#c9961a] text-[#c9961a]"
                    />
                  ))}
                </div>
                <span className="text-[10.5px] text-[#6b625b]">
                  <strong className="font-semibold text-[#1c1816]">
                    {activeLook.rating.toFixed(1)}
                  </strong>{" "}
                  ({activeLook.reviews} Reviews)
                </span>
              </div>

              {/* Clean Uppercase Serif Title */}
              <h3 className="mt-2 font-serif text-[clamp(28px,2.8vw,38px)] font-normal uppercase leading-[1.04] tracking-[-0.01em] text-[#1c1816]">
                <span className="block">{activeLook.titleLine1}</span>
                <span className="block">{activeLook.titleLine2}</span>
              </h3>

              {/* Price */}
              <p className="mt-2 text-[19px] font-semibold tracking-tight text-[#1c1816]">
                {formatInr(activeLook.price)}
              </p>

              {/* Editorial Description */}
              <p className="mt-3 max-w-[390px] text-[12px] leading-[1.6] text-[#6a625b]">
                {activeLook.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* 4 Inline Craft Features matching screenshot */}
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-black/10 py-3.5 sm:grid-cols-4">
            <div className="flex items-center gap-2 text-left">
              <Sparkles className="size-3.5 shrink-0 text-[#5c524b]" strokeWidth={1.5} />
              <span className="text-[9.5px] leading-tight text-[#4c4540]">
                {activeLook.features[0]}
              </span>
            </div>
            <div className="flex items-center gap-2 text-left">
              <Feather className="size-3.5 shrink-0 text-[#5c524b]" strokeWidth={1.5} />
              <span className="text-[9.5px] leading-tight text-[#4c4540]">
                {activeLook.features[1]}
              </span>
            </div>
            <div className="flex items-center gap-2 text-left">
              <Sparkles className="size-3.5 shrink-0 text-[#5c524b]" strokeWidth={1.5} />
              <span className="text-[9.5px] leading-tight text-[#4c4540]">
                {activeLook.features[2]}
              </span>
            </div>
            <div className="flex items-center gap-2 text-left">
              <Heart className="size-3.5 shrink-0 text-[#5c524b]" strokeWidth={1.5} />
              <span className="text-[9.5px] leading-tight text-[#4c4540]">
                {activeLook.features[3]}
              </span>
            </div>
          </div>

          {/* Lower Split: Size / Colour / Qty on left, Tilted Capsule + 3 Action Icons on right */}
          <div className="mt-5 grid grid-cols-1 items-end gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              {/* Blouse Size Header + Size Guide */}
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6b625b]">
                  SELECT BLOUSE SIZE
                </p>
                <a
                  href="#bridal-collection"
                  className="inline-flex items-center gap-1 text-[9.5px] text-[#7a7067] transition hover:text-[#1c1816]"
                >
                  <Ruler className="size-3" />
                  <span>Size Guide</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {BLOUSE_SIZES.map((size) => {
                  const isSelected = size === selectedSize
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "grid size-9 cursor-pointer place-items-center rounded-[4px] border text-[11px] font-medium transition-all",
                        isSelected
                          ? "border-[#1c1816] bg-white/80 font-semibold text-[#1c1816]"
                          : "border-transparent bg-transparent text-[#7a7067] hover:border-black/15 hover:text-[#1c1816]",
                      )}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>

              {/* Color Swatch Tiles */}
              <div className="mt-5">
                <p className="mb-2.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#6b625b]">
                  SELECT COLOUR :{" "}
                  <span className="font-semibold text-[#1c1816]">
                    {activeColor.name}
                  </span>
                </p>
                <div className="flex items-center gap-2.5">
                  {activeLook.colors.map((color, idx) => {
                    const selected = idx === selectedColorIndex
                    return (
                      <button
                        key={color.name}
                        type="button"
                        aria-label={`Select color ${color.name}`}
                        onClick={() => handleColorClick(color.name, idx)}
                        className={cn(
                          "size-10 cursor-pointer rounded-[4px] border p-[2px] transition-all",
                          selected
                            ? "border-[#1c1816] bg-white"
                            : "border-black/15 bg-transparent opacity-85 hover:opacity-100",
                        )}
                      >
                        <span
                          className="block h-full w-full rounded-[2px]"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Minimal Quantity Stepper (- 1 +) */}
              <div className="mt-4 inline-flex items-center gap-4 text-[12px] text-[#4c4540]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="grid size-6 cursor-pointer place-items-center rounded-full transition hover:bg-black/5"
                >
                  <Minus className="size-3" />
                </button>
                <span className="min-w-[14px] text-center font-medium text-[#1c1816]">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="grid size-6 cursor-pointer place-items-center rounded-full transition hover:bg-black/5"
                >
                  <Plus className="size-3" />
                </button>
              </div>
            </div>

            {/* Right-Edge Curved Arc ADD TO CART Ribbon + Stepped Action Circles */}
            <div className="relative flex flex-col items-end pb-6 pt-1 sm:-mr-6 sm:pb-2 md:-mr-12">
              <motion.button
                type="button"
                onClick={handleAddToCart}
                disabled={status !== "idle"}
                aria-label="Add to cart"
                whileHover={{ scale: 1.025, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="group relative cursor-pointer select-none focus:outline-none"
              >
                <svg
                  viewBox="0 0 320 155"
                  className="h-[118px] w-[245px] overflow-visible drop-shadow-[0_16px_28px_rgba(96,12,24,0.28)] sm:h-[138px] sm:w-[285px]"
                >
                  <defs>
                    <path
                      id="addToCartRibbonArc"
                      d="M 48 124 A 215 215 0 0 1 286 40"
                    />
                    <path
                      id="addToCartTextArc"
                      d="M 48 125 A 215 215 0 0 1 286 41"
                    />
                  </defs>

                  {/* Curved Thick Maroon / Green Capsule Arc */}
                  <path
                    d="M 48 124 A 215 215 0 0 1 286 40"
                    fill="none"
                    stroke={status === "added" ? "#1f4d36" : "#600c18"}
                    strokeWidth="62"
                    strokeLinecap="round"
                    className="transition-colors duration-300 group-hover:stroke-[#75101f]"
                  />

                  {/* Curved Label along Arc */}
                  <text
                    fill="#ffffff"
                    fontSize="12.5"
                    fontWeight="600"
                    letterSpacing="2.6"
                    dominantBaseline="central"
                    style={{
                      fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
                    }}
                  >
                    <textPath
                      href="#addToCartTextArc"
                      startOffset="41%"
                      textAnchor="middle"
                    >
                      {status === "adding"
                        ? "ADDING..."
                        : status === "added"
                          ? "ADDED"
                          : "ADD TO CART"}
                    </textPath>
                  </text>

                  {/* Horizontal White Arrow Circle */}
                  <circle cx="278" cy="43" r="19" fill="#ffffff" />
                  {status === "added" ? (
                    <path
                      d="M 271 43 L 276 48 L 286 38"
                      fill="none"
                      stroke="#1f4d36"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M 271 43 L 285 43 M 280 38 L 285 43 L 280 48"
                      fill="none"
                      stroke="#1c1816"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              </motion.button>

              {/* Wishlist / Share / Care Info Frosted Circles Stepped Along Curve */}
              <div className="-mt-7 mr-4 flex items-center gap-5 sm:mr-7">
                <button
                  type="button"
                  onClick={() => setIsWishlisted((p) => !p)}
                  className="group flex translate-y-6 cursor-pointer flex-col items-center gap-1.5 focus:outline-none"
                >
                  <span
                    className={cn(
                      "grid size-10 place-items-center rounded-full border bg-white/65 shadow-[0_6px_16px_rgba(24,20,18,0.06)] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:bg-white",
                      isWishlisted
                        ? "border-[#b91c1c]/35 text-[#b91c1c]"
                        : "border-black/10 text-[#4c4540] group-hover:border-black/25",
                    )}
                  >
                    <Heart
                      className={cn(
                        "size-4 transition-colors",
                        isWishlisted
                          ? "fill-[#b91c1c] text-[#b91c1c]"
                          : "text-[#4c4540]",
                      )}
                      strokeWidth={1.55}
                    />
                  </span>
                  <span className="text-[8.5px] font-medium tracking-[0.02em] text-[#7a7067]">
                    Wishlist
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator
                        .share({
                          title: `${activeLook.titleLine1} ${activeLook.titleLine2}`,
                        })
                        .catch(() => {})
                    }
                  }}
                  className="group flex translate-y-1.5 cursor-pointer flex-col items-center gap-1.5 focus:outline-none"
                >
                  <span className="grid size-10 place-items-center rounded-full border border-black/10 bg-white/65 text-[#4c4540] shadow-[0_6px_16px_rgba(24,20,18,0.06)] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:border-black/25 group-hover:bg-white">
                    <Share className="size-4" strokeWidth={1.55} />
                  </span>
                  <span className="text-[8.5px] font-medium tracking-[0.02em] text-[#7a7067]">
                    Share
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  className="group flex -translate-y-3 cursor-pointer flex-col items-center gap-1.5 focus:outline-none"
                >
                  <span className="grid size-10 place-items-center rounded-full border border-black/10 bg-white/65 text-[#4c4540] shadow-[0_6px_16px_rgba(24,20,18,0.06)] backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:border-black/25 group-hover:bg-white">
                    <Info className="size-4" strokeWidth={1.55} />
                  </span>
                  <span className="text-[8.5px] font-medium tracking-[0.02em] text-[#7a7067]">
                    Care Info
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-View / Care Modal when user clicks Zoom or Care Info */}
      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-[760px] grid-cols-1 overflow-hidden rounded-2xl bg-[#f7f6f4] p-6 shadow-2xl sm:grid-cols-2 sm:gap-6"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setIsZoomOpen(false)}
                className="absolute right-4 top-4 grid size-8 cursor-pointer place-items-center rounded-full bg-white text-[#1c1816] shadow-sm"
              >
                <X className="size-4" />
              </button>

              <div className="flex h-[360px] items-center justify-center rounded-xl bg-white/80 p-4">
                <img
                  src={activeLook.image}
                  alt={activeLook.titleLine1}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-center text-left">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#600c18]">
                  ATELIER CARE & CRAFT
                </p>
                <h4 className="mt-2 font-serif text-[24px] leading-tight text-[#1c1816]">
                  {activeLook.titleLine1} {activeLook.titleLine2}
                </h4>
                <p className="mt-3 text-[12.5px] leading-relaxed text-[#5e564f]">
                  {activeLook.description}
                </p>
                <ul className="mt-4 space-y-1.5 text-[11.5px] text-[#4c4540]">
                  <li>• Dry clean only to preserve handwoven zari & resham</li>
                  <li>• Store wrapped in unbleached muslin cloth</li>
                  <li>• Includes 0.9m matching unstitched blouse fabric</li>
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
