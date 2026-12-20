import React, { useEffect, useState } from 'react'
import popupImg from '../assets/HomePageAssets/popup-1.png'
import basketImg from '../assets/HomePageAssets/banner-3-nobg.png'
import berryImg from '../assets/HomePageAssets/cat-2.png'
import orangeImg from '../assets/HomePageAssets/thumbnail-12.jpg'

const Loader = ({ onFinish }) => {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    window.__lenis?.stop?.()

    const exitTimer = setTimeout(() => setExiting(true), 1250)
    const doneTimer = setTimeout(() => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      window.__lenis?.start?.()
      onFinish?.()
    }, 1700)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      window.__lenis?.start?.()
    }
  }, [onFinish])

  return (
    <div
      aria-label="Loading Mr Mart"
      role="status"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-deep overflow-hidden transition-all duration-500 ${
        exiting ? 'opacity-0 pointer-events-none scale-[1.03]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Atmospheric blurred grocery photography layers */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={popupImg}
          alt=""
          className="absolute -left-24 -top-20 w-[420px] sm:w-[540px] opacity-40 blur-[52px] scale-110 select-none"
        />
        <img
          src={basketImg}
          alt=""
          className="absolute -right-24 -bottom-16 w-[440px] sm:w-[560px] opacity-35 blur-[58px] scale-110 select-none"
        />
        <img
          src={berryImg}
          alt=""
          className="absolute right-[15%] top-[12%] w-[260px] opacity-30 blur-[48px] select-none"
        />
        <img
          src={orangeImg}
          alt=""
          className="absolute left-[18%] bottom-[12%] w-[280px] opacity-20 blur-[54px] select-none"
        />
        <div className="absolute inset-0 bg-brand-deep/65 backdrop-blur-2xl" />
      </div>

      {/* Center signature 3-dot geometric loader in brand palette */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="flex items-center gap-3">
          {/* Dot 1: Lime -> Orange gradient */}
          <span
            className="w-6 h-6 rounded-full loader-dot-1 shadow-[0_0_24px_rgba(180,233,108,0.45)]"
            style={{
              background:
                'linear-gradient(135deg, var(--color-brand-accent) 0%, var(--color-badge-sale) 100%)',
            }}
          />
          {/* Dot 2: Split half circle (lime / orange) */}
          <span
            className="w-6 h-6 rounded-full loader-dot-2 shadow-[0_0_24px_rgba(230,138,62,0.45)]"
            style={{
              background:
                'linear-gradient(90deg, var(--color-badge-sale) 50%, var(--color-brand-accent) 50%)',
            }}
          />
          {/* Dot 3: Ring (lime border, warm orange core) */}
          <span
            className="w-6 h-6 rounded-full loader-dot-3 flex items-center justify-center border-[4px] border-brand-accent bg-transparent shadow-[0_0_24px_rgba(180,233,108,0.4)]"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-badge-sale" />
          </span>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ink-inverse-muted">
          Mr <span className="text-brand-accent">Mart</span>
        </p>
      </div>
    </div>
  )
}

export default Loader
