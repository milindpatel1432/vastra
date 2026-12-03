import { ArrowRight } from "lucide-react"
import { FanGallery, type FanCard } from "@/components/ui/fan-gallery"

const SIGNATURE_SAREES: FanCard[] = [
  {
    src: "/moods/mood-4.jpg",
    eyebrow: "ROYAL ARCHWAY · EVENING SILK",
    label: "Meera Magenta Katan",
    price: "₹54,000",
    tags: ["Katan Silk", "Evening Edit"],
  },
  {
    src: "/signatures/sig-1.jpg",
    eyebrow: "SOFT SILK · COURTYARD ARCHIVE",
    label: "Leela Courtyard Silk",
    price: "₹46,500",
    tags: ["Chanderi Silk", "Daylight Edit"],
  },
  {
    src: "/signatures/sig-2.jpg",
    eyebrow: "YEOLA PAITHANI · PEACOCK ZARI",
    label: "Tara Peacock Paithani",
    price: "₹64,000",
    tags: ["Paithani Weave", "Festive"],
  },
  {
    src: "/signatures/sig-3.jpg",
    eyebrow: "PURE SILK · TEMPLE ZARI",
    label: "Aarunya Emerald Kanjivaram",
    price: "₹78,500",
    tags: ["Kanjivaram", "Bridal Signature"],
  },
  {
    src: "/signatures/sig-4.jpg",
    eyebrow: "SACRED WEAVE · SINDOORI",
    label: "Ruhani Temple Silk",
    price: "₹58,000",
    tags: ["Temple Border", "Ceremonial"],
  },
  {
    src: "/signatures/sig-5.jpg",
    eyebrow: "KATAN BANARASI · GOLD ZARI",
    label: "Saanjh Maroon Banarasi",
    price: "₹69,000",
    tags: ["Banarasi Katan", "Evening"],
  },
  {
    src: "/signatures/sig-6.jpg",
    eyebrow: "FESTIVE EDIT · MEENAKARI",
    label: "Prerna Festive Silk",
    price: "₹49,500",
    tags: ["Meenakari", "Celebration"],
  },
  {
    src: "/moods/mood-5.jpg",
    eyebrow: "HERITAGE COURT · BROCADE",
    label: "Kavya Royal Patola",
    price: "₹52,000",
    tags: ["Handloom Silk", "Palace Edit"],
  },
]

export default function WovenSignaturesSection() {
  return (
    <FanGallery
      className="bg-[#f8f6f2]"
      eyebrow="THE CRAFT SIGNATURES"
      title={
        <>
          Woven to Be{" "}
          <span className="italic text-[#c9961a]">Remembered</span>
        </>
      }
      action={
        <a
          href="#six-moods"
          className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5b534d] transition hover:text-[#181412]"
        >
          <span>Explore The Edit</span>
          <ArrowRight className="size-3.5" strokeWidth={1.6} />
        </a>
      }
      cards={SIGNATURE_SAREES}
      speed={0.28}
    />
  )
}
