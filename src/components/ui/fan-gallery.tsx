"use client"

import * as React from "react"
import {
  motion,
  useInView,
  useReducedMotion,
  useMotionValue,
  useTransform,
  useAnimationFrame,
  animate,
  type MotionValue,
} from "motion/react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export interface FanCard {
  src: string
  label: string
  tags: string[]
  eyebrow?: string
  price?: string
}

export interface FanGalleryProps {
  eyebrow?: React.ReactNode
  title?: React.ReactNode
  action?: React.ReactNode
  cards: FanCard[]
  /** continuous glide speed in cards per second (0 to pause auto-glide) */
  speed?: number
  className?: string
}

const ease = [0.42, 0, 0, 1] as const

/** signed distance from the centre, wrapped so the loop has no seam */
function wrapDist(i: number, pos: number, n: number) {
  let d = (((i - pos) % n) + n) % n
  if (d > n / 2) d -= n
  return d
}

function Card({
  card,
  index,
  n,
  pos,
  step,
  radius,
}: {
  card: FanCard
  index: number
  n: number
  pos: MotionValue<number>
  step: number
  radius: number
}) {
  const rotate = useTransform(pos, (p) => wrapDist(index, p, n) * step)
  const opacity = useTransform(pos, (p) => {
    const a = Math.abs(wrapDist(index, p, n))
    return a <= 3.1 ? 1 : Math.max(0, 1 - (a - 3.1) * 1.4)
  })
  const zIndex = useTransform(pos, (p) =>
    Math.round(30 - Math.abs(wrapDist(index, p, n)) * 4),
  )

  return (
    <motion.div
      className="absolute left-1/2 top-0 h-[var(--ch)] w-[var(--cw)] -ml-[calc(var(--cw)/2)] overflow-hidden rounded-[2px] bg-[#eceae4] shadow-[0_18px_36px_rgba(20,16,12,0.14)]"
      style={{ rotate, opacity, zIndex, transformOrigin: `50% ${radius}px` }}
      data-fan-index={index}
    >
      <img
        src={card.src}
        alt={card.label}
        draggable={false}
        className="pointer-events-none h-full w-full select-none object-cover object-top"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/48 to-transparent px-4 pb-3.5 pt-16 text-left">
        {card.eyebrow && (
          <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75">
            {card.eyebrow}
          </p>
        )}
        <p className="font-serif text-[17px] leading-[1.15] text-white">
          {card.label}
        </p>
        {card.price && (
          <p className="mt-1 text-[11px] font-semibold tracking-[0.04em] text-[#e8b44c]">
            {card.price}
          </p>
        )}
      </div>
    </motion.div>
  )
}

export function FanGallery({
  eyebrow,
  title = (
    <>
      Woven to Be <span className="italic text-[#c9961a]">Remembered</span>
    </>
  ),
  action,
  cards,
  speed = 0.28,
  className,
}: FanGalleryProps) {
  const n = cards.length
  const start = Math.floor(n / 2)
  const pos = useMotionValue(start)
  const [hold, setHold] = React.useState(false)
  const dragging = React.useRef<{ x: number; p: number; moved: boolean } | null>(
    null,
  )
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.25 })
  const reduce = useReducedMotion()

  // Wide, gentle full-bleed arc geometry matching 6 visible side-by-side cards
  const [geo, setGeo] = React.useState({
    cw: 245,
    ch: 326,
    step: 6.2,
    radius: 2500,
    h: 440,
  })

  React.useEffect(() => {
    const fit = () => {
      const vw = window.innerWidth
      if (vw < 640) {
        const cw = Math.round(vw * 0.56)
        const ch = Math.round(cw * 1.32)
        const radius = 1200
        const step = 11.5
        setGeo({ cw, ch, step, radius, h: ch + 70 })
        return
      }
      if (vw < 1024) {
        const cw = Math.round(vw / 3.6)
        const ch = Math.round(cw * 1.32)
        const radius = 1900
        const step = 8.4
        setGeo({ cw, ch, step, radius, h: ch + 110 })
        return
      }
      const span = Math.min(vw, 1760)
      const cw = Math.round(span / 5.75)
      const ch = Math.round(cw * 1.32)
      const radius = Math.round(span * 1.78)
      const gapPx = Math.max(16, Math.round(span * 0.012))
      const stepRad = Math.asin((cw + gapPx) / radius)
      const step = Number(((stepRad * 180) / Math.PI).toFixed(2))
      const edgeDrop = radius * (1 - Math.cos(stepRad * 2.5))
      setGeo({
        cw,
        ch,
        step,
        radius,
        h: Math.round(ch + edgeDrop + 28),
      })
    }
    fit()
    window.addEventListener("resize", fit)
    return () => window.removeEventListener("resize", fit)
  }, [])

  // Smooth continuous arc glide when visible and not hovered/dragged
  useAnimationFrame((_, delta) => {
    if (!speed || hold || !inView || reduce || dragging.current) return
    pos.set(pos.get() + (speed * delta) / 1000)
  })

  const goTo = React.useCallback(
    (to: number) => {
      animate(pos, to, { duration: 0.75, ease })
    },
    [pos],
  )

  const pick = (i: number) => {
    const cur = pos.get()
    goTo(cur + wrapDist(i, cur, n))
  }

  // Drag the whole arc
  const pxPerCard = geo.radius * Math.sin((geo.step * Math.PI) / 180)
  const onPointerDown = (e: React.PointerEvent) => {
    pos.stop()
    dragging.current = { x: e.clientX, p: pos.get(), moved: false }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragging.current
    if (!d) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 4) d.moved = true
    pos.set(d.p - dx / pxPerCard)
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const d = dragging.current
    if (!d) return
    if (d.moved) {
      const dx = e.clientX - d.x
      let to = Math.round(pos.get())
      if (to === Math.round(d.p) && Math.abs(dx) > 30) to += dx < 0 ? 1 : -1
      goTo(to)
    } else {
      const hit = document
        .elementsFromPoint(e.clientX, e.clientY)
        .find(
          (el) =>
            el instanceof HTMLElement && el.dataset.fanIndex !== undefined,
        ) as HTMLElement | undefined
      if (hit) pick(Number(hit.dataset.fanIndex))
    }
    dragging.current = null
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goTo(Math.round(pos.get()) + 1)
    if (e.key === "ArrowLeft") goTo(Math.round(pos.get()) - 1)
  }

  const style = {
    "--cw": `${geo.cw}px`,
    "--ch": `${geo.ch}px`,
  } as React.CSSProperties

  return (
    <section
      ref={ref}
      className={cn(
        "w-full overflow-hidden bg-[#f8f6f2] pt-20 pb-16 md:pt-24 md:pb-20",
        className,
      )}
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-6 md:px-14">
        <div>
          {eyebrow && (
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9b2c2c]">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.06] tracking-[-0.02em] text-[#181412]">
            {title}
          </h2>
        </div>
        {action && <div className="pb-1.5">{action}</div>}
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Woven Signatures Gallery"
        onKeyDown={onKeyDown}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)}
        onPointerLeave={() => setHold(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative mx-auto mt-12 w-full cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing md:mt-14"
        style={{ ...style, height: geo.h }}
      >
        {cards.map((c, i) => (
          <Card
            key={`${c.src}-${i}`}
            card={c}
            index={i}
            n={n}
            pos={pos}
            step={geo.step}
            radius={geo.radius}
          />
        ))}
      </div>
    </section>
  )
}

export default FanGallery
