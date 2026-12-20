import React from 'react'
import ProductTile from '../components/HomePageComponent/ProductTile'
import AnimatedButton from '../utilities/AnimatedButton'
import { dailyEssentials } from '../data/catalog'
import banner1NoBg from '../assets/HomePageAssets/banner-1-nobg.png'

const trustItems = [
  {
    icon: 'ri-truck-line',
    title: 'Fast Delivery',
    desc: 'Fresh groceries at your doorstep in under 2 hours.',
    border: 'border-pastel-lavender-strong',
    iconBg: 'bg-pastel-lavender text-brand-primary',
  },
  {
    icon: 'ri-leaf-line',
    title: 'Freshness Guaranteed',
    desc: 'Hand-picked daily from certified organic partner farms.',
    border: 'border-brand-accent/70',
    iconBg: 'bg-pastel-peach text-brand-deep',
  },
  {
    icon: 'ri-shield-check-line',
    title: '100% Quality Checked',
    desc: 'Every bag sealed, chilled, and inspected with care.',
    border: 'border-pastel-sage',
    iconBg: 'bg-pastel-sage text-success',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: '24/7 Friendly Support',
    desc: 'Instant help, easy replacements, and zero hassle returns.',
    border: 'border-pastel-sky',
    iconBg: 'bg-pastel-sky text-brand-primary',
  },
]

const DailyEssentialsSection = ({
  cart = {},
  wishlist = {},
  onAdd,
  onDecrement,
  onRemove,
  onToggleWishlist,
  onShopClick,
}) => {
  return (
    <section id="daily-essentials" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 scroll-mt-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Promo Card (transparent cutout) */}
        <div className="lg:col-span-3 card-leaf relative overflow-hidden bg-gradient-to-br from-pastel-butter via-brand-accent/55 to-pastel-peach border border-border-soft p-6 sm:p-7 flex flex-col justify-between min-h-[290px] shadow-[var(--shadow-card)] group">
          <img
            src={banner1NoBg}
            alt="Fresh golden onions"
            className="absolute right-1 bottom-0 w-[48%] sm:w-[68%] max-w-[205px] object-contain opacity-90 sm:opacity-100 drop-shadow-[0_14px_18px_rgba(10,70,59,0.16)] transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none"
          />
          <div className="relative z-10 flex flex-col items-start">
            <span className="px-2.5 py-1 rounded-full bg-surface/85 text-brand-deep text-[11px] font-bold">
              Everyday Picks
            </span>
            <h2 className="mt-2.5 text-2xl sm:text-[1.7rem] font-extrabold text-ink leading-[1.16] max-w-[200px]">
              Explore Your Daily Essentials
            </h2>
          </div>

          <AnimatedButton
            effect="sweep"
            tone="dark"
            showArrow
            onClick={onShopClick}
            className="relative z-10 mt-5 shadow-sm"
          >
            Shop Now
          </AnimatedButton>
        </div>

        {/* Right 3 Product Cards */}
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {dailyEssentials.map((item) => (
            <ProductTile
              key={item.id}
              {...item}
              variant="hover-reveal"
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

      {/* 4-Column Service Trust Strip */}
      <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {trustItems.map((item) => (
          <div
            key={item.title}
            className={`card-leaf bg-surface border-2 ${item.border} p-5 flex items-start gap-3.5 hover:shadow-[var(--shadow-card)] transition-shadow`}
          >
            <div className={`w-10 h-10 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0`}>
              <i className={`${item.icon} text-xl`} />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-ink">{item.title}</h3>
              <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default DailyEssentialsSection
