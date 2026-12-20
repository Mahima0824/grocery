import React, { useEffect, useRef, useState } from "react";
import BrandLogo from "./BrandLogo";
import AnimatedButton from "./AnimatedButton";
import NavbarCategory from "./NavbarCategory";
import cat1 from "../assets/HomePageAssets/category-1.svg";
import cat2 from "../assets/HomePageAssets/category-2.svg";
import cat4 from "../assets/HomePageAssets/category-4.svg";
import cat7 from "../assets/HomePageAssets/category-7.svg";
import cat8 from "../assets/HomePageAssets/category-8.svg";
import cat9 from "../assets/HomePageAssets/category-9.svg";
import cat10 from "../assets/HomePageAssets/category-10.svg";

const locations = [
  "New York City, USA",
  "Mumbai, India",
  "London, UK",
  "Toronto, Canada",
];

const categoryMenu = [
  { img: cat9, head: "Fresh Fruits", value: "Fruits" },
  { img: cat8, head: "Vegetables", value: "Vegetables" },
  { img: cat1, head: "Dairy & Frozen", value: "Dairy" },
  { img: cat4, head: "Beverages", value: "Beverages" },
  { img: cat7, head: "Bakery & Snacks", value: "Snacks" },
  { img: cat10, head: "Tea & Coffee", value: "Tea & Coffee" },
];

const productMenu = [
  { label: "Today's Fresh Deals", href: "#todays-deals" },
  { label: "Best Deals For You", href: "#best-deals" },
  { label: "Daily Essentials", href: "#daily-essentials" },
  { label: "Limited Products", href: "#limited-products" },
  { label: "Monthly Bundle", href: "#monthly-deal" },
];

const Navbar = ({
  cartCount = 3,
  wishlistCount = 2,
  searchQuery = "",
  onSearchChange,
  onSearchSubmit,
  onCategorySelect,
}) => {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(locations[0]);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [countdown, setCountdown] = useState({ hrs: 12, mins: 45, secs: 30 });

  const navRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hrs > 0) return { hrs: prev.hrs - 1, mins: 59, secs: 59 };
        return { hrs: 23, mins: 59, secs: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setLocationOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setOpenDropdown(null);
        setLocationOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.__lenis?.stop?.();
    } else {
      document.body.style.overflow = "";
      window.__lenis?.start?.();
    }
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start?.();
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    const el = document.querySelector(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -96 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearchSubmit) onSearchSubmit(searchQuery);
  };

  return (
    <>
      {/* Top Announcement Bar — scrolls away cleanly so header never clips */}
      {showAnnouncement && (
        <div className="w-full bg-brand-deep text-ink-inverse relative border-b border-surface/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-center gap-2 text-[12px] font-medium pr-10">
            <i className="ri-sparkling-2-fill text-brand-accent text-xs shrink-0" />
            <p className="truncate">
              <span className="font-semibold">FREE delivery</span> &amp;{" "}
              <span className="text-brand-accent font-semibold">
                40% Discount
              </span>{" "}
              for your next 3 orders
              <span className="hidden sm:inline text-ink-inverse-muted ml-2">
                · Ends in
              </span>
              <span className="hidden sm:inline-flex items-center ml-1.5 px-2 py-0.5 rounded-full bg-surface/12 text-brand-accent font-bold tabular-nums text-[11px] tracking-wide">
                {String(countdown.hrs).padStart(2, "0")}h :{" "}
                {String(countdown.mins).padStart(2, "0")}m :{" "}
                {String(countdown.secs).padStart(2, "0")}s
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-ink-inverse-muted hover:text-ink-inverse hover:bg-surface/10 transition-colors"
          >
            <i className="ri-close-line text-sm" />
          </button>
        </div>
      )}

      {/* Sticky Main Header */}
      <header
        ref={navRef}
        className="w-full sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border-soft shadow-[0_1px_12px_rgba(10,70,59,0.05)]"
      >
        {/* Primary Row */}
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 h-[62px] sm:h-[70px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-lg bg-surface-muted border border-border-soft text-ink flex items-center justify-center hover:bg-pastel-lavender transition-colors"
            >
              <i className="ri-menu-2-line text-lg" />
            </button>
            <BrandLogo
              onClick={() =>
                window.__lenis
                  ? window.__lenis.scrollTo(0)
                  : window.scrollTo({ top: 0, behavior: "smooth" })
              }
            />
          </div>

          {/* Center: Executive Search Pill */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-[540px] h-11 items-center bg-surface-soft border border-border-soft hover:border-border-strong focus-within:border-brand-primary focus-within:bg-surface focus-within:ring-4 focus-within:ring-pastel-lavender rounded-xl pl-4 pr-1.5 transition-all duration-200"
          >
            <i className="ri-search-line text-ink-muted text-[15px] mr-2.5 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search fresh produce, brands or categories..."
              className="flex-1 min-w-0 bg-transparent text-[13.5px] text-ink placeholder:text-ink-muted outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange?.("")}
                aria-label="Clear search"
                className="text-ink-muted hover:text-ink mr-1.5"
              >
                <i className="ri-close-circle-fill text-base" />
              </button>
            )}
            <AnimatedButton
              effect="flood"
              tone="dark"
              size="sm"
              type="submit"
              ariaLabel="Search"
              className="!h-8 !px-4"
            >
              Search
            </AnimatedButton>
          </form>

          {/* Right: Location + Clean Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Location Pill */}
            <div className="relative hidden xl:block mr-1">
              <button
                type="button"
                onClick={() => {
                  setLocationOpen((prev) => !prev);
                  setOpenDropdown(null);
                }}
                className="h-9 flex items-center gap-1.5 px-3 rounded-full border border-border-soft bg-surface-soft hover:border-border-strong hover:bg-surface text-[12.5px] font-semibold text-ink-secondary hover:text-ink transition-all"
              >
                <i className="ri-map-pin-2-line text-brand-primary text-sm" />
                <span>{selectedLocation}</span>
                <i
                  className={`ri-arrow-down-s-line text-ink-muted text-sm transition-transform ${
                    locationOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {locationOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-surface border border-border-soft rounded-2xl shadow-[var(--shadow-card-hover)] p-1.5 z-50">
                  <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    Deliver to
                  </p>
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(loc);
                        setLocationOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-[13px] flex items-center justify-between transition-colors ${
                        selectedLocation === loc
                          ? "bg-pastel-lavender text-brand-deep font-semibold"
                          : "text-ink-secondary hover:bg-surface-muted"
                      }`}
                    >
                      <span>{loc}</span>
                      {selectedLocation === loc && (
                        <i className="ri-check-line text-brand-primary font-bold" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Subtle divider */}
            <div className="hidden xl:block h-5 w-px bg-border-soft mr-0.5" />

            {/* Wishlist */}
            <button
              type="button"
              onClick={() => scrollToSection("#best-deals")}
              aria-label="Wishlist"
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border-soft bg-surface hover:bg-surface-soft hover:border-border-strong text-ink-secondary hover:text-ink flex items-center justify-center transition-all"
            >
              <i className="ri-heart-3-line text-[17px] sm:text-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] sm:min-w-[18px] sm:h-[18px] px-1 rounded-full bg-badge-hot text-ink-inverse text-[9.5px] sm:text-[10px] font-bold flex items-center justify-center ring-2 ring-surface">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart — compact circle on mobile, pill with label on sm+ */}
            <button
              type="button"
              onClick={() => scrollToSection("#todays-deals")}
              aria-label="Shopping cart"
              className="relative w-9 h-9 sm:w-auto sm:h-10 sm:px-3.5 rounded-full border border-border-soft bg-surface hover:bg-pastel-lavender hover:border-pastel-lavender-strong text-ink flex items-center justify-center sm:gap-2 transition-all"
            >
              <i className="ri-shopping-basket-2-line text-[17px] sm:text-[18px] text-brand-deep" />
              <span className="hidden sm:inline text-[12.5px] font-bold text-ink">
                Cart
              </span>
              <span className="absolute -top-1 -right-1 sm:static min-w-[17px] h-[17px] sm:min-w-[20px] sm:h-[20px] px-1 rounded-full bg-brand-accent text-ink text-[9.5px] sm:text-[10px] font-extrabold flex items-center justify-center ring-2 ring-surface sm:ring-0">
                {cartCount}
              </span>
            </button>

            {/* Account Pill */}
            <button
              type="button"
              aria-label="Account"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-deep hover:bg-brand-primary text-brand-accent border border-brand-deep flex items-center justify-center text-xs font-extrabold tracking-wide transition-colors"
            >
              <i className="ri-user-3-line text-[16px] sm:text-[17px]" />
            </button>
          </div>
        </div>

        {/* Sub Navigation Row (Desktop) */}
        <div className="hidden lg:block border-t border-border-soft/80 bg-surface">
          <div className="max-w-[1440px] mx-auto px-10 h-11 flex items-center justify-between text-[13px]">
            <nav className="flex items-center gap-7 h-full">
              <button
                type="button"
                onClick={() => scrollToSection("#best-deals")}
                className="relative h-full flex items-center font-bold text-brand-deep"
              >
                <span>Shop</span>
                <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-t-full bg-brand-primary" />
              </button>

              {/* Products Dropdown */}
              <div className="relative h-full flex items-center">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) =>
                      prev === "products" ? null : "products",
                    )
                  }
                  className="flex items-center gap-1 font-medium text-ink-secondary hover:text-brand-deep transition-colors"
                >
                  <span>Products</span>
                  <i
                    className={`ri-arrow-down-s-line text-[15px] transition-transform ${
                      openDropdown === "products" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openDropdown === "products" && (
                  <div className="absolute left-0 top-full mt-1 w-56 bg-surface border border-border-soft rounded-2xl shadow-[var(--shadow-card-hover)] p-2 z-50">
                    {productMenu.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => scrollToSection(item.href)}
                        className="w-full text-left px-3 py-2 rounded-xl text-[13px] font-medium text-ink-secondary hover:bg-pastel-lavender hover:text-brand-deep transition-colors"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Category Dropdown */}
              <div className="relative h-full flex items-center">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) =>
                      prev === "category" ? null : "category",
                    )
                  }
                  className="flex items-center gap-1 font-medium text-ink-secondary hover:text-brand-deep transition-colors"
                >
                  <span>Category</span>
                  <i
                    className={`ri-arrow-down-s-line text-[15px] transition-transform ${
                      openDropdown === "category" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openDropdown === "category" && (
                  <div className="absolute left-0 top-full mt-1 w-[400px] bg-surface border border-border-soft rounded-2xl shadow-[var(--shadow-card-hover)] p-3 z-50 grid grid-cols-2 gap-2">
                    {categoryMenu.map((item) => (
                      <NavbarCategory
                        key={item.head}
                        img={item.img}
                        head={item.head}
                        onClick={() => {
                          setOpenDropdown(null);
                          onCategorySelect?.(item.value);
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection("#todays-deals")}
                className="font-medium text-ink-secondary hover:text-brand-deep transition-colors flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-badge-hot" />
                <span>Deals &amp; Offers</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("#daily-essentials")}
                className="font-medium text-ink-secondary hover:text-brand-deep transition-colors"
              >
                Delivery
              </button>
            </nav>

            <div className="flex items-center gap-5 text-[12.5px] font-medium text-ink-muted">
              <button
                type="button"
                onClick={() => scrollToSection("#daily-essentials")}
                className="hover:text-brand-deep transition-colors"
              >
                Returns
              </button>
              <span className="h-3 w-px bg-border-soft" />
              <button
                type="button"
                onClick={() => scrollToSection("#faqs")}
                className="hover:text-brand-deep transition-colors"
              >
                FAQs
              </button>
              <span className="h-3 w-px bg-border-soft" />
              <button
                type="button"
                onClick={() => scrollToSection("#footer")}
                className="hover:text-brand-deep transition-colors flex items-center gap-1"
              >
                <i className="ri-customer-service-2-line text-brand-primary text-sm" />
                <span>Help &amp; Support</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Smooth Slide-In Mobile Drawer (always mounted for silky open/close) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ease-out ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Backdrop fade */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="absolute inset-0 bg-brand-deep/45 backdrop-blur-[2px]"
        />

        {/* Sliding drawer panel */}
        <aside
          data-lenis-prevent
          className={`absolute top-0 left-0 h-full w-[84%] max-w-[330px] bg-surface shadow-2xl flex flex-col p-5 overflow-y-auto transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between pb-4 border-b border-border-soft">
            <BrandLogo size="sm" onClick={() => setMobileMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="w-9 h-9 rounded-full bg-surface-muted hover:bg-pastel-lavender text-ink flex items-center justify-center transition-colors"
            >
              <i className="ri-close-line text-lg" />
            </button>
          </div>

          <form
            onSubmit={(e) => {
              handleSearch(e);
              setMobileMenuOpen(false);
            }}
            className="mt-4 relative"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search groceries..."
              className="w-full bg-surface-soft border border-border-soft rounded-full py-2.5 pl-4 pr-10 text-sm text-ink placeholder:text-ink-muted outline-none focus:border-brand-primary"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-secondary"
            >
              <i className="ri-search-line" />
            </button>
          </form>

          <nav className="mt-6 flex flex-col gap-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted px-3 mb-1">
              Menu
            </p>
            {[
              { label: "Shop All Products", target: "#best-deals" },
              { label: "Categories", target: "#featured-categories" },
              { label: "Today's Fresh Deals", target: "#todays-deals" },
              { label: "Daily Essentials", target: "#daily-essentials" },
              { label: "Limited Products", target: "#limited-products" },
              { label: "FAQs", target: "#faqs" },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection(item.target)}
                className="text-left px-3 py-2.5 rounded-lg font-medium text-[14.5px] text-ink hover:bg-pastel-lavender hover:text-brand-deep transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <i className="ri-arrow-right-s-line text-ink-muted" />
              </button>
            ))}
          </nav>

          <div className="mt-6 pt-5 border-t border-border-soft">
            <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted px-3 mb-2">
              Delivery Location
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {locations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setSelectedLocation(loc)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm border transition-colors ${
                    selectedLocation === loc
                      ? "bg-pastel-lavender border-brand-primary/40 text-brand-deep font-semibold"
                      : "bg-surface-soft border-border-soft text-ink-secondary hover:bg-surface-muted"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <i className="ri-map-pin-2-line text-brand-primary" />
                    {loc}
                  </span>
                  {selectedLocation === loc && (
                    <i className="ri-check-line text-brand-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6 text-xs text-ink-muted px-3">
            © {new Date().getFullYear()} Mr Mart. Fresh organic groceries.
          </div>
        </aside>
      </div>
    </>
  );
};

export default Navbar;
