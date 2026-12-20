import React, { useEffect, useMemo, useRef, useState } from 'react'
import ProductTile from '../components/HomePageComponent/ProductTile'
import AnimatedButton from '../utilities/AnimatedButton'
import { bestDealsProducts, allSearchableProducts } from '../data/catalog'

const filterTabs = [
  'All Deals',
  'Vegetables',
  'Fruits',
  'Dairy',
  'Bakery',
  'Snacks',
  'Beverages',
  'Tea & Coffee',
  'Pantry',
]

const BestDealsSection = ({
  searchQuery = '',
  selectedCategory = 'All Deals',
  onCategoryChange,
  onClearSearch,
  cart = {},
  wishlist = {},
  onAdd,
  onDecrement,
  onRemove,
  onToggleWishlist,
}) => {
  const tabsWrapRef = useRef(null)
  const tabRefs = useRef({})
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0, opacity: 0 })

  const activeTab =
    selectedCategory === 'All' ? 'All Deals' : selectedCategory

  useEffect(() => {
    const updateSlider = () => {
      const btn = tabRefs.current[activeTab]
      const wrap = tabsWrapRef.current
      if (!btn || !wrap) return
      setSliderStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        opacity: 1,
      })
    }
    updateSlider()
    window.addEventListener('resize', updateSlider)
    return () => window.removeEventListener('resize', updateSlider)
  }, [activeTab])

  const displayedProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const source = q ? allSearchableProducts : bestDealsProducts

    const filtered = source.filter((item) => {
      const matchesCat =
        activeTab === 'All Deals' ||
        item.category.toLowerCase() === activeTab.toLowerCase()
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.brand || '').toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })

    if (!q && activeTab === 'All Deals') {
      return filtered.slice(0, 8)
    }
    return filtered
  }, [searchQuery, activeTab])

  return (
    <section id="best-deals" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 scroll-mt-28 bg-surface-soft/55">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-primary">
            Handpicked Value
          </p>
          <h2 className="mt-1 text-2xl sm:text-[1.95rem] font-extrabold text-ink tracking-tight">
            Best Deals For You
          </h2>
          {searchQuery && (
            <p className="text-xs sm:text-sm text-ink-muted mt-1 flex items-center gap-2">
              Showing matches for{' '}
              <span className="font-semibold text-brand-primary">&ldquo;{searchQuery}&rdquo;</span>
              <button
                type="button"
                onClick={onClearSearch}
                className="underline hover:text-brand-primary"
              >
                Clear
              </button>
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onCategoryChange?.('All Deals')}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-deep transition-colors shrink-0"
        >
          <span>View All</span>
          <i className="ri-arrow-right-s-line text-lg" />
        </button>
      </div>

      {/* Smooth Sliding Active Background Filter Tabs */}
      <div className="mt-6 overflow-x-auto no-scrollbar pb-1">
        <div
          ref={tabsWrapRef}
          className="relative inline-flex items-center gap-1 p-1 rounded-xl bg-surface border border-border-soft shadow-[var(--shadow-pill)]"
        >
          {/* Gliding dark green background pill */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${sliderStyle.left}px)`,
              width: `${sliderStyle.width}px`,
              opacity: sliderStyle.opacity,
            }}
            className="absolute top-1 bottom-1 left-0 rounded-lg bg-brand-deep transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
          />

          {filterTabs.map((tab) => {
            const isActive = activeTab === tab
            return (
              <button
                key={tab}
                ref={(el) => {
                  tabRefs.current[tab] = el
                }}
                type="button"
                onClick={() => onCategoryChange?.(tab)}
                className={`relative z-10 px-4 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-colors duration-250 ${
                  isActive
                    ? 'text-ink-inverse'
                    : 'text-ink-secondary hover:text-brand-deep'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {displayedProducts.length > 0 ? (
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayedProducts.map((item) => (
            <ProductTile
              key={item.id}
              {...item}
              variant="minimal-plus"
              quantity={cart[item.id] || 0}
              wishlisted={!!wishlist[item.id]}
              onAdd={onAdd}
              onDecrement={onDecrement}
              onRemove={onRemove}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-xl bg-surface border border-border-soft p-10 text-center">
          <i className="ri-search-eye-line text-3xl text-brand-primary" />
          <p className="mt-2 font-bold text-ink">No matching groceries found</p>
          <AnimatedButton
            effect="flood"
            tone="dark"
            size="sm"
            onClick={() => {
              onClearSearch?.()
              onCategoryChange?.('All Deals')
            }}
            className="mt-4 mx-auto"
          >
            Show All Deals
          </AnimatedButton>
        </div>
      )}
    </section>
  )
}

export default BestDealsSection
