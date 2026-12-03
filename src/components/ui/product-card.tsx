"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Check, Heart, Loader2, ShoppingBag, Star } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SareeProductCardProps {
  name: string
  subtitle: string
  price: number
  originalPrice?: number
  image: string
  badge?: "NEW" | "BESTSELLER" | string
  rating?: number
  showRating?: boolean
  onQuickAdd?: (name: string) => void
  animateOnView?: boolean
  className?: string
}

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`
}

export function SareeProductCard({
  name,
  subtitle,
  price,
  originalPrice,
  image,
  badge,
  rating,
  showRating = false,
  onQuickAdd,
  animateOnView = true,
  className,
}: SareeProductCardProps) {
  const [isWishlisted, setIsWishlisted] = React.useState(false)
  const [status, setStatus] = React.useState<"idle" | "adding" | "added">("idle")

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (status !== "idle") return
    setStatus("adding")
    setTimeout(() => {
      setStatus("added")
      onQuickAdd?.(name)
      setTimeout(() => setStatus("idle"), 1800)
    }, 500)
  }

  const badgeTone =
    badge?.startsWith("-")
      ? "bg-[#b91c1c] text-white"
      : badge === "BESTSELLER"
        ? "bg-[#c9961a] text-white"
        : "bg-[#181412] text-white"

  return (
    <motion.article
      initial={animateOnView ? { opacity: 0, y: 18 } : false}
      whileInView={animateOnView ? { opacity: 1, y: 0 } : undefined}
      viewport={animateOnView ? { once: true, amount: 0.2 } : undefined}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group flex flex-col text-left select-none", className)}
    >
      {/* Image Well */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-[#ece8e1]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Top-left Status / Discount Badge */}
        {badge && (
          <span
            className={cn(
              "absolute left-2.5 top-2.5 rounded-[2px] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em]",
              badgeTone,
            )}
          >
            {badge}
          </span>
        )}

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          aria-label={isWishlisted ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
          onClick={(e) => {
            e.stopPropagation()
            setIsWishlisted((prev) => !prev)
          }}
          className="absolute right-2.5 top-2.5 grid size-7 cursor-pointer place-items-center rounded-full bg-white/90 text-[#181412] shadow-sm backdrop-blur-sm transition hover:scale-105 hover:bg-white"
        >
          <Heart
            className={cn(
              "size-3.5 transition-colors",
              isWishlisted ? "fill-[#b91c1c] text-[#b91c1c]" : "text-[#4a433e]",
            )}
            strokeWidth={1.7}
          />
        </button>

        {/* Bottom Quick Add Pill */}
        <div className="absolute inset-x-2.5 bottom-2.5 translate-y-1.5 opacity-0 transition-all duration-250 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={status !== "idle"}
            className={cn(
              "flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[3px] py-2 text-[10px] font-semibold uppercase tracking-[0.16em] shadow-md backdrop-blur-md transition",
              status === "added"
                ? "bg-[#1f4d36] text-white"
                : "bg-[#181412]/90 text-white hover:bg-[#181412]",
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
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="size-3" />
                <span>Quick Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-3 flex flex-col gap-1">
        {showRating && typeof rating === "number" && (
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5 text-[#c9961a]">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="size-2.5 fill-[#c9961a] text-[#c9961a]"
                />
              ))}
            </div>
            <span className="text-[10px] font-medium text-[#756b63]">
              {rating.toFixed(1)}
            </span>
          </div>
        )}

        <h3 className="line-clamp-1 font-serif text-[15px] font-normal leading-snug text-[#1c1816]">
          {name}
        </h3>

        <p className="line-clamp-1 text-[11px] text-[#7c7269]">{subtitle}</p>

        <div className="mt-0.5 flex items-baseline gap-2">
          <span className="text-[12px] font-semibold text-[#1c1816]">
            {formatInr(price)}
          </span>
          {originalPrice && originalPrice > price && (
            <span className="text-[11px] text-[#9b9188] line-through">
              {formatInr(originalPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
