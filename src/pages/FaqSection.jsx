import React, { useState } from 'react'
import AnimatedButton from '../utilities/AnimatedButton'
import { faqs } from '../data/catalog'

const FaqSection = ({ onContactClick }) => {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faqs" className="px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20 scroll-mt-28">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-primary">
            Help Center
          </p>
          <h2 className="mt-1 text-2xl sm:text-[1.95rem] font-extrabold text-ink tracking-tight">
            Answers to Common Questions
          </h2>
        </div>

        <div className="mt-8 flex flex-col divide-y divide-border-soft border border-border-soft rounded-xl bg-surface overflow-hidden shadow-[var(--shadow-card)]">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <div
                key={item.q}
                className={`transition-colors duration-300 ${
                  isOpen ? 'bg-surface-soft/80' : 'bg-surface hover:bg-surface-soft/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span
                    className={`text-sm sm:text-[15px] font-bold transition-colors ${
                      isOpen ? 'text-brand-deep' : 'text-ink'
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-brand-deep text-brand-accent rotate-180'
                        : 'bg-surface-muted text-ink-muted'
                    }`}
                  >
                    <i className="ri-arrow-down-s-line text-lg" />
                  </span>
                </button>

                <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <div className="px-6 pb-5 pt-0.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Support Callout */}
        <div className="mt-6 rounded-xl bg-surface-soft border border-border-soft px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-ink">Still have questions?</p>
            <p className="text-xs text-ink-muted mt-0.5">
              Our care team is available daily from 8:00 AM – 10:00 PM.
            </p>
          </div>
          <AnimatedButton
            effect="flood"
            tone="dark"
            onClick={onContactClick}
          >
            Contact Support
          </AnimatedButton>
        </div>
      </div>
    </section>
  )
}

export default FaqSection
