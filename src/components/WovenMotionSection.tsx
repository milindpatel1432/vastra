"use client"

import * as React from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight, Pause, Play, Sparkles, X } from "lucide-react"
import {
  HeroCarousel,
  type HeroCarouselItem,
} from "@/components/ui/hero-carousel"

gsap.registerPlugin(ScrollTrigger)

const MOTION_STORIES: HeroCarouselItem[] = [
  {
    id: "fireside-light",
    title: "Fireside\nLight",
    image: "/signatures/sig-4.jpg",
    credit: "BY VASTRA SILK ATELIER.",
    meta: ["SINDOORI KATAN", "PURE GOLD ZARI", "240 HRS"],
    accent: "#6e101c",
  },
  {
    id: "courtyard-air",
    title: "Courtyard\nAir",
    image: "/moods/mood-2.jpg",
    credit: "BY BANARASI LOOM GUILD.",
    meta: ["PASTEL BROCADE", "JASMINE EDIT", "180 HRS"],
    accent: "#7a162b",
  },
  {
    id: "wedding-circle",
    title: "Wedding\nCircle",
    image: "/moods/mood-6.jpg",
    credit: "BY KANCHIPURAM HOUSE.",
    meta: ["ROYAL KANJIVARAM", "BRIDAL HALDI", "260 HRS"],
    accent: "#5e1120",
  },
  {
    id: "temple-steps",
    title: "Temple\nSteps",
    image: "/moods/mood-4.jpg",
    credit: "BY ARCHWAY COLLECTIVE.",
    meta: ["MAGENTA KATAN", "TEMPLE BORDER", "210 HRS"],
    accent: "#5c1230",
  },
  {
    id: "palace-dusk",
    title: "Palace\nDusk",
    image: "/moods/mood-5.jpg",
    credit: "BY ROYAL ATELIER.",
    meta: ["HEIRLOOM PATOLA", "OCHRE & WINE", "220 HRS"],
    accent: "#4e141a",
  },
  {
    id: "emerald-garbh",
    title: "Emerald\nSanctum",
    image: "/signatures/sig-3.jpg",
    credit: "BY VASTRA SILK ATELIER.",
    meta: ["PURE MULBERRY", "ZARI PALLU", "250 HRS"],
    accent: "#1c4a38",
  },
]

export default function WovenMotionSection() {
  const stageRef = React.useRef<HTMLDivElement>(null)
  const lastStepRef = React.useRef(0)

  const [activeIndex, setActiveIndex] = React.useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(false)
  const [isReelOpen, setIsReelOpen] = React.useState(false)

  const currentStory = MOTION_STORIES[activeIndex] ?? MOTION_STORIES[0]

  // Pin full-screen 100dvh stage and step through all 6 images on scroll, then release cleanly
  React.useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: stageEl,
        pin: true,
        start: "top top",
        end: () => `+=${Math.round(window.innerHeight * 3.6)}`,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onUpdate: (self) => {
          const total = MOTION_STORIES.length
          const nextStep = Math.min(
            total - 1,
            Math.max(0, Math.floor(self.progress * total * 0.999)),
          )
          if (nextStep !== lastStepRef.current) {
            lastStepRef.current = nextStep
            setActiveIndex(nextStep)
          }
        },
      })
    }, stageRef)

    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener("load", onLoad)

    return () => {
      window.removeEventListener("load", onLoad)
      ctx.revert()
    }
  }, [])

  const handleManualIndexChange = React.useCallback((nextIdx: number) => {
    lastStepRef.current = nextIdx
    setActiveIndex(nextIdx)
  }, [])

  return (
    <section
      id="woven-motion"
      aria-labelledby="woven-motion-heading"
      className="relative w-full bg-[#0b0b0b]"
    >
      {/* Full-Screen Pinned Stage (100dvh) */}
      <div
        ref={stageRef}
        className="relative h-[100dvh] w-full overflow-hidden"
      >
        {/* Top Overlay Header + Controls floating cleanly inside full-screen stage */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-start justify-between gap-4 px-4 pt-5 sm:px-8 sm:pt-7 md:px-12">
          <div className="pointer-events-auto text-left">
            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#e8b44c]">
              THE STORY
            </p>
            <h2
              id="woven-motion-heading"
              className="font-serif text-[clamp(22px,2.4vw,34px)] font-normal leading-none tracking-[-0.02em] text-white drop-shadow-sm"
            >
              Woven silks,{" "}
              <span className="italic text-[#f3d49b]">in motion</span>
            </h2>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAutoPlaying((p) => !p)}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/30 px-3.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition hover:border-white/55 hover:bg-black/45"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="size-2.5 fill-white" />
                  <span>PAUSE</span>
                </>
              ) : (
                <>
                  <Play className="size-2.5 fill-white" />
                  <span>PLAY</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsReelOpen(true)}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#24060b] shadow-md transition hover:bg-[#f4ece0]"
            >
              <Play className="size-2.5 fill-[#24060b]" />
              <span>SHOW REEL</span>
            </button>
          </div>
        </div>

        {/* Full-Screen 21st.dev crafterui/hero-carousel */}
        <HeroCarousel
          items={MOTION_STORIES}
          index={activeIndex}
          onIndexChange={handleManualIndexChange}
          autoplay={isAutoPlaying}
          autoplayDelay={3800}
          captureWheel={false}
          className="h-full w-full"
        />

        {/* Bottom-Right Subtle Scroll Cue */}
        <div className="pointer-events-none absolute right-5 bottom-4 z-20 hidden items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.18em] text-white/75 sm:flex md:right-8">
          <span>
            {activeIndex === MOTION_STORIES.length - 1
              ? "06 / 06 · Scroll to continue"
              : `Scroll to explore (${activeIndex + 1} / ${MOTION_STORIES.length})`}
          </span>
        </div>
      </div>

      {/* Cinema Reel Modal ("SHOW REEL") */}
      <AnimatePresence>
        {isReelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsReelOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[920px] overflow-hidden rounded-xl border border-white/15 bg-[#1b0408] p-5 text-white shadow-2xl sm:p-7"
            >
              <button
                type="button"
                aria-label="Close reel"
                onClick={() => setIsReelOpen(false)}
                className="absolute right-4 top-4 z-20 grid size-9 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
              >
                <X className="size-4" />
              </button>

              <div className="mb-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e8b44c]">
                <Sparkles className="size-3.5" />
                <span>ATELIER FILM REEL · WOVEN SILKS IN MOTION</span>
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentStory.id}
                    src={currentStory.image}
                    alt={currentStory.title.replace(/\n/g, " ")}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.0, ease: "easeOut" }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute inset-x-6 bottom-5 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#e8b44c]">
                      {currentStory.meta?.join(" · ")}
                    </p>
                    <h4 className="font-serif text-[28px] leading-none text-white sm:text-[36px]">
                      {currentStory.title.replace(/\n/g, " ")}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleManualIndexChange(
                          (activeIndex - 1 + MOTION_STORIES.length) %
                            MOTION_STORIES.length,
                        )
                      }
                      className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:bg-white/20"
                    >
                      <ArrowLeft className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleManualIndexChange(
                          (activeIndex + 1) % MOTION_STORIES.length,
                        )
                      }
                      className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/25 bg-black/40 text-white hover:bg-white/20"
                    >
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
