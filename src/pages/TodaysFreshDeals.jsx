import React, { useEffect, useState } from 'react'
import AnimatedButton from '../utilities/AnimatedButton'
import { todaysFreshDeals } from '../data/catalog'
import banner3NoBg from '../assets/HomePageAssets/banner-3-nobg.png'
import banner2NoBg from '../assets/HomePageAssets/banner-2-nobg.png'

const ratings = {
  'tfd-1': { score: '4.9', reviews: '248' },
  'tfd-2': { score: '4.8', reviews: '132' },
  'tfd-3': { score: '4.7', reviews: '96' },
  'tfd-4': { score: '4.8', reviews: '184' },
}

const getDiscountPct = (price, oldPrice) => {
  if (!oldPrice || oldPrice <= price) return null
  return `-${Math.round(((oldPrice - price) / oldPrice) * 100)}%`
}

const CartControl = ({ item, qty, dark = false, onAdd, onDecrement, onRemove }) => {
  if (qty > 0) {
    return (
      <div className="flex items-center gap-1.5 w-full">
        <div
          className={`flex-1 flex items-center justify-between rounded-xl px-1.5 h-10 font-bold text-sm ${
            dark
              ? 'bg-brand-accent text-ink'
              : 'bg-pastel-lavender text-brand-deep border border-pastel-lavender-strong'
          }`}
        >
          <button
            type="button"
            onClick={() => onDecrement?.(item.id)}
            aria-label={`Decrease quantity of ${item.name}`}
            className="w-7 h-7 rounded-lg bg-surface hover:bg-surface-soft flex items-center justify-center transition-colors shadow-xs"
          >
            <i className="ri-subtract-line text-sm" />
          </button>
          <span className="tabular-nums px-1 text-[13px]">{qty}</span>
          <button
            type="button"
            onClick={() => onAdd?.(item.id, item.name)}
            aria-label={`Increase quantity of ${item.name}`}
            className="w-7 h-7 rounded-lg bg-surface hover:bg-surface-soft flex items-center justify-center transition-colors shadow-xs"
          >
            <i className="ri-add-line text-sm" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => onRemove?.(item.id, item.name)}
          aria-label={`Remove ${item.name}`}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
            dark
              ? 'bg-surface/10 text-ink-inverse-muted hover:bg-surface/20 hover:text-ink-inverse'
              : 'bg-surface-muted text-ink-muted hover:bg-pastel-blush hover:text-badge-hot border border-border-soft'
          }`}
        >
          <i className="ri-delete-bin-6-line text-[15px]" />
        </button>
      </div>
    )
  }

  return (
    <AnimatedButton
      effect="flood"
      tone={dark ? 'lime' : 'dark'}
      fullWidth
      icon={<i className="ri-shopping-cart-2-line text-[15px]" />}
      onClick={() => onAdd?.(item.id, item.name)}
    >
      Add to Cart
    </AnimatedButton>
  )
}

const TodaysFreshDeals = ({
  cart = {},
  wishlist = {},
  onAdd,
  onDecrement,
  onRemove,
  onToggleWishlist,
  onCategorySelect,
}) => {
  const [timeLeft, setTimeLeft] = useState({ h: 6, m: 42, s: 18 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 }
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 }
        if (prev.h > 0) return { h: prev.h - 1, m: 59, s: 59 }
        return { h: 12, m: 0, s: 0 }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const [featured, midTop, midBottom, sideVertical] = todaysFreshDeals

  const renderRating = (id, dark = false) => {
    const meta = ratings[id] || { score: '4.8', reviews: '120' }
    return (
      <div className="flex items-center gap-1 text-[12px]">
        <i className="ri-star-fill text-rating text-[13px]" />
        <span className={`font-semibold ${dark ? 'text-ink-inverse' : 'text-ink'}`}>
          {meta.score}
        </span>
        <span className={dark ? 'text-ink-inverse-muted' : 'text-ink-muted'}>
          ({meta.reviews})
        </span>
      </div>
    )
  }

  return (
    <section id="todays-deals" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 scroll-mt-28">
      {/* Clean Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-border-soft">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-primary">
            Daily Offers
          </p>
          <h2 className="mt-1 text-2xl sm:text-[1.85rem] font-extrabold text-ink tracking-[-0.02em] leading-none">
            Today&apos;s Fresh Deals
          </h2>
        </div>

        <div className="inline-flex items-center gap-2.5 self-start sm:self-auto px-3.5 py-2 rounded-full bg-surface-soft border border-border-soft text-xs">
          <i className="ri-time-line text-brand-primary text-sm" />
          <span className="font-medium text-ink-secondary">Ends in</span>
          <span className="font-bold text-brand-deep tabular-nums tracking-wide">
            {String(timeLeft.h).padStart(2, '0')}h :{' '}
            {String(timeLeft.m).padStart(2, '0')}m :{' '}
            {String(timeLeft.s).padStart(2, '0')}s
          </span>
        </div>
      </div>

      {/* Cohesive Asymmetric Editorial Grid (5 + 4 + 3 cols, 2 rows) */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 gap-5">
        {/* 1. Left Featured Deal Card (Clean deep green anchor) */}
        {featured && (
          <article className="group relative lg:col-span-5 lg:row-span-2 card-leaf overflow-hidden bg-brand-deep border border-brand-deep p-6 flex flex-col justify-between transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)] min-h-[400px]">
            <span className="badge-leaf absolute top-0 left-0 z-20 px-4 py-1.5 bg-badge-sale text-ink-inverse text-[11px] font-bold tracking-wide">
              {getDiscountPct(featured.price, featured.oldPrice)} OFF
            </span>
            <div className="flex items-center justify-end gap-3">
              <span className="text-[11px] font-medium text-ink-inverse-muted">
                Best Seller
              </span>

              <button
                type="button"
                onClick={() => onToggleWishlist?.(featured.id, featured.name)}
                aria-label="Toggle wishlist"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  wishlist[featured.id]
                    ? 'bg-badge-hot text-ink-inverse'
                    : 'bg-surface/10 text-ink-inverse-muted hover:bg-surface/20 hover:text-ink-inverse'
                }`}
              >
                <i className={wishlist[featured.id] ? 'ri-heart-3-fill text-sm' : 'ri-heart-3-line text-sm'} />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center py-4">
              <img
                src={featured.img}
                alt={featured.name}
                className="w-[235px] h-[235px] sm:w-[275px] sm:h-[275px] object-contain drop-shadow-[0_22px_32px_rgba(0,0,0,0.34)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-ink-inverse-muted">
                  {featured.category} · {featured.unit}
                </span>
                {renderRating(featured.id, true)}
              </div>

              <h3 className="mt-1.5 text-xl sm:text-[1.45rem] font-bold text-ink-inverse tracking-[-0.015em] leading-snug">
                {featured.name}
              </h3>

              <div className="mt-2.5 flex items-baseline gap-2.5">
                <span className="text-2xl font-extrabold text-ink-inverse">
                  ${featured.price.toFixed(2)}
                </span>
                <span className="text-sm font-medium text-ink-inverse-muted line-through">
                  ${featured.oldPrice.toFixed(2)}
                </span>
              </div>

              <div className="mt-5">
                <CartControl
                  item={featured}
                  qty={cart[featured.id] || 0}
                  dark
                  onAdd={onAdd}
                  onDecrement={onDecrement}
                  onRemove={onRemove}
                />
              </div>
            </div>
          </article>
        )}

        {/* 2. Middle Top Horizontal Deal Card */}
        {midTop && (
          <article className="group relative lg:col-span-4 card-leaf overflow-hidden bg-surface border border-border-soft hover:border-border-strong p-5 pt-9 flex flex-col-reverse sm:flex-row sm:items-center gap-4 sm:gap-5 transition-all duration-200 hover:shadow-[var(--shadow-card)]">
            <span className="badge-leaf absolute top-0 left-0 z-20 px-3.5 py-1 bg-badge-sale text-ink-inverse text-[11px] font-bold">
              {getDiscountPct(midTop.price, midTop.oldPrice)} OFF
            </span>
            <div className="flex-1 min-w-0 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist?.(midTop.id, midTop.name)}
                    aria-label="Toggle wishlist"
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                      wishlist[midTop.id]
                        ? 'text-badge-hot bg-pastel-blush'
                        : 'text-ink-muted hover:text-badge-hot hover:bg-surface-muted'
                    }`}
                  >
                    <i className={wishlist[midTop.id] ? 'ri-heart-3-fill text-sm' : 'ri-heart-3-line text-sm'} />
                  </button>
                </div>

                <p className="mt-2.5 text-[11px] font-medium text-ink-muted">
                  {midTop.category} · {midTop.unit}
                </p>
                <h3 className="mt-0.5 text-[16px] font-bold text-ink leading-snug">
                  {midTop.name}
                </h3>
                <div className="mt-1.5">{renderRating(midTop.id)}</div>
              </div>

              <div className="mt-3">
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-lg font-extrabold text-brand-deep">
                    ${midTop.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-ink-muted line-through">
                    ${midTop.oldPrice.toFixed(2)}
                  </span>
                </div>
                <CartControl
                  item={midTop}
                  qty={cart[midTop.id] || 0}
                  onAdd={onAdd}
                  onDecrement={onDecrement}
                  onRemove={onRemove}
                />
              </div>
            </div>

            <div className="w-[140px] h-[140px] sm:w-[158px] sm:h-[158px] shrink-0 flex items-center justify-center p-1">
              <img
                src={midTop.img}
                alt={midTop.name}
                className="w-full h-full object-contain mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-108"
              />
            </div>
          </article>
        )}

        {/* 3. Right Tall Vertical Deal Card */}
        {sideVertical && (
          <article className="group relative lg:col-span-3 lg:row-span-2 card-leaf overflow-hidden bg-surface-soft border border-border-soft hover:border-border-strong p-5 flex flex-col justify-between transition-all duration-200 hover:shadow-[var(--shadow-card)] min-h-[360px]">
            <span className="badge-leaf absolute top-0 left-0 z-20 px-3.5 py-1.5 bg-badge-sale text-ink-inverse text-[11px] font-bold">
              {getDiscountPct(sideVertical.price, sideVertical.oldPrice)} OFF
            </span>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => onToggleWishlist?.(sideVertical.id, sideVertical.name)}
                aria-label="Toggle wishlist"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  wishlist[sideVertical.id]
                    ? 'text-badge-hot bg-pastel-blush'
                    : 'text-ink-muted hover:text-badge-hot hover:bg-surface'
                }`}
              >
                <i className={wishlist[sideVertical.id] ? 'ri-heart-3-fill text-sm' : 'ri-heart-3-line text-sm'} />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center py-4">
              <img
                src={sideVertical.img}
                alt={sideVertical.name}
                className="w-[210px] h-[210px] sm:w-[235px] sm:h-[235px] object-contain mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-108"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-ink-muted">
                  {sideVertical.category} · {sideVertical.unit}
                </span>
                {renderRating(sideVertical.id)}
              </div>

              <h3 className="mt-1.5 text-[16px] font-bold text-ink leading-snug">
                {sideVertical.name}
              </h3>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-xl font-extrabold text-brand-deep">
                  ${sideVertical.price.toFixed(2)}
                </span>
                <span className="text-xs text-ink-muted line-through">
                  ${sideVertical.oldPrice.toFixed(2)}
                </span>
              </div>

              <div className="mt-4">
                <CartControl
                  item={sideVertical}
                  qty={cart[sideVertical.id] || 0}
                  onAdd={onAdd}
                  onDecrement={onDecrement}
                  onRemove={onRemove}
                />
              </div>
            </div>
          </article>
        )}

        {/* 4. Middle Bottom Horizontal Deal Card */}
        {midBottom && (
          <article className="group relative lg:col-span-4 card-leaf overflow-hidden bg-surface border border-border-soft hover:border-border-strong p-5 pt-9 flex flex-col-reverse sm:flex-row sm:items-center gap-4 sm:gap-5 transition-all duration-200 hover:shadow-[var(--shadow-card)]">
            <span className="badge-leaf absolute top-0 left-0 z-20 px-3.5 py-1 bg-badge-sale text-ink-inverse text-[11px] font-bold">
              {getDiscountPct(midBottom.price, midBottom.oldPrice)} OFF
            </span>
            <div className="flex-1 min-w-0 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist?.(midBottom.id, midBottom.name)}
                    aria-label="Toggle wishlist"
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                      wishlist[midBottom.id]
                        ? 'text-badge-hot bg-pastel-blush'
                        : 'text-ink-muted hover:text-badge-hot hover:bg-surface-muted'
                    }`}
                  >
                    <i className={wishlist[midBottom.id] ? 'ri-heart-3-fill text-sm' : 'ri-heart-3-line text-sm'} />
                  </button>
                </div>

                <p className="mt-2.5 text-[11px] font-medium text-ink-muted">
                  {midBottom.category} · {midBottom.unit}
                </p>
                <h3 className="mt-0.5 text-[16px] font-bold text-ink leading-snug">
                  {midBottom.name}
                </h3>
                <div className="mt-1.5">{renderRating(midBottom.id)}</div>
              </div>

              <div className="mt-3">
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-lg font-extrabold text-brand-deep">
                    ${midBottom.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-ink-muted line-through">
                    ${midBottom.oldPrice.toFixed(2)}
                  </span>
                </div>
                <CartControl
                  item={midBottom}
                  qty={cart[midBottom.id] || 0}
                  onAdd={onAdd}
                  onDecrement={onDecrement}
                  onRemove={onRemove}
                />
              </div>
            </div>

            <div className="w-[140px] h-[140px] sm:w-[158px] sm:h-[158px] shrink-0 flex items-center justify-center p-1">
              <img
                src={midBottom.img}
                alt={midBottom.name}
                className="w-full h-full object-contain mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-108"
              />
            </div>
          </article>
        )}
      </div>

      {/* 2-Column 50/50 Promo Banners (clean transparent cutouts) */}
      <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="group card-leaf relative overflow-hidden bg-pastel-sage border border-pastel-lavender-strong min-h-[215px] sm:min-h-[235px] flex items-center p-6 sm:p-9 transition-shadow hover:shadow-[var(--shadow-card)]">
          <img
            src={banner3NoBg}
            alt="Fresh vegetable basket"
            className="absolute right-2 sm:right-6 bottom-0 h-[56%] sm:h-[86%] w-auto object-contain opacity-90 sm:opacity-100 drop-shadow-[0_12px_18px_rgba(10,70,59,0.16)] transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none"
          />
          <div className="relative z-10 max-w-[68%] sm:max-w-[235px] flex flex-col items-start">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary">
              Welcome Offer
            </span>
            <h3 className="mt-1.5 text-2xl sm:text-[1.7rem] font-extrabold text-ink leading-[1.15] tracking-[-0.02em]">
              Get 20% OFF Your First Order
            </h3>
            <AnimatedButton
              effect="sweep"
              tone="dark"
              showArrow
              onClick={() => onCategorySelect?.('All Deals')}
              className="mt-4 shadow-sm"
            >
              Shop Now
            </AnimatedButton>
          </div>
        </div>

        <div className="group card-leaf relative overflow-hidden bg-brand-deep border border-brand-deep min-h-[215px] sm:min-h-[235px] flex items-center p-6 sm:p-9 transition-shadow hover:shadow-[var(--shadow-card-hover)]">
          <img
            src={banner2NoBg}
            alt="Fresh strawberries and juice"
            className="absolute right-2 sm:right-10 bottom-0 h-[66%] sm:h-[92%] w-auto object-contain opacity-90 sm:opacity-100 drop-shadow-[0_16px_24px_rgba(0,0,0,0.28)] transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none"
          />
          <div className="relative z-10 max-w-[66%] sm:max-w-[240px] flex flex-col items-start">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">
              Direct From Farms
            </span>
            <h3 className="mt-1.5 text-2xl sm:text-[1.7rem] font-extrabold text-ink-inverse leading-[1.15] tracking-[-0.02em]">
              Farm Fresh Food You Can Trust
            </h3>
            <AnimatedButton
              effect="sweep"
              tone="lime"
              showArrow
              onClick={() => onCategorySelect?.('Fruits')}
              className="mt-4 shadow-sm"
            >
              Explore More
            </AnimatedButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TodaysFreshDeals
