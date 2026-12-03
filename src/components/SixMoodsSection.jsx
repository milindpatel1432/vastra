import { useCallback, useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './SixMoodsSection.css'

gsap.registerPlugin(ScrollTrigger)

const MOODS = [
  {
    id: 'dawn',
    label: 'Morning Serenity',
    image: '/moods/mood-1.jpg',
    alt: 'Two women seated in turquoise and royal indigo Kanjeevaram silk sarees',
  },
  {
    id: 'courtyard',
    label: 'Festive Courtyard',
    image: '/moods/mood-2.jpg',
    alt: 'Women in pastel gold and rani pink Banarasi sarees by jasmine garlands',
  },
  {
    id: 'golden',
    label: 'Golden Hour',
    image: '/moods/mood-3.jpg',
    alt: 'Women draped in sunlit saffron and turmeric gold silk sarees',
  },
  {
    id: 'soiree',
    label: 'Evening Soirée',
    image: '/moods/mood-4.jpg',
    alt: 'Women in magenta and cobalt silk sarees inside a sandstone archway',
  },
  {
    id: 'heritage',
    label: 'Royal Heritage',
    image: '/moods/mood-5.jpg',
    alt: 'Women in wine maroon, emerald, and ochre silk sarees in a palace hall',
  },
  {
    id: 'bridal',
    label: 'Bridal Haldi',
    image: '/moods/mood-6.jpg',
    alt: 'Women in royal blue and vermilion bridal sarees surrounded by flower petals',
  },
]

export default function SixMoodsSection() {
  const sectionRef = useRef(null)
  const railRef = useRef(null)
  const isPausedRef = useRef(false)
  const manualPauseUntilRef = useRef(0)
  const floatPosRef = useRef(null)
  const loopMoods = useMemo(() => [...MOODS, ...MOODS, ...MOODS], [])

  const getSetWidth = useCallback(() => {
    const el = railRef.current
    if (!el || el.children.length <= MOODS.length) return 0
    const first = el.children[0]
    const secondSet = el.children[MOODS.length]
    return secondSet.offsetLeft - first.offsetLeft
  }, [])

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.six-moods-header-item', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('.six-moods-rail', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.six-moods-rail',
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const el = railRef.current
    if (!el) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const initPos = () => {
      const setWidth = getSetWidth()
      if (setWidth > 0 && floatPosRef.current === null) {
        el.scrollLeft = setWidth
        floatPosRef.current = setWidth
      }
    }

    initPos()
    window.addEventListener('resize', initPos)

    let rafId = 0
    let lastTime = performance.now()
    const speedPxPerSec = 32

    const tick = (now) => {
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
          let next = floatPosRef.current + speedPxPerSec * dt
          if (next >= setWidth * 2) {
            next -= setWidth
          } else if (next < setWidth) {
            next += setWidth
          }
          floatPosRef.current = next
          el.scrollLeft = next
        } else {
          floatPosRef.current = el.scrollLeft
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', initPos)
    }
  }, [getSetWidth])

  return (
    <section
      id="six-moods"
      ref={sectionRef}
      className="six-moods-section"
      aria-labelledby="six-moods-heading"
    >
      <div className="six-moods-container">
        <header className="six-moods-header">
          <div className="six-moods-title-block six-moods-header-item">
            <span className="six-moods-eyebrow">THE SILK EDIT</span>
            <div className="six-moods-title-row">
              <h2 id="six-moods-heading" className="six-moods-heading">
                SIX MOODS.
              </h2>
              <span className="six-moods-script">one heritage</span>
            </div>
          </div>

          <p className="six-moods-description six-moods-header-item">
            Six curated handloom moods woven for every chapter — from serene
            morning rituals to luminous bridal celebrations.
          </p>
        </header>

        <div
          ref={railRef}
          className="six-moods-rail"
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
        >
          {loopMoods.map((mood, idx) => (
            <figure key={`${mood.id}-${idx}`} className="six-moods-card">
              <div className="six-moods-arch">
                <img
                  src={mood.image}
                  alt={mood.alt}
                  className="six-moods-img"
                  loading="eager"
                />
              </div>
              <figcaption className="six-moods-caption">
                {mood.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
