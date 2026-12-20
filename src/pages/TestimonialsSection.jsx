import React, { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'

import avatarAarav from '../assets/avatars/avatar-aarav.jpg'
import avatarMaya from '../assets/avatars/avatar-maya.jpg'
import avatarDaniel from '../assets/avatars/avatar-daniel.jpg'
import avatarPriya from '../assets/avatars/avatar-priya.jpg'
import avatarLucas from '../assets/avatars/avatar-lucas.jpg'

import popupImg from '../assets/HomePageAssets/popup-1.png'
import basketImg from '../assets/HomePageAssets/banner-3-nobg.png'
import orangeImg from '../assets/HomePageAssets/thumbnail-12.jpg'

const reviews = [
  {
    name: 'Priya Nair',
    role: 'Food Blogger',
    lead: 'My go-to organic pantry!',
    quote:
      'From crisp trio bell peppers to small-batch pistachio butter, everything looks hand-selected. The same-day delivery window has saved so many last-minute dinners.',
    image: avatarPriya,
  },
  {
    name: 'Aarav Patel',
    role: 'Home Chef, Brooklyn',
    lead: 'Freshness every single week!',
    quote:
      'Mr Mart turned our grocery run into a five-minute habit. Every basket of strawberries, avocados, and greens arrives crisp, chilled, and thoughtfully packed in under two hours.',
    image: avatarAarav,
  },
  {
    name: 'Maya Lin',
    role: 'Nutritionist, Manhattan',
    lead: 'Quality you can taste instantly!',
    quote:
      'I love how easy it is to find certified organic snacks, herbal lattes, and seasonal fruit. The produce freshness genuinely rivals our weekend farmers market.',
    image: avatarMaya,
  },
  {
    name: 'Daniel Brooks',
    role: 'Verified Subscriber',
    lead: 'Unbeatable monthly savings!',
    quote:
      'Monthly bundles saved our family nearly 30% on pantry staples and organic coffee. Zero bruised fruit and super responsive support whenever we adjust a delivery window.',
    image: avatarDaniel,
  },
  {
    name: 'Lucas Rivera',
    role: 'Busy Parent, Queens',
    lead: 'Effortless & always on time!',
    quote:
      'Packing school lunches is so much simpler now. I reorder our weekly essentials in two clicks, and the insulated bags keep dairy and berries ice-cold on the porch.',
    image: avatarLucas,
  },
]

const TestimonialsSection = () => {
  const swiperRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleSelect = (idx) => {
    setActiveIndex(idx)
    swiperRef.current?.slideToLoop(idx)
  }

  // Always order the 5 avatars so the active portrait stays dead-center under the hairline
  const orderedSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = (activeIndex + offset + reviews.length) % reviews.length
    return { offset, idx, review: reviews[idx] }
  })

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden bg-brand-deep text-ink-inverse py-20 sm:py-24 lg:py-28 my-8"
    >
      {/* Atmospheric blurred grocery backdrop */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src={popupImg}
          alt=""
          className="absolute -right-24 -bottom-24 w-[420px] sm:w-[520px] opacity-40 blur-[48px]"
        />
        <img
          src={basketImg}
          alt=""
          className="absolute -left-24 -top-20 w-[380px] sm:w-[460px] opacity-30 blur-[52px]"
        />
        <img
          src={orangeImg}
          alt=""
          className="absolute right-[18%] top-[10%] w-[240px] opacity-20 blur-[50px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(10,70,59,0.72) 0%, rgba(10,54,46,0.94) 72%, rgba(8,40,34,0.98) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Heading + Ornamental Leaf Divider */}
        <h2 className="text-3xl sm:text-[2.35rem] font-extrabold tracking-tight text-ink-inverse">
          Shopper Feedback
        </h2>
        <div className="mt-3.5 flex items-center justify-center gap-3.5">
          <span className="w-16 sm:w-20 h-px bg-brand-accent/45" />
          <i className="ri-leaf-fill text-brand-accent text-base" aria-hidden="true" />
          <span className="w-16 sm:w-20 h-px bg-brand-accent/45" />
        </div>

        {/* Large subtle opening quote mark */}
        <i
          className="ri-double-quotes-l text-6xl sm:text-7xl text-surface/10 leading-none block mt-8 mb-3 select-none"
          aria-hidden="true"
        />

        {/* Swiper Slide Area */}
        <Swiper
          modules={[Autoplay, EffectFade, Keyboard]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={650}
          loop
          keyboard={{ enabled: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="w-full"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.name}>
              <div className="px-2 sm:px-6 pb-2">
                <p className="text-base sm:text-xl italic leading-relaxed text-ink-inverse/90 max-w-2xl mx-auto font-normal">
                  &ldquo;
                  <strong className="font-bold not-italic text-ink-inverse">
                    {review.lead}
                  </strong>{' '}
                  {review.quote}&rdquo;
                </p>

                <div className="mt-8">
                  <p className="text-lg sm:text-xl font-bold text-ink-inverse">
                    {review.name}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-inverse-muted mt-1">
                    {review.role}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Vertical hairline connector directly over active portrait */}
        <div className="mx-auto my-7 w-px h-10 bg-surface/25" aria-hidden="true" />

        {/* Centered Shrinking Real-Portrait Avatar Strip */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-7">
          {orderedSlots.map(({ offset, idx, review }) => {
            const dist = Math.abs(offset)
            const isActive = dist === 0
            const frameClass =
              dist === 0
                ? 'w-[72px] h-[72px] sm:w-[96px] sm:h-[96px] ring-[3px] ring-surface ring-offset-[4px] ring-offset-brand-deep opacity-100 scale-100 shadow-[0_14px_34px_rgba(180,233,108,0.28)]'
                : dist === 1
                ? 'w-11 h-11 sm:w-14 sm:h-14 opacity-45 grayscale hover:opacity-85 hover:grayscale-0'
                : 'w-8 h-8 sm:w-10 sm:h-10 opacity-25 grayscale hover:opacity-65 hover:grayscale-0'

            return (
              <button
                key={review.name}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`Read review from ${review.name}`}
                aria-pressed={isActive}
                className={`${frameClass} relative rounded-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] shrink-0 focus:outline-none bg-brand-primary`}
              >
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-full h-full object-cover object-top select-none"
                />
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
