import React from 'react'

const ArrowCircleSvg = ({ size = 'md', dark = false }) => {
  const iconBox = size === 'sm' ? 'w-7 h-7 p-1.5' : 'w-8 h-8 p-2'
  const colorBox = dark
    ? 'bg-brand-deep text-ink-inverse border-brand-deep/20'
    : 'bg-surface text-brand-deep border-surface/35'

  return (
    <svg
      className={`btn-sweep-icon ${iconBox} ${colorBox} rounded-full border rotate-45 shrink-0`}
      viewBox="0 0 16 19"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * Single standardized button component for all of Mr Mart.
 * Automatic rule:
 * - showArrow / effect="sweep"  -> rounded-full + left-to-right liquid sweep & rotating arrow
 * - normal / effect="flood"     -> rounded-lg   + rising curved-wave flood fill
 */
const AnimatedButton = ({
  children,
  effect = 'flood',
  tone = 'dark',
  size = 'md',
  fullWidth = false,
  icon = null,
  showArrow = false,
  type = 'button',
  onClick,
  ariaLabel,
  className = '',
}) => {
  const isSweep = showArrow || effect === 'sweep'

  const effectClass = isSweep
    ? tone === 'lime'
      ? 'btn-sweep btn-sweep-lime'
      : 'btn-sweep btn-sweep-dark'
    : tone === 'lime'
    ? 'btn-flood btn-flood-lime'
    : tone === 'outline'
    ? 'btn-flood btn-flood-outline'
    : 'btn-flood btn-flood-dark'

  // Strict unified shape rule: rounded-full ONLY for arrow/sweep buttons, rounded-lg for all normal buttons
  const radiusClass = isSweep ? 'rounded-full' : 'rounded-lg'

  const sizeClass = isSweep
    ? size === 'sm'
      ? 'h-10 pl-4 pr-1.5 text-xs gap-2.5'
      : size === 'lg'
      ? 'h-12 pl-5 pr-2 text-[13.5px] gap-3'
      : 'h-11 pl-5 pr-2 text-xs sm:text-sm gap-2.5'
    : size === 'sm'
    ? 'h-9 px-4 text-xs gap-1.5'
    : size === 'lg'
    ? 'h-11 px-6 text-sm gap-2'
    : 'h-10 px-5 text-xs sm:text-[13px] gap-1.5'

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${effectClass} ${radiusClass} ${sizeClass} ${
        fullWidth ? 'w-full' : 'w-fit'
      } inline-flex items-center justify-center font-bold shrink-0 ${className}`}
    >
      {icon && <span className="inline-flex items-center shrink-0">{icon}</span>}
      <span>{children}</span>
      {isSweep && showArrow && (
        <ArrowCircleSvg size={size === 'sm' ? 'sm' : 'md'} dark={tone === 'lime'} />
      )}
    </button>
  )
}

export default AnimatedButton
