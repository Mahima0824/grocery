import React from 'react'
import ProductTile from '../components/HomePageComponent/ProductTile'
import { freshPantryDeals } from '../data/catalog'

const FreshPantryDeals = ({
  cart = {},
  wishlist = {},
  onAdd,
  onDecrement,
  onRemove,
  onToggleWishlist,
}) => {
  return (
    <section id="pantry-deals" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 scroll-mt-28">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
            Handpicked Daily
          </span>
          <h2 className="text-2xl sm:text-[1.95rem] font-extrabold text-ink tracking-tight mt-0.5">
            Today&apos;s Fresh Pantry &amp; Brew Deals
          </h2>
        </div>

        <a
          href="#best-deals"
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-deep transition-colors"
        >
          <span>View All</span>
          <i className="ri-arrow-right-s-line text-lg" />
        </a>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {freshPantryDeals.map((item) => (
          <ProductTile
            key={item.id}
            {...item}
            variant="horizontal"
            quantity={cart[item.id] || 0}
            wishlisted={!!wishlist[item.id]}
            onAdd={onAdd}
            onDecrement={onDecrement}
            onRemove={onRemove}
            onToggleWishlist={onToggleWishlist}
          />
        ))}
      </div>
    </section>
  )
}

export default FreshPantryDeals
