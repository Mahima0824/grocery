import React, { useState } from 'react'
import AnimatedButton from '../utilities/AnimatedButton'
import banner3NoBg from '../assets/HomePageAssets/banner-3-nobg.png'
import popupImg from '../assets/HomePageAssets/popup-1.png'

const ContactSection = ({ onSubscribe }) => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    onSubscribe?.(`Welcome! 20% cashback code sent to ${email.trim()}`)
    setEmail('')
  }

  return (
    <section id="newsletter" className="px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20 scroll-mt-28">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-pastel-sage via-surface-soft to-pastel-peach border border-border-soft shadow-[var(--shadow-card)] py-12 sm:py-14 px-6 sm:px-10">
        {/* Left & Right Transparent Framing Produce Cutouts */}
        <img
          src={banner3NoBg}
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute -left-8 -bottom-4 w-[240px] lg:w-[290px] object-contain drop-shadow-[0_14px_20px_rgba(10,70,59,0.16)] pointer-events-none select-none"
        />
        <img
          src={popupImg}
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute -right-6 -bottom-5 w-[220px] lg:w-[270px] object-contain drop-shadow-[0_14px_20px_rgba(10,70,59,0.14)] pointer-events-none select-none"
        />

        {/* Centered Headline & Pill Form */}
        <div className="relative z-10 max-w-lg mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface text-brand-primary text-[11px] font-bold border border-border-soft">
            <i className="ri-sparkling-2-fill text-badge-sale" /> Members Only
          </span>
          <h2 className="mt-3 text-2xl sm:text-[2.1rem] font-extrabold text-ink leading-[1.16] tracking-tight">
            Get <span className="text-brand-primary">20% Cashback</span> on Fresh Grocery Orders
          </h2>
          <p className="mt-2.5 text-xs sm:text-sm text-ink-secondary">
            Sign up for seasonal drops, weekly bundles, and member-only savings.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 max-w-md mx-auto bg-surface border border-border-soft rounded-xl p-1.5 pl-4 flex items-center gap-2 shadow-[var(--shadow-pill)] focus-within:border-brand-primary transition-colors"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-ink placeholder:text-ink-muted outline-none"
            />
            <AnimatedButton
              effect="flood"
              tone="lime"
              type="submit"
            >
              Subscribe
            </AnimatedButton>
          </form>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
