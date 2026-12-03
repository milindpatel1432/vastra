import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import {
  ProductCarousel,
  type CarouselProduct,
} from "@/components/ui/product-carousel"

const BRIDAL_PRODUCTS: CarouselProduct[] = [
  {
    id: "bridal-1",
    name: "Aarohi Temple Silk",
    subtitle: "Pure Silk · Traditional Checks",
    price: 26300,
    imageUrl: "/moods/mood-6.jpg",
  },
  {
    id: "bridal-2",
    name: "Kumkum Zari Banarasi",
    subtitle: "Katan Silk · Bridal Gold Zari",
    price: 31500,
    imageUrl: "/signatures/sig-4.jpg",
  },
  {
    id: "bridal-3",
    name: "Sindoor Bridal Katan",
    subtitle: "Handwoven Silk · Temple Border",
    price: 29800,
    imageUrl: "/signatures/sig-6.jpg",
  },
  {
    id: "bridal-4",
    name: "Saanjh Royal Maroon",
    subtitle: "Katan Brocade · Heritage Pallu",
    price: 34200,
    imageUrl: "/signatures/sig-5.jpg",
  },
  {
    id: "bridal-5",
    name: "Meera Magenta Katan",
    subtitle: "Pure Silk · Ceremony Weave",
    price: 28400,
    imageUrl: "/moods/mood-4.jpg",
  },
  {
    id: "bridal-6",
    name: "Aarunya Emerald Kanjivaram",
    subtitle: "Kanjivaram · Temple Zari",
    price: 38500,
    imageUrl: "/signatures/sig-3.jpg",
  },
]

export default function BridalCollectionSection({
  onQuickAdd,
}: {
  onQuickAdd?: (name: string) => void
}) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const activeProduct = BRIDAL_PRODUCTS[activeIndex] ?? BRIDAL_PRODUCTS[0]

  return (
    <section
      id="bridal-collection"
      aria-label="The Bridal Collection"
      className="relative w-full bg-[#faf8f5] text-white"
    >
      {/* Top scalloped wave transition into deep maroon */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 74"
          preserveAspectRatio="none"
          className="block h-[28px] w-full md:h-[40px]"
          aria-hidden="true"
        >
          <path
            d="M0,44 C180,8 360,12 520,42 C640,62 720,46 720,46 C720,46 800,62 920,42 C1080,12 1260,8 1440,44 L1440,74 L0,74 Z"
            fill="#23060a"
          />
        </svg>
      </div>

      {/* Main Deep Burgundy Band — sized to fit cleanly within 1 viewport */}
      <div className="bg-[#23060a] py-6 md:py-8 lg:py-10">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-6 px-6 md:px-14 lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)]">
          {/* Left Featured Editorial Card — crossfades with active slider item */}
          <a
            href="#bridal-collection"
            className="group relative flex min-h-[280px] overflow-hidden bg-[#3a090e] shadow-[0_24px_48px_rgba(0,0,0,0.45)] sm:min-h-[340px] lg:h-[415px] lg:min-h-0"
          >
            {BRIDAL_PRODUCTS.map((item, idx) => (
              <img
                key={item.id}
                src={item.imageUrl}
                alt={item.name}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out group-hover:scale-105 ${idx === activeIndex
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-[1.03] opacity-0"
                  }`}
              />
            ))}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1a0306]/90 via-[#4a060d]/25 to-transparent"
            />
            <div className="relative z-10 mt-auto flex w-full items-end justify-between gap-4 p-5">
              <div>
                <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#e8b44c]">
                  {activeProduct.name}
                </p>
                <p className="font-serif text-[22px] leading-[1.15] text-white">
                  View the
                  <br />
                  collection
                </p>
              </div>
              <span className="grid size-8 shrink-0 place-items-center bg-white/95 text-[#23060a] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="size-4" strokeWidth={1.8} />
              </span>
            </div>
          </a>

          {/* Right Bridal Slider */}
          <div className="flex min-w-0 flex-col justify-center">
            <ProductCarousel
              title="The Bridal Collection"
              products={BRIDAL_PRODUCTS}
              viewAllHref="#bridal-collection"
              viewAllLabel="View All"
              autoSlide
              speedPxPerSec={34}
              onActiveIndexChange={setActiveIndex}
              onAddToCart={(product) => onQuickAdd?.(product.name)}
            />
          </div>
        </div>
      </div>

      {/* Bottom scalloped wave transition back to cream */}
      <div className="w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 74"
          preserveAspectRatio="none"
          className="block h-[28px] w-full md:h-[42px]"
          aria-hidden="true"
        >
          <path
            d="M0,0 L1440,0 L1440,30 C1260,66 1080,62 920,32 C800,12 720,28 720,28 C720,28 640,12 520,32 C360,62 180,66 0,30 Z"
            fill="#23060a"
          />
        </svg>
      </div>
    </section>
  )
}
