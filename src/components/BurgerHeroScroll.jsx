import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './BurgerHeroScroll.css'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 287
const CROP_SCALE = 1.08
const BITMAP_RADIUS_AHEAD = 75
const BITMAP_RADIUS_BEHIND = 45
const INITIAL_DECODE_COUNT = 60

function getFrameUrl(index) {
  const padded = String(index + 1).padStart(3, '0')
  return `/frames/frame_${padded}.webp`
}

export default function BurgerHeroScroll() {
  const containerRef = useRef(null)
  const heroRef = useRef(null)
  const canvasRef = useRef(null)
  const scrimRef = useRef(null)
  const overlayRef = useRef(null)
  const scrollHintRef = useRef(null)

  const blobsRef = useRef(new Array(TOTAL_FRAMES))
  const bitmapsRef = useRef(new Map())
  const pendingDecodesRef = useRef(new Set())
  const lastBitmapRef = useRef(null)
  const isMountedRef = useRef(true)
  const currentFloatFrameRef = useRef(0)
  const layoutRef = useRef({
    vw: 0,
    vh: 0,
    dpr: 1,
    drawWidth: 0,
    drawHeight: 0,
    offsetX: 0,
    offsetY: 0,
    sourceWidth: 1280,
    sourceHeight: 720,
  })

  const [loadProgress, setLoadProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  const updateCanvasLayout = useCallback((sourceWidth, sourceHeight) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const vw = window.innerWidth
    const vh = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const targetWidth = Math.floor(vw * dpr)
    const targetHeight = Math.floor(vh * dpr)

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth
      canvas.height = targetHeight
    }

    const iw = sourceWidth || layoutRef.current.sourceWidth
    const ih = sourceHeight || layoutRef.current.sourceHeight
    const coverScale = Math.max(vw / iw, vh / ih) * CROP_SCALE
    const drawWidth = iw * coverScale
    const drawHeight = ih * coverScale

    layoutRef.current = {
      vw,
      vh,
      dpr,
      drawWidth,
      drawHeight,
      offsetX: (vw - drawWidth) / 2,
      offsetY: (vh - drawHeight) / 2,
      sourceWidth: iw,
      sourceHeight: ih,
    }
  }, [])

  const drawFrame = useCallback((floatFrame) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true })
    if (!ctx) return

    const clamped = Math.min(TOTAL_FRAMES - 1, Math.max(0, floatFrame))
    const baseIndex = Math.floor(clamped)
    const nextIndex = Math.min(TOTAL_FRAMES - 1, baseIndex + 1)
    const frac = clamped - baseIndex

    const bitmaps = bitmapsRef.current
    let baseBitmap = bitmaps.get(baseIndex)
    const nextBitmap = bitmaps.get(nextIndex)

    if (!baseBitmap) {
      // Fallback to nearest already-decoded bitmap so there is never a blank frame
      if (nextBitmap) {
        baseBitmap = nextBitmap
      } else if (lastBitmapRef.current) {
        baseBitmap = lastBitmapRef.current
      } else {
        return
      }
    }

    lastBitmapRef.current = baseBitmap

    const layout = layoutRef.current
    if (
      layout.vw === 0 ||
      layout.sourceWidth !== baseBitmap.width ||
      layout.sourceHeight !== baseBitmap.height
    ) {
      updateCanvasLayout(baseBitmap.width, baseBitmap.height)
    }

    const { dpr, drawWidth, drawHeight, offsetX, offsetY } = layoutRef.current
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    // Snap near integer frames for maximum sharpness; cross-blend in-between for 60Hz+ fluidity
    if (frac <= 0.08 || !nextBitmap || baseIndex === nextIndex) {
      ctx.globalAlpha = 1
      ctx.drawImage(baseBitmap, offsetX, offsetY, drawWidth, drawHeight)
    } else if (frac >= 0.92) {
      ctx.globalAlpha = 1
      ctx.drawImage(nextBitmap, offsetX, offsetY, drawWidth, drawHeight)
    } else {
      ctx.globalAlpha = 1
      ctx.drawImage(baseBitmap, offsetX, offsetY, drawWidth, drawHeight)
      ctx.globalAlpha = frac
      ctx.drawImage(nextBitmap, offsetX, offsetY, drawWidth, drawHeight)
      ctx.globalAlpha = 1
    }
  }, [updateCanvasLayout])

  const ensureDecodeWindow = useCallback((centerFrame) => {
    const bitmaps = bitmapsRef.current
    const pending = pendingDecodesRef.current
    const blobs = blobsRef.current

    const minKeep = Math.max(0, centerFrame - BITMAP_RADIUS_BEHIND)
    const maxKeep = Math.min(TOTAL_FRAMES - 1, centerFrame + BITMAP_RADIUS_AHEAD)

    // Evict far-away ImageBitmaps cleanly to avoid browser GPU/RAM thrashing
    for (const [idx, bmp] of bitmaps.entries()) {
      if (idx !== 0 && (idx < minKeep - 15 || idx > maxKeep + 15)) {
        if (bmp !== lastBitmapRef.current) {
          bmp.close()
          bitmaps.delete(idx)
        }
      }
    }

    const queueDecode = (idx) => {
      if (idx < 0 || idx >= TOTAL_FRAMES) return
      if (bitmaps.has(idx) || pending.has(idx)) return
      const blob = blobs[idx]
      if (!blob) return

      pending.add(idx)
      createImageBitmap(blob)
        .then((bmp) => {
          if (!isMountedRef.current) {
            bmp.close()
            return
          }
          bitmaps.set(idx, bmp)
          if (Math.abs(idx - currentFloatFrameRef.current) <= 1.5) {
            drawFrame(currentFloatFrameRef.current)
          }
        })
        .catch(() => {})
        .finally(() => {
          pending.delete(idx)
        })
    }

    // Prioritize frames closest to the current playhead first
    queueDecode(centerFrame)
    const maxOffset = Math.max(BITMAP_RADIUS_AHEAD, BITMAP_RADIUS_BEHIND)
    for (let offset = 1; offset <= maxOffset; offset += 1) {
      if (centerFrame + offset <= maxKeep) queueDecode(centerFrame + offset)
      if (centerFrame - offset >= minKeep) queueDecode(centerFrame - offset)
    }
  }, [drawFrame])

  // Preload and decode initial frames off-thread
  useEffect(() => {
    isMountedRef.current = true
    let cancelled = false
    const controller = new AbortController()
    const bitmaps = bitmapsRef.current

    async function preloadFrames() {
      let completed = 0
      const batchSize = 24

      for (let start = 0; start < TOTAL_FRAMES; start += batchSize) {
        if (cancelled) return
        const end = Math.min(TOTAL_FRAMES, start + batchSize)
        const batch = []

        for (let i = start; i < end; i += 1) {
          batch.push(
            fetch(getFrameUrl(i), { signal: controller.signal })
              .then((res) => (res.ok ? res.blob() : null))
              .then(async (blob) => {
                if (cancelled || !blob) return
                blobsRef.current[i] = blob
                if (i < INITIAL_DECODE_COUNT || i === TOTAL_FRAMES - 1) {
                  const bmp = await createImageBitmap(blob)
                  if (cancelled) {
                    bmp.close()
                    return
                  }
                  bitmaps.set(i, bmp)
                }
              })
              .catch(() => {})
              .finally(() => {
                if (cancelled) return
                completed += 1
                setLoadProgress(Math.round((completed / TOTAL_FRAMES) * 100))
              }),
          )
        }

        await Promise.all(batch)
      }

      if (!cancelled) {
        setIsLoaded(true)
      }
    }

    preloadFrames()

    return () => {
      isMountedRef.current = false
      cancelled = true
      controller.abort()
      for (const bmp of bitmaps.values()) {
        bmp.close()
      }
      bitmaps.clear()
      lastBitmapRef.current = null
    }
  }, [])

  // Bind smooth GSAP ScrollTrigger scrub once frames are ready
  useEffect(() => {
    if (!isLoaded || !heroRef.current || !canvasRef.current) return

    const firstBmp = bitmapsRef.current.get(0)
    updateCanvasLayout(firstBmp?.width || 1280, firstBmp?.height || 720)
    currentFloatFrameRef.current = 0
    drawFrame(0)
    ensureDecodeWindow(0)

    let lastRenderedFloat = -1

    const ctx = gsap.context(() => {
      const playhead = { frame: 0 }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          pin: true,
          start: 'top top',
          end: '+=4200',
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      tl.to(
        playhead,
        {
          frame: TOTAL_FRAMES - 1,
          ease: 'none',
          duration: 1,
          onUpdate: () => {
            const floatFrame = playhead.frame
            if (Math.abs(floatFrame - lastRenderedFloat) < 0.02) return

            lastRenderedFloat = floatFrame
            currentFloatFrameRef.current = floatFrame
            ensureDecodeWindow(Math.round(floatFrame))
            drawFrame(floatFrame)
          },
        },
        0,
      )

      if (overlayRef.current) {
        tl.to(
          overlayRef.current,
          {
            opacity: 0,
            y: -28,
            ease: 'power2.out',
            duration: 0.16,
          },
          0.02,
        )
      }

      if (scrimRef.current) {
        tl.to(
          scrimRef.current,
          {
            opacity: 0,
            ease: 'power2.out',
            duration: 0.18,
          },
          0.02,
        )
      }

      if (scrollHintRef.current) {
        tl.to(
          scrollHintRef.current,
          {
            opacity: 0,
            y: 10,
            ease: 'power1.out',
            duration: 0.08,
          },
          0,
        )
      }
    }, containerRef)

    const handleResize = () => {
      updateCanvasLayout()
      drawFrame(currentFloatFrameRef.current)
      ScrollTrigger.refresh()
    }

    window.addEventListener('resize', handleResize)
    ScrollTrigger.refresh()

    return () => {
      window.removeEventListener('resize', handleResize)
      ctx.revert()
    }
  }, [isLoaded, updateCanvasLayout, drawFrame, ensureDecodeWindow])

  const scrollToCollection = () => {
    document.getElementById('six-moods')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div ref={containerRef} className="burger-hero-wrapper">
      {!isLoaded ? (
        <div className="burger-hero-loader" aria-live="polite">
          <span className="burger-hero-loader-label">
            Preparing Showroom Experience ({loadProgress}%)
          </span>
          <div className="burger-hero-loader-track">
            <div
              className="burger-hero-loader-fill"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
        </div>
      ) : (
        <section ref={heroRef} className="burger-hero-section">
          <canvas
            ref={canvasRef}
            className="burger-hero-canvas"
            aria-label="Luxury saree showroom walkthrough ending at the lounge sofa"
          />
          <div ref={scrimRef} className="burger-hero-scrim" aria-hidden="true" />
          <div ref={overlayRef} className="burger-hero-overlay">
            <span className="burger-hero-eyebrow">VASTRA · HERITAGE SILK ATELIER</span>
            <h1 className="burger-hero-title">
              Draped in{' '}
              <span className="burger-hero-title-italic">Timeless Grace</span>
            </h1>
            <p className="burger-hero-subtitle">
              Scroll through our flagship saree sanctuary to the private bridal
              lounge.
            </p>
            <button
              type="button"
              className="burger-hero-cta"
              onClick={scrollToCollection}
            >
              Explore Collection
            </button>
          </div>
          <div
            ref={scrollHintRef}
            className="burger-hero-scroll-hint"
            aria-hidden="true"
          >
            <span>Scroll to explore</span>
            <div className="burger-hero-scroll-line" />
          </div>
        </section>
      )}
    </div>
  )
}
