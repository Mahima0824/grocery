import React from 'react'
import AnimatedButton from '../utilities/AnimatedButton'
import banner3NoBg from '../assets/HomePageAssets/banner-3-nobg.png'
import bannerMenuNoBg from '../assets/HomePageAssets/banner-menu-nobg.png'

const PromoBannersRow = ({ onCategorySelect }) => {
  return (
    <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Wide Left Banner */}
        <div className="lg:col-span-8 card-leaf group relative overflow-hidden bg-gradient-to-br from-brand-deep via-brand-deep-soft to-brand-primary min-h-[235px] sm:min-h-[260px] flex items-center p-6 sm:p-10 shadow-[var(--shadow-card)]">
          <img
            src={banner3NoBg}
            alt="Fresh organic vegetables basket"
            className="absolute right-2 sm:right-8 bottom-0 h-[56%] sm:h-[96%] w-auto object-contain opacity-90 sm:opacity-100 drop-shadow-[0_18px_24px_rgba(0,0,0,0.3)] transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none"
          />
          <div className="relative z-10 max-w-[68%] sm:max-w-[310px] flex flex-col items-start">
            <span className="px-3 py-1 rounded-full bg-surface/15 text-brand-accent text-[11px] font-bold backdrop-blur-xs">
              Weekly Special
            </span>
            <h3 className="mt-2.5 text-2xl sm:text-[2rem] font-extrabold text-ink-inverse leading-[1.12]">
              Get 30% OFF All Vegetable Products
            </h3>
            <AnimatedButton
              effect="sweep"
              tone="lime"
              showArrow
              onClick={() => onCategorySelect?.('Vegetables')}
              className="mt-4 shadow-sm"
            >
              Order Now
            </AnimatedButton>
          </div>
        </div>

        {/* Right Narrower Banner */}
        <div className="lg:col-span-4 card-leaf group relative overflow-hidden bg-gradient-to-br from-brand-accent/85 via-pastel-peach to-pastel-butter border border-border-soft min-h-[235px] sm:min-h-[260px] flex items-start p-6 sm:p-7 shadow-[var(--shadow-card)]">
          <img
            src={bannerMenuNoBg}
            alt="Fresh wooden crate of organic vegetables"
            className="absolute -right-2 bottom-0 w-[52%] sm:w-[68%] max-w-[245px] object-contain opacity-90 sm:opacity-100 drop-shadow-[0_14px_18px_rgba(10,70,59,0.2)] transition-transform duration-500 group-hover:scale-105 pointer-events-none select-none"
          />
          <div className="relative z-10 flex flex-col items-start max-w-[64%] sm:max-w-[190px]">
            <span className="px-2.5 py-0.5 rounded-full bg-surface/85 text-brand-deep text-[11px] font-bold">
              Kitchen Edit
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-ink leading-snug">
              Daily fresh finds for your kitchen
            </h3>
            <AnimatedButton
              effect="sweep"
              tone="dark"
              size="sm"
              showArrow
              onClick={() => onCategorySelect?.('Pantry')}
              className="mt-4 shadow-sm"
            >
              Explore
            </AnimatedButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PromoBannersRow
