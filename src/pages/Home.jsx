import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Navbar from '../utilities/Navbar'
import HeroSection from './HeroSection'
import FeaturedSection from './FeaturedSection'
import TodaysFreshDeals from './TodaysFreshDeals'
import BestDealsSection from './BestDealsSection'
import ShopByBrands from './ShopByBrands'
import DailyEssentialsSection from './DailyEssentialsSection'
import LimitedProductsSection from './LimitedProductsSection'
import TestimonialsSection from './TestimonialsSection'
import PromoBannersRow from './PromoBannersRow'
import FreshPantryDeals from './FreshPantryDeals'
import MonthlyGroceryDeal from './MonthlyGroceryDeal'
import FaqSection from './FaqSection'
import ContactSection from './ContactSection'
import Footer from './Footer'
import Loader from '../utilities/Loader'

const Home = () => {
  const [showLoader, setShowLoader] = useState(true)
  // Cart state keyed by product id -> quantity (pre-seed 1 item so stepper state is immediately visible!)
  const [cart, setCart] = useState({ 'tfd-2': 1 })
  const [wishlist, setWishlist] = useState({ 'tfd-1': true, 'bd-7': true })
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Deals')
  const [toast, setToast] = useState(null)

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  )
  const wishlistCount = useMemo(
    () => Object.values(wishlist).filter(Boolean).length,
    [wishlist]
  )

  const showToast = useCallback((message) => {
    setToast(message)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  const handleAdd = useCallback(
    (id, name) => {
      setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
      showToast(`Added "${name}" to cart`)
    },
    [showToast]
  )

  const handleDecrement = useCallback((id) => {
    setCart((prev) => {
      const nextQty = (prev[id] || 0) - 1
      if (nextQty <= 0) {
        const copy = { ...prev }
        delete copy[id]
        return copy
      }
      return { ...prev, [id]: nextQty }
    })
  }, [])

  const handleRemove = useCallback(
    (id, name) => {
      setCart((prev) => {
        const copy = { ...prev }
        delete copy[id]
        return copy
      })
      showToast(`Removed "${name}" from cart`)
    },
    [showToast]
  )

  const handleToggleWishlist = useCallback(
    (id, name) => {
      setWishlist((prev) => {
        const nextVal = !prev[id]
        showToast(nextVal ? `Saved "${name}" to wishlist` : `Removed "${name}" from wishlist`)
        return { ...prev, [id]: nextVal }
      })
    },
    [showToast]
  )

  const scrollToBestDeals = useCallback(() => {
    const section = document.getElementById('best-deals')
    if (!section) return
    if (window.__lenis) {
      window.__lenis.scrollTo(section, { offset: -96 })
    } else {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleCategorySelect = useCallback(
    (category) => {
      setSelectedCategory(category)
      scrollToBestDeals()
    },
    [scrollToBestDeals]
  )

  const handleSearchSubmit = useCallback(
    (query) => {
      setSearchQuery(query)
      setSelectedCategory('All Deals')
      scrollToBestDeals()
    },
    [scrollToBestDeals]
  )

  const handleBrandClick = useCallback(
    (brandName) => {
      setSearchQuery(brandName)
      setSelectedCategory('All Deals')
      showToast(`Showing picks from ${brandName}`)
      scrollToBestDeals()
    },
    [scrollToBestDeals, showToast]
  )

  const sharedProductProps = {
    cart,
    wishlist,
    onAdd: handleAdd,
    onDecrement: handleDecrement,
    onRemove: handleRemove,
    onToggleWishlist: handleToggleWishlist,
  }

  return (
    <div className="min-h-screen w-full bg-surface text-ink">
      {showLoader && <Loader onFinish={() => setShowLoader(false)} />}
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onCategorySelect={handleCategorySelect}
      />

      <HeroSection />

      <main className="max-w-[1440px] mx-auto">
        <FeaturedSection
          selectedCategory={selectedCategory}
          onCategorySelect={handleCategorySelect}
        />
        <TodaysFreshDeals
          {...sharedProductProps}
          onCategorySelect={handleCategorySelect}
        />
        <BestDealsSection
          {...sharedProductProps}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onClearSearch={() => setSearchQuery('')}
        />
        <ShopByBrands onBrandClick={handleBrandClick} />
        <DailyEssentialsSection
          {...sharedProductProps}
          onShopClick={scrollToBestDeals}
        />
        <LimitedProductsSection {...sharedProductProps} />
      </main>

      <TestimonialsSection />

      <main className="max-w-[1440px] mx-auto">
        <PromoBannersRow onCategorySelect={handleCategorySelect} />
        <FreshPantryDeals {...sharedProductProps} />
        <MonthlyGroceryDeal
          {...sharedProductProps}
          onShopClick={scrollToBestDeals}
        />
        <FaqSection onContactClick={() => {
          const footer = document.getElementById('footer')
          if (footer) footer.scrollIntoView({ behavior: 'smooth' })
        }} />
        <ContactSection onSubscribe={(msg) => showToast(msg)} />
      </main>

      <Footer />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 animate-toast-in bg-brand-deep text-ink-inverse px-4 py-3 rounded-2xl shadow-lg flex items-center gap-2.5 text-sm font-medium border border-brand-accent/30 max-w-xs"
        >
          <span className="w-6 h-6 rounded-full bg-brand-accent text-ink flex items-center justify-center shrink-0">
            <i className="ri-check-line text-sm font-bold" />
          </span>
          <span className="line-clamp-2">{toast}</span>
        </div>
      )}
    </div>
  )
}

export default Home

