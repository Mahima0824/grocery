import React from 'react'
import AnimatedButton from '../utilities/AnimatedButton'
import deliveryHero from '../assets/HomePageAssets/banner-9-hero.png'
import basketCutout from '../assets/HomePageAssets/banner-3-nobg.png'

const HeroSection = () => {
  const scrollToShop = () => {
    const el = document.getElementById('best-deals')
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -96 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      className="relative w-full overflow-hidden border-b border-border-soft"
      style={{
        background:
          'linear-gradient(180deg, var(--color-brand-deep) 0%, var(--color-brand-primary) 42%, var(--color-pastel-lavender-strong) 78%, var(--color-surface-soft) 100%)',
      }}
    >
      {/* Subtle top radial depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 0%, rgba(180,233,108,0.14), transparent 55%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto min-h-[470px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col justify-between">
        {/* GIANT Magazine Masthead behind the delivery person */}
        <div className="relative z-10 w-full pt-8 sm:pt-10 lg:pt-12 px-4 sm:px-8 select-none pointer-events-none">
          <div className="relative flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="hidden sm:block absolute left-[6%] lg:left-[8%] bottom-[8%] w-5 h-5 lg:w-6 lg:h-6 text-brand-accent"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
            </svg>

            <h1 className="font-display font-bold text-brand-accent tracking-[-0.045em] leading-[0.88] text-center whitespace-nowrap text-[clamp(3.6rem,15.5vw,14rem)] drop-shadow-[0_6px_18px_rgba(10,70,59,0.22)]">
              Mr Mart
            </h1>

            <svg
              viewBox="0 0 24 24"
              className="hidden sm:block absolute right-[6%] lg:right-[9%] bottom-[2%] w-5 h-5 lg:w-7 lg:h-7 text-brand-accent"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
            </svg>
          </div>
        </div>

        {/* Centered Delivery Person Cutout Overlapping the Masthead */}
        <div className="relative z-20 flex-1 flex items-end justify-center pointer-events-none -mt-8 sm:-mt-20 lg:-mt-36">
          <img
            src={deliveryHero}
            alt="Mr Mart delivery partner carrying fresh organic groceries"
            className="w-[88%] max-w-[340px] sm:max-w-[440px] lg:max-w-[560px] h-auto object-contain object-bottom drop-shadow-[0_22px_32px_rgba(10,70,59,0.26)] select-none"
          />
        </div>

        {/* Bottom-Left Copy + Reusable AnimatedButton */}
        <div className="relative lg:absolute z-30 lg:left-10 lg:bottom-9 px-5 sm:px-6 pb-7 pt-4 lg:p-0 flex flex-col items-start w-full lg:max-w-[320px]">
          <p className="text-[13px] sm:text-sm font-medium text-ink leading-relaxed">
            Shop from thousands of farm-fresh fruits, vegetables, dairy, and daily
            essentials at unbeatable prices.
          </p>

          <div className="mt-4 flex items-center gap-3">
            <AnimatedButton
              effect="sweep"
              tone="dark"
              size="lg"
              showArrow
              onClick={scrollToShop}
              className="shadow-lg"
            >
              Shop Now
            </AnimatedButton>
          </div>
        </div>

        {/* Bottom-Right Floating Mini Product Card */}
        <button
          type="button"
          onClick={scrollToShop}
          className="hidden md:flex flex-col text-left absolute z-30 right-6 lg:right-10 bottom-6 lg:bottom-8 w-[205px] lg:w-[225px] rounded-xl bg-surface/95 backdrop-blur-md border border-surface shadow-[0_16px_34px_rgba(10,70,59,0.16)] p-2.5 transition-transform duration-300 hover:-translate-y-1.5 group"
        >
          <div className="w-full h-[132px] lg:h-[144px] rounded-lg bg-pastel-sky flex items-center justify-center p-1.5 overflow-hidden">
            <img
              src={basketCutout}
              alt="Fresh Vegetables Basket"
              className="w-full h-full object-contain scale-105 drop-shadow-[0_8px_12px_rgba(10,70,59,0.16)] transition-transform duration-300 group-hover:scale-112"
            />
          </div>
          <div className="px-1.5 pt-2.5 pb-1">
            <p className="text-[13px] font-bold text-ink leading-tight">
              Fresh Vegetables
            </p>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[13px] font-extrabold text-brand-deep">
                $18.00
              </span>
              <span className="text-[11px] text-ink-muted line-through">
                $24.00
              </span>
            </div>
          </div>
        </button>
      </div>
    </section>
  )
}

export default HeroSection
