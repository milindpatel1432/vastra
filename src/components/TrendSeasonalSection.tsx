import {
  SplitOfferCarousel,
  type SplitOfferItem,
} from "@/components/ui/split-offer-carousel"

const TREND_OF_THE_DAY: SplitOfferItem[] = [
  {
    id: "trend-1",
    tag: "TRENDING WEAVE",
    name: "Aarunya Emerald Kanjivaram",
    subtitle: "Pure Silk · Temple Zari",
    price: 28500,
    originalPrice: 32000,
    imageUrl: "/signatures/sig-3.jpg",
  },
  {
    id: "trend-2",
    tag: "EVENING DRAPE",
    name: "Saanjh Maroon Banarasi",
    subtitle: "Katan Silk · Antique Zari",
    price: 24900,
    imageUrl: "/signatures/sig-5.jpg",
  },
  {
    id: "trend-3",
    tag: "COURTYARD EDIT",
    name: "Leela Courtyard Silk",
    subtitle: "Chanderi · Soft Gold Pallu",
    price: 19400,
    originalPrice: 22000,
    imageUrl: "/signatures/sig-1.jpg",
  },
  {
    id: "trend-4",
    tag: "ARCHWAY CLASSIC",
    name: "Meera Magenta Katan",
    subtitle: "Handloom · Jewel Border",
    price: 26200,
    imageUrl: "/moods/mood-4.jpg",
  },
  {
    id: "trend-5",
    tag: "HERITAGE DROP",
    name: "Tara Peacock Paithani",
    subtitle: "Yeola Weave · Meenakari",
    price: 31800,
    imageUrl: "/signatures/sig-2.jpg",
  },
]

const SEASONAL_SPECIAL: SplitOfferItem[] = [
  {
    id: "season-1",
    tag: "FESTIVE PICK",
    name: "Ruhani Temple Silk",
    subtitle: "Sindoori Red · Zari Checks",
    price: 22800,
    originalPrice: 26500,
    imageUrl: "/signatures/sig-4.jpg",
  },
  {
    id: "season-2",
    tag: "HALDI RADIANCE",
    name: "Nayana Coral Kanjivaram",
    subtitle: "Pure Silk · Saffron Glow",
    price: 21500,
    imageUrl: "/moods/mood-3.jpg",
  },
  {
    id: "season-3",
    tag: "CELEBRATION",
    name: "Prerna Festive Silk",
    subtitle: "Meenakari · Contrast Pallu",
    price: 18900,
    originalPrice: 21900,
    imageUrl: "/signatures/sig-6.jpg",
  },
  {
    id: "season-4",
    tag: "PALACE EDIT",
    name: "Kavya Palace Silk",
    subtitle: "Heirloom · Ochre & Emerald",
    price: 27400,
    imageUrl: "/moods/mood-5.jpg",
  },
  {
    id: "season-5",
    tag: "DAYLIGHT DRAPE",
    name: "Nila Jewel Silk",
    subtitle: "Kanjivaram · Turquoise Zari",
    price: 17900,
    imageUrl: "/moods/mood-1.jpg",
  },
]

export default function TrendSeasonalSection({
  onQuickAdd,
}: {
  onQuickAdd?: (name: string) => void
}) {
  return (
    <section
      aria-label="Trend of the Day and Seasonal Special"
      className="w-full bg-[#faf8f5] py-12 md:py-16">
      <div className="space-y-14 md:space-y-16">
        {/* <SplitOfferCarousel
          id="trend-of-the-day"
          eyebrow="MOST COVETED TODAY"
          title="Trend of the Day"
          items={TREND_OF_THE_DAY}
          accentTone="dark"
          onQuickAdd={onQuickAdd}
        /> */}

        <SplitOfferCarousel
          id="seasonal-special"
          eyebrow="CURATED SEASONAL PICKS"
          title="Seasonal Special"
          items={SEASONAL_SPECIAL}
          accentTone="gold"
          onQuickAdd={onQuickAdd}
        />
      </div>
    </section>
  )
}
