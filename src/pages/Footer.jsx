import React from 'react'
import BrandLogo from '../utilities/BrandLogo'
import popupImg from '../assets/HomePageAssets/popup-1.png'
import basketImg from '../assets/HomePageAssets/banner-3-nobg.png'
import bottleImg from '../assets/HomePageAssets/banner-2-nobg.png'
import berryImg from '../assets/HomePageAssets/cat-2.png'
import orangeImg from '../assets/HomePageAssets/thumbnail-12.jpg'

const aboutLinks = [
  { label: 'Our Store', href: '#best-deals' },
  { label: 'Farm Partners', href: '#shop-brands' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Customer Reviews', href: '#testimonials' },
  { label: 'Fresh Produce', href: '#featured-categories' },
  { label: 'Careers', href: '#footer' },
  { label: 'Beverages & Teas', href: '#pantry-deals' },
  { label: 'Snacks & Bakery', href: '#monthly-deal' },
]

const quickLinks = [
  { label: 'About Us', href: '#testimonials' },
  { label: "Today's Deals", href: '#todays-deals' },
  { label: 'Online Delivery', href: '#daily-essentials' },
  { label: 'Best Deals', href: '#best-deals' },
  { label: 'Limited Picks', href: '#limited-products' },
  { label: 'Privacy & Policy', href: '#footer' },
  { label: 'Payment Services', href: '#footer' },
  { label: 'Monthly Bundles', href: '#monthly-deal' },
]

const socials = [
  { icon: 'ri-facebook-fill', label: 'Facebook' },
  { icon: 'ri-twitter-x-line', label: 'Twitter' },
  { icon: 'ri-linkedin-fill', label: 'LinkedIn' },
  { icon: 'ri-instagram-line', label: 'Instagram' },
]

const Footer = () => {
  return (
    <footer
      id="footer"
      className="relative mt-12 bg-brand-deep text-ink-inverse overflow-hidden"
    >
      {/* Atmospheric blurred grocery photography peeking around edges */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src={basketImg}
          alt=""
          className="absolute -left-20 top-4 w-[310px] sm:w-[370px] opacity-45 blur-[22px] scale-105"
        />
        <img
          src={popupImg}
          alt=""
          className="absolute -right-16 -top-10 w-[300px] sm:w-[360px] opacity-40 blur-[26px] scale-110"
        />
        <img
          src={orangeImg}
          alt=""
          className="absolute left-[22%] -bottom-16 w-[230px] opacity-30 blur-[24px]"
        />
        <img
          src={berryImg}
          alt=""
          className="absolute left-[46%] -bottom-12 w-[200px] opacity-30 blur-[24px]"
        />
        <img
          src={bottleImg}
          alt=""
          className="absolute right-[18%] -bottom-14 w-[180px] opacity-35 blur-[26px]"
        />
        {/* Deep forest-green frosted overlay matching Mr Mart palette */}
        <div
          className="absolute inset-0 backdrop-blur-[2px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(10,70,59,0.88) 0%, rgba(10,70,59,0.84) 55%, rgba(10,56,47,0.92) 100%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand + About + Follow Us */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <BrandLogo
              size="lg"
              variant="light"
              onClick={() =>
                window.__lenis
                  ? window.__lenis.scrollTo(0)
                  : window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            />

            <p className="mt-5 text-[13.5px] sm:text-sm text-ink-inverse-muted max-w-[360px] leading-relaxed">
              At Mr Mart, we believe groceries are more than daily errands—they
              are the start of every fresh meal. Our passion lies in bringing
              farm-picked organic produce and pantry essentials straight to your
              door with speed and care.
            </p>

            <h4 className="mt-7 text-base font-bold text-ink-inverse">
              Follow Us
            </h4>
            <div className="mt-3.5 flex items-center gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href="#footer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-surface/15 hover:bg-brand-accent text-ink-inverse-muted hover:text-ink border border-surface/15 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <i className={`${social.icon} text-[15px]`} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: About Us */}
          <div className="lg:col-span-2">
            <h4 className="text-[16px] font-bold text-ink-inverse tracking-wide">
              About Us
            </h4>
            <ul className="mt-5 flex flex-col gap-3">
              {aboutLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2.5 text-[13.5px] text-ink-inverse-muted hover:text-brand-accent transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/80 shrink-0" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-[16px] font-bold text-ink-inverse tracking-wide">
              Quick Links
            </h4>
            <ul className="mt-5 flex flex-col gap-3">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2.5 text-[13.5px] text-ink-inverse-muted hover:text-brand-accent transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/80 shrink-0" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Mr Mart Info */}
          <div className="lg:col-span-3">
            <h4 className="text-[16px] font-bold text-ink-inverse tracking-wide">
              Mr Mart Info
            </h4>

            <div className="mt-5 flex flex-col gap-5 text-[13.5px] text-ink-inverse-muted leading-relaxed">
              <p>
                248 Orchard Lane, Brooklyn,
                <br />
                New York, NY 11201
              </p>

              <p>
                Monday - Sunday
                <br />
                08:00 AM - 10:00 PM
              </p>

              <div className="flex flex-col gap-1">
                <a
                  href="mailto:hello@mrmart.store"
                  className="hover:text-brand-accent transition-colors"
                >
                  hello@mrmart.store
                </a>
                <a
                  href="tel:+18005550194"
                  className="hover:text-brand-accent transition-colors"
                >
                  (+1) 800 555 0194
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 pt-6 border-t border-surface/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-ink-inverse-muted">
          <p>
            Copyright © {new Date().getFullYear()}{' '}
            <span className="font-bold text-brand-accent">Mr Mart</span>. Crafted with{' '}
            <i className="ri-heart-fill text-badge-hot align-middle ml-0.5" aria-hidden="true" />
          </p>

          <a
            href="#footer"
            className="hover:text-brand-accent transition-colors"
          >
            Terms Condition &amp; Policy
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
