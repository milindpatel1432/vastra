import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import BurgerHeroScroll from './components/BurgerHeroScroll'
import SixMoodsSection from './components/SixMoodsSection'
import WovenSignaturesSection from './components/WovenSignaturesSection'
import CatalogShowcaseSection from './components/CatalogShowcaseSection'
import BridalCollectionSection from './components/BridalCollectionSection'
import TrendSeasonalSection from './components/TrendSeasonalSection'
import AutumnWinterLookbookSection from './components/AutumnWinterLookbookSection'
import OccasionEditsSection from './components/OccasionEditsSection'
import WorthAttentionSection from './components/WorthAttentionSection'
import WovenMotionSection from './components/WovenMotionSection'
import LatestTrendsSection from './components/LatestTrendsSection'
import FooterSection from './components/FooterSection'

function App() {
  const [bagCount, setBagCount] = useState(0)
  const [lastAdded, setLastAdded] = useState(null)

  const handleQuickAdd = (name, qty = 1) => {
    setBagCount((c) => c + qty)
    setLastAdded(qty > 1 ? `${qty}× ${name}` : name)
  }

  return (
    <main>
      <BurgerHeroScroll />
      <SixMoodsSection />
      <WovenSignaturesSection />
      <CatalogShowcaseSection onQuickAdd={handleQuickAdd} />
      <BridalCollectionSection onQuickAdd={handleQuickAdd} />
      <TrendSeasonalSection onQuickAdd={handleQuickAdd} />
      <AutumnWinterLookbookSection onQuickAdd={handleQuickAdd} />
      <OccasionEditsSection />
      <WorthAttentionSection />
      <WovenMotionSection />
      <LatestTrendsSection />
      <FooterSection />

      {bagCount > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full bg-[#181412] px-4 py-2.5 text-xs text-white shadow-xl sm:bottom-5 sm:right-5 sm:gap-2.5"
        >
          <ShoppingBag className="size-3.5 shrink-0 text-[#e8b44c]" />
          <span className="truncate">
            {lastAdded ? `${lastAdded} added` : 'Updated'} · Bag ({bagCount})
          </span>
        </div>
      )}
    </main>
  )
}

export default App
