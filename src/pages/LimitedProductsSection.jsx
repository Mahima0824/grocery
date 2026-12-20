import React from 'react'
import ProductTile from '../components/HomePageComponent/ProductTile'
import { limitedProducts } from '../data/catalog'

const LimitedProductsSection = ({
  cart = {},
  wishlist = {},
  onAdd,
  onDecrement,
  onRemove,
  onToggleWishlist,
}) => {
  return (
    <section id="limited-products" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 scroll-mt-28">
      <div className="flex items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
            Seasonal Harvest
          </span>
          <h2 className="text-2xl sm:text-[1.95rem] font-extrabold text-ink tracking-tight mt-0.5">
            Limited Products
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

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {limitedProducts.map((item) => (
          <ProductTile
            key={item.id}
            {...item}
            variant="outlined"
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

export default LimitedProductsSection
