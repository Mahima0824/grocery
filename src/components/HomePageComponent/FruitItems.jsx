import React, { forwardRef } from 'react'

const FruitItems = forwardRef(({ img, head, quantity, active, onClick }, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className={`group rounded-lg w-full h-[232px] sm:h-[246px] flex flex-col items-center justify-start px-3 pt-5 pb-4 transition-all duration-200 border shrink-0 focus:outline-none ${
        active
          ? 'bg-surface border-brand-primary/50 shadow-[var(--shadow-card-hover)] -translate-y-1'
          : 'bg-surface-soft border-border-soft hover:bg-surface hover:border-border-strong hover:shadow-[var(--shadow-card)] hover:-translate-y-1'
      }`}
    >
      <div className="w-[120px] h-[120px] sm:w-[136px] sm:h-[136px] flex items-center justify-center shrink-0 overflow-hidden">
        <img
          src={img}
          alt={head}
          className="w-full h-full object-contain scale-[1.06] mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-[1.15]"
        />
      </div>

      <h5 className="text-[14px] sm:text-[15px] font-bold text-ink mt-3 leading-snug text-center line-clamp-2 min-h-[2.5rem] flex items-center justify-center">
        {head}
      </h5>

      {quantity && (
        <span className="text-xs text-ink-muted mt-auto pt-1">{quantity}</span>
      )}
    </button>
  )
})

FruitItems.displayName = 'FruitItems'

export default FruitItems
