import React from 'react'

const NavbarCategory = ({ img, head, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="border border-border-soft bg-surface hover:bg-pastel-lavender hover:border-border-strong flex gap-2.5 items-center p-2.5 px-3 rounded-xl w-full text-left transition-all duration-200"
    >
      <div className="w-9 h-9 rounded-lg bg-surface-muted flex items-center justify-center shrink-0">
        <img src={img} alt={head} className="w-6 h-6 object-contain" />
      </div>
      <span className="whitespace-nowrap text-sm font-medium text-ink capitalize">{head}</span>
    </button>
  )
}

export default NavbarCategory
