import * as React from "react"
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react"
import {
  SareeProductCard,
  type SareeProductCardProps,
} from "@/components/ui/product-card"

const NEW_ARRIVALS: SareeProductCardProps[] = [
  {
    name: "Reva Temple Red Silk",
    subtitle: "Handwoven Silk · Temple Zari Border",
    price: 21200,
    image: "/signatures/sig-4.jpg",
    badge: "NEW",
  },
  {
    name: "Prerna Festive Silk",
    subtitle: "Silk Blend · Contrast Pallu",
    price: 12800,
    originalPrice: 16000,
    image: "/signatures/sig-6.jpg",
    badge: "-20%",
  },
  {
    name: "Nayana Coral Kanjivaram",
    subtitle: "Kanjivaram · Gold Temple Weave",
    price: 25600,
    image: "/moods/mood-3.jpg",
  },
  {
    name: "Suhana Ceremony Edit",
    subtitle: "Banarasi · Jewel-Toned Zari",
    price: 29500,
    originalPrice: 33900,
    image: "/moods/mood-4.jpg",
    badge: "BESTSELLER",
  },
  {
    name: "Devasena Wedding Silk",
    subtitle: "Pure Silk · Traditional Checks",
    price: 26300,
    image: "/moods/mood-2.jpg",
    badge: "BESTSELLER",
  },
  {
    name: "Ira Evening Banarasi",
    subtitle: "Katan Silk · Antique Zari",
    price: 23900,
    image: "/signatures/sig-5.jpg",
    badge: "NEW",
  },
]

const BEST_SELLERS: SareeProductCardProps[] = [
  {
    name: "Maya Jewel-Tone Silk",
    subtitle: "Silk Blend · Floral Meenakari",
    price: 23700,
    image: "/moods/mood-6.jpg",
    rating: 4.9,
    showRating: true,
    badge: "NEW",
  },
  {
    name: "Nila Jewel Silk",
    subtitle: "Kanjivaram · Peacock Border",
    price: 17900,
    image: "/moods/mood-1.jpg",
    rating: 4.8,
    showRating: true,
  },
  {
    name: "Devika Temple Weave",
    subtitle: "Handloom · Heritage Maroon",
    price: 24200,
    image: "/signatures/sig-2.jpg",
    rating: 4.8,
    showRating: true,
  },
  {
    name: "Noor Wedding Silk",
    subtitle: "Bridal Katan · Gold Brocade",
    price: 19500,
    image: "/signatures/sig-3.jpg",
    rating: 4.9,
    showRating: true,
    badge: "BESTSELLER",
  },
  {
    name: "Vasudha Brocade",
    subtitle: "Pure Silk · Courtyard Motif",
    price: 22400,
    image: "/signatures/sig-1.jpg",
    rating: 4.7,
    showRating: true,
    badge: "BESTSELLER",
  },
  {
    name: "Kavya Palace Silk",
    subtitle: "Heirloom · Ochre & Emerald",
    price: 26800,
    image: "/moods/mood-5.jpg",
    rating: 4.9,
    showRating: true,
  },
]

function ProductRow({
  id,
  eyebrow,
  title,
  ctaLabel,
  items,
  slideDirection,
  onQuickAdd,
}: {
  id: string
  eyebrow: string
  title: string
  ctaLabel: string
  items: SareeProductCardProps[]
  slideDirection: "left" | "right"
  onQuickAdd: (name: string) => void
}) {
  const railRef = React.useRef<HTMLDivElement>(null)
  const isPausedRef = React.useRef(false)
  const manualPauseUntilRef = React.useRef(0)
  const floatPosRef = React.useRef<number | null>(null)
  const loopItems = React.useMemo(() => [...items, ...items, ...items], [items])

  const getSetWidth = React.useCallback(() => {
    const el = railRef.current
    if (!el || el.children.length <= items.length) return 0
    const first = el.children[0] as HTMLElement
    const secondSet = el.children[items.length] as HTMLElement
    return secondSet.offsetLeft - first.offsetLeft
  }, [items.length])

  React.useEffect(() => {
    const el = railRef.current
    if (!el) return

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    const initPos = () => {
      const setWidth = getSetWidth()
      if (setWidth > 0 && floatPosRef.current === null) {
        el.scrollLeft = setWidth
        floatPosRef.current = setWidth
      }
    }

    initPos()
    window.addEventListener("resize", initPos)

    let rafId = 0
    let lastTime = performance.now()
    const speedPxPerSec = 38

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
        if (!reduceMotion && !isPausedRef.current && !manuallyPaused) {
          const delta =
            slideDirection === "left"
              ? speedPxPerSec * dt
              : -speedPxPerSec * dt
          let next = floatPosRef.current + delta

          if (next >= setWidth * 2) {
            next -= setWidth
          } else if (next < setWidth) {
            next += setWidth
          }

          floatPosRef.current = next
          el.scrollLeft = next
        } else {
          // Keep floatPos synced with manual scrolling / button clicks
          floatPosRef.current = el.scrollLeft
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", initPos)
    }
  }, [getSetWidth, slideDirection])

  const scrollRail = (direction: -1 | 1) => {
    const el = railRef.current
    if (!el) return
    const setWidth = getSetWidth()
    const step = Math.max(240, el.clientWidth * 0.45)

    manualPauseUntilRef.current = performance.now() + 900

    if (setWidth > 0) {
      if (direction === -1 && el.scrollLeft < step + 40) {
        el.scrollLeft += setWidth
        floatPosRef.current = el.scrollLeft
      } else if (
        direction === 1 &&
        el.scrollLeft > setWidth * 2 - step
      ) {
        el.scrollLeft -= setWidth
        floatPosRef.current = el.scrollLeft
      }
    }

    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    })
  }

  return (
    <div id={id} className="mx-auto max-w-[1440px] px-6 md:px-14">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8d8279]">
            {eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(28px,3.2vw,42px)] font-normal leading-none tracking-[-0.02em] text-[#1c1816]">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-1.5 sm:flex">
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
          <a
            href={`#${id}`}
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5c524b] transition hover:text-[#1c1816]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="size-3" strokeWidth={1.7} />
          </a>
        </div>
      </div>

      <div
        ref={railRef}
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
          manualPauseUntilRef.current = performance.now() + 900
          isPausedRef.current = false
        }}
        className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {loopItems.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="w-[168px] shrink-0 sm:w-[210px] md:w-[228px]"
          >
            <SareeProductCard
              {...item}
              animateOnView={false}
              onQuickAdd={onQuickAdd}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function CatalogShowcaseSection({
  onQuickAdd,
}: {
  onQuickAdd?: (name: string) => void
}) {
  const [bagCount, setBagCount] = React.useState(0)
  const [lastAdded, setLastAdded] = React.useState<string | null>(null)

  const handleQuickAdd = (name: string) => {
    if (onQuickAdd) {
      onQuickAdd(name)
      return
    }
    setBagCount((c) => c + 1)
    setLastAdded(name)
  }

  return (
    <section className="relative w-full bg-[#faf8f5] pt-14 pb-20 md:pt-20 md:pb-24">
      <div className="space-y-16 md:space-y-20">
        <ProductRow
          id="new-arrivals"
          eyebrow="FRESH FROM THE LOOM"
          title="New Arrivals"
          ctaLabel="View all new arrivals"
          items={NEW_ARRIVALS}
          slideDirection="left"
          onQuickAdd={handleQuickAdd}
        />

        <ProductRow
          id="best-sellers"
          eyebrow="CHOSEN AGAIN AND AGAIN"
          title="Best Sellers"
          ctaLabel="View all best sellers"
          items={BEST_SELLERS}
          slideDirection="right"
          onQuickAdd={handleQuickAdd}
        />
      </div>

      {!onQuickAdd && bagCount > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#181412] px-4 py-2.5 text-xs text-white shadow-xl"
        >
          <ShoppingBag className="size-3.5 text-[#e8b44c]" />
          <span>
            {lastAdded ? `${lastAdded} added` : "Updated"} · Bag ({bagCount})
          </span>
        </div>
      )}
    </section>
  )
}
