"use client"

import * as React from "react"
import { Check } from "lucide-react"
import footerBannerImg from "@/assets/footer-banner.jpg"

const SHOP_LINKS = [
  { label: "New arrivals", href: "#new-arrivals" },
  { label: "Silk sarees", href: "#six-moods" },
  { label: "Bridal edit", href: "#bridal-collection" },
  { label: "Best sellers", href: "#best-sellers" },
]

const EXPLORE_LINKS = [
  { label: "Our story", href: "#woven-motion" },
  { label: "Craftsmanship", href: "#latest-trends" },
  { label: "Lookbook", href: "#lookbook-2026" },
  { label: "Occasion edits", href: "#occasion-edits" },
]

const SUPPORT_LINKS = [
  { label: "Contact us", href: "#footer" },
  { label: "Shipping & delivery", href: "#footer" },
  { label: "Returns & exchanges", href: "#footer" },
  { label: "FAQs", href: "#footer" },
]

export default function FooterSection() {
  const [email, setEmail] = React.useState("")
  const [subscribed, setSubscribed] = React.useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail("")
    setTimeout(() => setSubscribed(false), 3200)
  }

  return (
    <footer
      id="footer"
      aria-label="VASTRA Brand Footer"
      className="relative w-full overflow-hidden bg-[#faf8f5] text-[#1c1816]"
    >
      {/* Top Editorial Columns */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-6 pt-10 pb-2 md:px-14 md:pt-12 md:pb-3">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_0.75fr_0.85fr_1.45fr]">
          {/* Brand Column */}
          <div className="text-left">
            <a
              href="#"
              className="inline-block font-serif text-[32px] font-medium italic leading-none tracking-[0.04em] text-[#7a1220]"
            >
              VASTRA
            </a>
            <p className="mt-3 max-w-[200px] font-serif text-[13.5px] italic leading-relaxed text-[#5c524b]">
              Handwoven silks,
              <br />
              draped for every celebration.
            </p>
          </div>

          {/* Shop Links */}
          <div className="text-left">
            <h3 className="font-serif text-[17px] font-normal italic text-[#1c1816]">
              Shop
            </h3>
            <ul className="mt-3 space-y-2 text-[12px] text-[#5c524b]">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#600c18]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div className="text-left">
            <h3 className="font-serif text-[17px] font-normal italic text-[#1c1816]">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-[12px] text-[#5c524b]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#600c18]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="text-left">
            <h3 className="font-serif text-[17px] font-normal italic text-[#1c1816]">
              Support
            </h3>
            <ul className="mt-3 space-y-2 text-[12px] text-[#5c524b]">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#600c18]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter ("Stay updated") */}
          <div className="text-left">
            <h3 className="font-serif text-[17px] font-normal italic text-[#1c1816]">
              Stay updated
            </h3>
            <p className="mt-3 max-w-[300px] text-[11.5px] leading-relaxed text-[#5c524b]">
              Subscribe for new collections, private offers and styling notes
              from the atelier.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex flex-wrap items-center gap-2 sm:flex-nowrap"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                className="h-9 min-w-[180px] flex-1 rounded-full border border-black/12 bg-white/90 px-4 text-[11.5px] text-[#1c1816] placeholder:text-[#9a8f85] focus:border-[#600c18] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#600c18] px-5 text-[10.5px] font-semibold tracking-[0.04em] text-white shadow-sm transition hover:bg-[#75101f]"
              >
                {subscribed ? (
                  <>
                    <Check className="size-3.5" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <span>Subscribe</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Panoramic Group Portrait Banner with Flowing Red Ribbon */}
      <div className="relative mt-2 w-full sm:-mt-6 md:-mt-12">
        <div className="relative w-full overflow-hidden">
          <img
            src={footerBannerImg}
            alt="Five women draped in heritage silk sarees on sunlit palace steps with a flowing crimson ribbon"
            className="block h-[220px] w-full object-cover object-center sm:h-[280px] md:h-[330px] lg:h-[370px]"
          />

          {/* Seamless top fade into #faf8f5 background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#faf8f5] via-[#faf8f5]/75 to-transparent sm:h-16"
          />

          {/* Subtle bottom contrast wash for copyright legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent sm:h-24"
          />

          {/* Bottom Copyright & Social Row */}
          <div className="absolute inset-x-0 bottom-0 z-10">
            <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-2.5 px-6 py-3.5 text-[10px] text-white/90 sm:flex-row sm:items-center sm:gap-4 sm:py-4 sm:text-[10.5px] md:px-14">
              <div className="flex flex-wrap items-center gap-5">
                <span>© 2026 VASTRA. All rights reserved.</span>

                {/* Social Icons */}
                <div className="flex items-center gap-3 text-white/85">
                  <a
                    href="#footer"
                    aria-label="Instagram"
                    className="grid size-6 place-items-center rounded-full border border-white/25 bg-black/20 transition hover:border-white hover:bg-white/15"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="size-3"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                    </svg>
                  </a>

                  <a
                    href="#footer"
                    aria-label="Pinterest"
                    className="grid size-6 place-items-center rounded-full border border-white/25 bg-black/20 transition hover:border-white hover:bg-white/15"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="size-3"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M9.5 18L11.5 10.5M10.5 13.5C11.3 14.5 13 14.5 14 13.5C15.2 12.2 15 9.8 13.5 8.8C11.8 7.8 9.2 8.8 8.8 11" />
                    </svg>
                  </a>

                  <a
                    href="#footer"
                    aria-label="Facebook"
                    className="grid size-6 place-items-center rounded-full border border-white/25 bg-black/20 transition hover:border-white hover:bg-white/15"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="size-3"
                    >
                      <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>

                  <a
                    href="#footer"
                    aria-label="YouTube"
                    className="grid size-6 place-items-center rounded-full border border-white/25 bg-black/20 transition hover:border-white hover:bg-white/15"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="size-3"
                    >
                      <rect x="2" y="5" width="20" height="14" rx="4" />
                      <polygon
                        points="10,9 16,12 10,15"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-5 text-white/85">
                <a href="#footer" className="transition hover:text-white">
                  Terms &amp; Conditions
                </a>
                <a href="#footer" className="transition hover:text-white">
                  Privacy Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
