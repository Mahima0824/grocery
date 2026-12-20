import React from 'react'

const BrandLogo = ({ size = 'md', variant = 'dark', onClick }) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9'
  const textSize = size === 'sm' ? 'text-[1.15rem]' : size === 'lg' ? 'text-3xl' : 'text-[1.38rem]'
  const isLight = variant === 'light'

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 group shrink-0 focus:outline-none"
      aria-label="Mr Mart Home"
    >
      <div
        className={`${iconSize} rounded-[11px] flex items-center justify-center transition-all duration-200 group-hover:scale-[1.04] shadow-xs ${
          isLight
            ? 'bg-surface/15 border border-surface/20'
            : 'bg-brand-deep'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[66%] h-[66%]"
          aria-hidden="true"
        >
          {/* Fresh lime leaf */}
          <path
            d="M20.5 5.5C25.2 5.2 28.8 8.2 29 12.8C24.3 13.1 20.8 10 20.5 5.5Z"
            fill="var(--color-brand-accent)"
          />
          <path
            d="M21 12.2C23.1 10.1 25.2 8.4 27.3 7.1"
            stroke="var(--color-brand-deep)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Clean geometric cart */}
          <path
            d="M5.5 9H9.3L12.1 22.3C12.3 23.3 13.2 24 14.3 24H25.3C26.3 24 27.2 23.3 27.5 22.3L29.6 14H11"
            stroke="var(--color-ink-inverse)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="28.8" r="2.5" fill="var(--color-brand-accent)" />
          <circle cx="24.5" cy="28.8" r="2.5" fill="var(--color-brand-accent)" />
        </svg>
      </div>
      <span
        className={`${textSize} font-extrabold tracking-[-0.03em] leading-none ${
          isLight ? 'text-ink-inverse' : 'text-ink'
        }`}
      >
        Mr{' '}
        <span className={isLight ? 'text-brand-accent' : 'text-brand-primary'}>Mart</span>
      </span>
    </button>
  )
}

export default BrandLogo
