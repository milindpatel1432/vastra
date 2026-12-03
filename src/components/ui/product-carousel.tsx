"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Check, ChevronLeft, ChevronRight, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

// Adapted from 21st.dev ravikatiyar162/product-carousel (id: 8297)
export interface CarouselProduct {
  id: string | number
  name: string
  subtitle: string
  price: number
  originalPrice?: number
  imageUrl: string
  ctaLabel?: string
}

interface CarouselProductCardProps {
  product: CarouselProduct
  onAddToCart?: (product: CarouselProduct) => void
}

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`
}

const CarouselProductCard: React.FC<CarouselProductCardProps> = ({
  product,
  onAddToCart,
}) => {
  const [status, setStatus] = React.useState<"idle" | "adding" | "added">(
    "idle",
  )

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (status !== "idle") return
    setStatus("adding")
    setTimeout(() => {
      setStatus("added")
      onAddToCart?.(product)
      setTimeout(() => setStatus("idle"), 1700)
    }, 400)
  }

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full w-[184px] flex-shrink-0 flex-col bg-white p-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.28)] sm:w-[220px] md:w-[234px]"
    >
      <div className="relative aspect-[3/3.8] w-full overflow-hidden bg-[#f2ede6]">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between pt-3 pb-0.5 text-left">
        <div>
          <h3 className="line-clamp-1 font-serif text-[14.5px] font-normal leading-snug text-[#181412]">
            {product.name}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-[10.5px] text-[#7a6f66]">
            {product.subtitle}
          </p>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-[12.5px] font-semibold text-[#181412]">
              {formatInr(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-[10.5px] text-[#9b9188] line-through">
                {formatInr(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={handleAdd}
          disabled={status !== "idle"}
          className={cn(
            "mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors",
            status === "added"
              ? "bg-[#1f4d36]"
              : "bg-[#c99318] hover:bg-[#b58212]",
          )}
        >
          {status === "adding" ? (
            <>
              <Loader2 className="size-3 animate-spin" />
              <span>Adding...</span>
            </>
          ) : status === "added" ? (
            <>
              <Check className="size-3" />
              <span>Added</span>
            </>
          ) : (
            <span>{product.ctaLabel || "ADD TO CART"}</span>
          )}
        </motion.button>
      </div>
    </motion.article>
  )
}

export interface ProductCarouselProps {
  title: React.ReactNode
  products: CarouselProduct[]
  viewAllHref?: string
  viewAllLabel?: string
  autoSlide?: boolean
  speedPxPerSec?: number
  onAddToCart?: (product: CarouselProduct) => void
  onActiveIndexChange?: (index: number) => void
  className?: string
}

export const ProductCarousel = React.forwardRef<
  HTMLDivElement,
  ProductCarouselProps
>(
  (
    {
      title,
      products,
      viewAllHref = "#bridal-collection",
      viewAllLabel = "View All",
      autoSlide = true,
      speedPxPerSec = 34,
      onAddToCart,
      onActiveIndexChange,
      className,
    },
    ref,
  ) => {
    const scrollContainerRef = React.useRef<HTMLDivElement>(null)
    const isPausedRef = React.useRef(false)
    const manualPauseUntilRef = React.useRef(0)
    const floatPosRef = React.useRef<number | null>(null)
    const lastActiveIndexRef = React.useRef<number>(0)

    const loopProducts = React.useMemo(
      () => [...products, ...products, ...products],
      [products],
    )

    const getSetWidth = React.useCallback(() => {
      const el = scrollContainerRef.current
      if (!el || el.children.length <= products.length) return 0
      const first = el.children[0] as HTMLElement
      const secondSet = el.children[products.length] as HTMLElement
      return secondSet.offsetLeft - first.offsetLeft
    }, [products.length])

    const syncActiveIndex = React.useCallback(
      (scrollLeft: number, setWidth: number) => {
        const el = scrollContainerRef.current
        if (!el || setWidth <= 0 || products.length === 0 || el.children.length < 2) {
          return
        }
        const first = el.children[0] as HTMLElement
        const second = el.children[1] as HTMLElement
        const cardStep = second.offsetLeft - first.offsetLeft
        if (cardStep <= 0) return

        const offsetWithinSet =
          (((scrollLeft - setWidth) % setWidth) + setWidth) % setWidth
        const nextIndex =
          Math.floor((offsetWithinSet + cardStep * 0.35) / cardStep) %
          products.length

        if (nextIndex !== lastActiveIndexRef.current) {
          lastActiveIndexRef.current = nextIndex
          onActiveIndexChange?.(nextIndex)
        }
      },
      [onActiveIndexChange, products.length],
    )

    React.useEffect(() => {
      const el = scrollContainerRef.current
      if (!el) return

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches

      const initPos = () => {
        const setWidth = getSetWidth()
        if (setWidth > 0 && floatPosRef.current === null) {
          el.scrollLeft = setWidth
          floatPosRef.current = setWidth
          syncActiveIndex(setWidth, setWidth)
        }
      }

      initPos()
      window.addEventListener("resize", initPos)

      let rafId = 0
      let lastTime = performance.now()

      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - lastTime) / 1000)
        lastTime = now

        const setWidth = getSetWidth()
        if (setWidth > 0) {
          if (floatPosRef.current === null) {
            el.scrollLeft = setWidth
            floatPosRef.current = setWidth
          }

          const manuallyPaused = now < manualPauseUntilRef.current
          if (
            autoSlide &&
            !reduceMotion &&
            !isPausedRef.current &&
            !manuallyPaused
          ) {
            let next = floatPosRef.current + speedPxPerSec * dt
            if (next >= setWidth * 2) {
              next -= setWidth
            } else if (next < setWidth) {
              next += setWidth
            }
            floatPosRef.current = next
            el.scrollLeft = next
            syncActiveIndex(next, setWidth)
          } else {
            floatPosRef.current = el.scrollLeft
            syncActiveIndex(el.scrollLeft, setWidth)
          }
        }

        rafId = requestAnimationFrame(tick)
      }

      rafId = requestAnimationFrame(tick)
      return () => {
        cancelAnimationFrame(rafId)
        window.removeEventListener("resize", initPos)
      }
    }, [autoSlide, getSetWidth, speedPxPerSec, syncActiveIndex])

    const handleScroll = (direction: "left" | "right") => {
      const el = scrollContainerRef.current
      if (!el) return
      const setWidth = getSetWidth()
      const step = Math.max(240, el.clientWidth * 0.55)

      manualPauseUntilRef.current = performance.now() + 1000

      if (setWidth > 0) {
        if (direction === "left" && el.scrollLeft < step + 40) {
          el.scrollLeft += setWidth
          floatPosRef.current = el.scrollLeft
        } else if (
          direction === "right" &&
          el.scrollLeft > setWidth * 2 - step
        ) {
          el.scrollLeft -= setWidth
          floatPosRef.current = el.scrollLeft
        }
      }

      el.scrollBy({
        left: direction === "left" ? -step : step,
        behavior: "smooth",
      })
    }

    return (
      <div className={cn("relative w-full min-w-0", className)} ref={ref}>
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-[clamp(28px,3.2vw,42px)] font-normal leading-none tracking-[-0.02em] text-white">
            {title}
          </h2>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label="Scroll bridal collection left"
                className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-white/45 hover:bg-white/15"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label="Scroll bridal collection right"
                className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-white/45 hover:bg-white/15"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>

            {viewAllLabel && (
              <a
                href={viewAllHref}
                className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 transition hover:text-white sm:inline-block"
              >
                {viewAllLabel}
              </a>
            )}
          </div>
        </div>

        {/* Horizontal Product Slider */}
        <div
          ref={scrollContainerRef}
          onMouseEnter={() => {
            isPausedRef.current = true
          }}
          onMouseLeave={() => {
            isPausedRef.current = false
          }}
          onTouchStart={() => {
            isPausedRef.current = true
          }}
          onTouchEnd={() => {
            manualPauseUntilRef.current = performance.now() + 1000
            isPausedRef.current = false
          }}
          className="flex gap-3.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {loopProducts.map((product, idx) => (
            <CarouselProductCard
              key={`${product.id}-${idx}`}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    )
  },
)

ProductCarousel.displayName = "ProductCarousel"
