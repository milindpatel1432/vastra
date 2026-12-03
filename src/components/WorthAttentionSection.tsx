import { ArrowRight } from "lucide-react"
import {
  HoverExpandGallery,
  type AccordionOfferPanel,
} from "@/components/ui/hover-expand-gallery"

const ATTENTION_PANELS: AccordionOfferPanel[] = [
  {
    id: "archive-drops",
    index: "01",
    verticalLabel: "First Loom",
    displayWord: "NEW",
    eyebrow: "LIMITED EDITION",
    title: "First-Loom Kanjivarams",
    description:
      "Fresh off the master weavers' pit looms with pure mulberry silk and real zari.",
    ctaLabel: "Shop Drops",
    href: "#new-arrivals",
    image: "/signatures/sig-3.jpg",
    overlayTint:
      "linear-gradient(180deg, rgba(16,24,18,0.18) 0%, rgba(12,18,14,0.82) 100%)",
  },
  {
    id: "bridal-preview",
    index: "02",
    verticalLabel: "Bridal Trousseau",
    displayWord: "SILK",
    eyebrow: "PRIVATE APPOINTMENT",
    title: "The Bridal Trousseau",
    description:
      "Heirloom sindoori reds and antique gold brocades curated for wedding ceremonies.",
    ctaLabel: "Explore Bridal",
    href: "#bridal-collection",
    image: "/signatures/sig-4.jpg",
    overlayTint:
      "linear-gradient(180deg, rgba(64,10,16,0.18) 0%, rgba(28,4,8,0.84) 100%)",
  },
  {
    id: "festive-sale",
    index: "03",
    verticalLabel: "Seasonal Sale",
    displayWord: "SALE",
    eyebrow: "UP TO 25% OFF · ARCHIVE",
    title: "The Seasonal Archive Edit",
    description:
      "Select handwoven Banarasi, Organza, and Chanderi drapes at special collector pricing.",
    ctaLabel: "Shop Sale",
    href: "#seasonal-special",
    image: "/moods/mood-2.jpg",
    overlayTint:
      "linear-gradient(180deg, rgba(162,48,74,0.18) 0%, rgba(48,12,22,0.78) 100%)",
  },
  {
    id: "zari-craft",
    index: "04",
    verticalLabel: "Pure Zari",
    displayWord: "ZARI",
    eyebrow: "CERTIFIED HANDLOOM",
    title: "Antique Silver-Gold Zari",
    description:
      "Tested gold-dipped silver threads woven into jewel-toned Katan silhouettes.",
    ctaLabel: "Discover Craft",
    href: "#best-sellers",
    image: "/signatures/sig-5.jpg",
    overlayTint:
      "linear-gradient(180deg, rgba(44,24,12,0.18) 0%, rgba(20,10,6,0.82) 100%)",
  },
  {
    id: "gift-atelier",
    index: "05",
    verticalLabel: "Heirloom Gifting",
    displayWord: "GIFT",
    eyebrow: "SIGNATURE PACKAGING",
    title: "Curated Silk Gift Boxes",
    description:
      "Presented in unbleached muslin wraps and cedar-scented keepsake trunks.",
    ctaLabel: "View Gifts",
    href: "#lookbook-2026",
    image: "/moods/mood-3.jpg",
    overlayTint:
      "linear-gradient(180deg, rgba(84,48,10,0.18) 0%, rgba(28,16,4,0.82) 100%)",
  },
]

export default function WorthAttentionSection() {
  return (
    <section
      id="worth-attention"
      aria-labelledby="worth-attention-heading"
      className="w-full bg-[#faf8f5] py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        {/* Header matching video 00:32–00:34 */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 md:mb-8">
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8d8279]">
              CURRENT OFFERS
            </p>
            <h2
              id="worth-attention-heading"
              className="font-serif text-[clamp(30px,3.4vw,44px)] font-normal leading-none tracking-[-0.02em] text-[#1c1816]"
            >
              Worth your{" "}
              <span className="italic text-[#6b1d28]">attention</span>
            </h2>
          </div>

          <a
            href="#seasonal-special"
            className="inline-flex items-center gap-2 pb-1 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#7c7269] transition hover:text-[#1c1816]"
          >
            <span>VIEW ALL OFFERS</span>
            <ArrowRight className="size-3" strokeWidth={1.7} />
          </a>
        </div>

        {/* 5-Panel Expanding Accordion Strip (Default Center Panel 03 "SALE") */}
        <HoverExpandGallery panels={ATTENTION_PANELS} defaultActiveIndex={2} />
      </div>
    </section>
  )
}
