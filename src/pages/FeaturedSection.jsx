import React, { useRef, useState } from 'react'
import FruitItems from '../components/HomePageComponent/FruitItems'

import cat1 from '../assets/HomePageAssets/cat-1.png'   // Cabbage (Fresh Vegetables)
import cat2 from '../assets/HomePageAssets/cat-2.png'   // Strawberries (Organic Fruits)
import cat3 from '../assets/HomePageAssets/cat-3.png'   // Grains & Pulses
import cat4 from '../assets/HomePageAssets/cat-4.png'   // Black Plum
import cat9 from '../assets/HomePageAssets/cat-9.png'   // Red Apple
import cat11 from '../assets/HomePageAssets/cat-11.png' // Persimmon Peach
import cat12 from '../assets/HomePageAssets/cat-12.png' // Kiwi
import cat13 from '../assets/HomePageAssets/cat-13.png' // Bakery & Deli
import prod13 from '../assets/HomePageAssets/product-13-1.jpg' // Tangerine Lemonade (Beverages)
import prod11 from '../assets/HomePageAssets/product-11-1.jpg' // Gelato (Dairy & Frozen)

const categories = [
  { img: cat2, head: 'Organic Fruits', quantity: '24 items', filter: 'Fruits' },
  { img: cat1, head: 'Fresh Vegetables', quantity: '32 items', filter: 'Vegetables' },
  { img: prod11, head: 'Dairy & Frozen', quantity: '18 items', filter: 'Dairy' },
  { img: cat13, head: 'Bakery & Deli', quantity: '16 items', filter: 'Bakery' },
  { img: cat3, head: 'Pantry & Grains', quantity: '28 items', filter: 'Pantry' },
  { img: prod13, head: 'Beverages', quantity: '22 items', filter: 'Beverages' },
  { img: cat9, head: 'Fresh Apples', quantity: '15 items', filter: 'Fruits' },
  { img: cat12, head: 'Exotic Kiwi', quantity: '12 items', filter: 'Fruits' },
  { img: cat11, head: 'Sweet Peach', quantity: '19 items', filter: 'Fruits' },
  { img: cat4, head: 'Black Plum', quantity: '14 items', filter: 'Fruits' },
]

const FeaturedSection = ({ selectedCategory, onCategorySelect }) => {
  const scrollContainerRef = useRef(null)
  const [highlightedIdx, setHighlightedIdx] = useState(2)

  const scrollByAmount = (direction) => {
    const el = scrollContainerRef.current
    if (!el) return
    el.scrollBy({
      left: direction * 260,
      behavior: 'smooth',
    })
  }

  return (
    <section id="featured-categories" className="px-4 sm:px-6 lg:px-10 pt-10 sm:pt-12 pb-6">
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="grid grid-flow-col auto-cols-[44%] sm:auto-cols-[31%] md:auto-cols-[22%] lg:auto-cols-[15.6%] gap-4 overflow-x-auto no-scrollbar py-2 scroll-smooth"
        >
          {categories.map((cat, idx) => (
            <FruitItems
              key={cat.head}
              img={cat.img}
              head={cat.head}
              quantity={cat.quantity}
              active={
                highlightedIdx === idx ||
                (selectedCategory !== 'All Deals' &&
                  selectedCategory !== 'All' &&
                  cat.filter === selectedCategory &&
                  idx < 6)
              }
              onClick={() => {
                setHighlightedIdx(idx)
                onCategorySelect?.(cat.filter)
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Previous categories"
          className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-border-soft text-ink-secondary hover:text-brand-primary hover:border-border-strong shadow-[var(--shadow-pill)] absolute -left-3 top-1/2 -translate-y-1/2 z-10 transition-colors"
        >
          <i className="ri-arrow-left-s-line text-xl" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Next categories"
          className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-surface border border-border-soft text-ink-secondary hover:text-brand-primary hover:border-border-strong shadow-[var(--shadow-pill)] absolute -right-3 top-1/2 -translate-y-1/2 z-10 transition-colors"
        >
          <i className="ri-arrow-right-s-line text-xl" />
        </button>
      </div>
    </section>
  )
}

export default FeaturedSection
