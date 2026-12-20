import React, { useRef } from 'react'

const brandList = [
  {
    name: 'NestFood',
    tag: 'Organic Pantry',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect width="32" height="32" rx="7" fill="var(--color-brand-deep)" />
        <path d="M9 22V10L16 17L23 10V22" stroke="var(--color-brand-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Sahale',
    tag: 'Craft Snacks',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect width="32" height="32" rx="7" fill="var(--color-badge-sale)" />
        <path d="M21 11C18.5 9 11.5 9.5 11.5 13C11.5 16.5 21 15.5 21 19C21 22.5 13.5 23 11 21" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Porganic',
    tag: 'Cold Pressed',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect width="32" height="32" rx="7" fill="var(--color-badge-hot)" />
        <path d="M16 7C20 11 22 14.5 22 18C22 21.3 19.3 24 16 24C12.7 24 10 21.3 10 18C10 14.5 12 11 16 7Z" stroke="white" strokeWidth="2.2" />
        <circle cx="16" cy="18.5" r="2" fill="white" />
      </svg>
    ),
  },
  {
    name: 'Talenti',
    tag: 'Gelato Craft',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect width="32" height="32" rx="7" fill="var(--color-ink)" />
        <path d="M10 11H22M16 11V22" stroke="var(--color-brand-accent)" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="16" cy="11" r="1.5" fill="white" />
      </svg>
    ),
  },
  {
    name: 'Pukka',
    tag: 'Herbal Teas',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect width="32" height="32" rx="7" fill="var(--color-brand-primary)" />
        <path d="M10 20C10 13.5 15.5 10 22 10C22 16.5 18.5 22 12 22L10 20Z" stroke="var(--color-brand-accent)" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M10 22L16.5 15.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'BerryFarm',
    tag: 'Fresh Harvest',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect width="32" height="32" rx="7" fill="var(--color-success)" />
        <circle cx="12.5" cy="19" r="4" fill="white" />
        <circle cx="19.5" cy="19" r="4" fill="var(--color-brand-accent)" />
        <circle cx="16" cy="13" r="4" fill="white" />
      </svg>
    ),
  },
  {
    name: 'Café Altura',
    tag: 'Roastery',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect width="32" height="32" rx="7" fill="var(--color-brand-deep)" />
        <path d="M8 22L16 9L24 22H8Z" stroke="var(--color-brand-accent)" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M13 22L16 17L19 22" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'FlapJacked',
    tag: 'Artisan Bakery',
    icon: (
      <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
        <rect width="32" height="32" rx="7" fill="var(--color-rating)" />
        <path d="M9 17C9 13 12 10 16 10C20 10 23 13 23 17H9Z" fill="var(--color-brand-deep)" />
        <rect x="8.5" y="19" width="15" height="3" rx="1.5" fill="var(--color-brand-deep)" />
      </svg>
    ),
  },
]

const ShopByBrands = ({ onBrandClick }) => {
  const trackRef = useRef(null)

  const scrollTrack = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 260, behavior: 'smooth' })
  }

  return (
    <section id="shop-brands" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-primary">
            Trusted Makers
          </p>
          <h2 className="mt-1 text-2xl sm:text-[1.85rem] font-extrabold text-ink tracking-tight">
            Shop by Brands
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Previous brands"
            className="w-9 h-9 rounded-lg bg-surface border border-border-soft hover:border-brand-primary text-ink-secondary hover:text-brand-primary flex items-center justify-center transition-colors"
          >
            <i className="ri-arrow-left-s-line text-lg" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Next brands"
            className="w-9 h-9 rounded-lg bg-surface border border-border-soft hover:border-brand-primary text-ink-secondary hover:text-brand-primary flex items-center justify-center transition-colors"
          >
            <i className="ri-arrow-right-s-line text-lg" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-6 flex items-stretch gap-4 overflow-x-auto no-scrollbar pb-1 scroll-smooth"
      >
        {brandList.map((brand) => (
          <button
            key={brand.name}
            type="button"
            onClick={() => onBrandClick?.(brand.name)}
            className="group shrink-0 min-w-[186px] bg-surface hover:bg-surface-soft px-4 py-3.5 rounded-lg border border-border-soft hover:border-brand-primary/50 hover:shadow-[var(--shadow-card)] transition-all duration-200 flex items-center gap-3.5 text-left"
          >
            <div className="shrink-0 transition-transform duration-200 group-hover:scale-105">
              {brand.icon}
            </div>
            <div className="min-w-0">
              <p className="text-[14.5px] font-extrabold tracking-tight text-ink group-hover:text-brand-deep truncate">
                {brand.name}
              </p>
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-muted mt-0.5 truncate">
                {brand.tag}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

export default ShopByBrands
