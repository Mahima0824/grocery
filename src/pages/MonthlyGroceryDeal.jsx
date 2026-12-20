import React from 'react'
import ProductTile from '../components/HomePageComponent/ProductTile'
import AnimatedButton from '../utilities/AnimatedButton'
import { monthlyDeals } from '../data/catalog'
import popupImg from '../assets/HomePageAssets/popup-1.png'

const MonthlyGroceryDeal = ({
  cart = {},
  wishlist = {},
  onAdd,
  onDecrement,
  onRemove,
  onToggleWishlist,
  onShopClick,
}) => {
  return (
    <section id="monthly-deal" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 scroll-mt-28 bg-surface-soft/50 rounded-3xl">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl sm:text-[1.95rem] font-extrabold text-ink tracking-tight">
          Monthly Grocery Deal
        </h2>
        <button
          type="button"
          onClick={onShopClick}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-deep transition-colors"
        >
          <span>View All</span>
          <i className="ri-arrow-right-s-line text-lg" />
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Highlight Card */}
        <div className="lg:col-span-3 card-leaf relative overflow-hidden bg-gradient-to-br from-badge-hot/90 via-brand-deep-soft to-brand-deep p-6 sm:p-7 flex flex-col justify-between min-h-[290px] shadow-[var(--shadow-card)] group">
          <img
            src={popupImg}
            alt="Tropical fruit bundle"
            className="absolute -right-4 bottom-2 w-[56%] sm:w-[82%] max-w-[240px] object-contain opacity-90 sm:opacity-100 drop-shadow-xl transition-transform duration-500 group-hover:scale-105 pointer-events-none"
          />
          <div className="relative z-10 flex flex-col items-start">
            <span className="px-2.5 py-1 rounded-full bg-surface/20 text-brand-accent text-[11px] font-bold backdrop-blur-xs">
              Monthly Saver
            </span>
            <h3 className="mt-2.5 text-2xl font-extrabold text-ink-inverse leading-tight max-w-[190px]">
              Save up to 35% on bundles
            </h3>
            <p className="mt-1.5 text-xs text-ink-inverse-muted max-w-[180px]">
              Stock up on mango, snacks &amp; pantry favorites.
            </p>
          </div>

          <AnimatedButton
            effect="sweep"
            tone="lime"
            showArrow
            onClick={onShopClick}
            className="relative z-10 mt-5 shadow-sm"
          >
            Grab Bundle
          </AnimatedButton>
        </div>

        {/* Right 3 Product Cards */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {monthlyDeals.map((item) => (
            <ProductTile
              key={item.id}
              {...item}
              variant="value"
              quantity={cart[item.id] || 0}
              wishlisted={!!wishlist[item.id]}
              onAdd={onAdd}
              onDecrement={onDecrement}
              onRemove={onRemove}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default MonthlyGroceryDeal
