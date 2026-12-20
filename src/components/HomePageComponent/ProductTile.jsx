import React, { useState } from "react";
import AnimatedButton from "../../utilities/AnimatedButton";

/**
 * Reusable ProductTile with 5 distinct UI variants so every section has its own look
 * and avoids repeating heavy "Add to Cart" button walls across the entire page.
 *
 * Variants:
 * - "minimal-plus" : Airy centered/left gallery card with compact "+" button beside price + hover Quick Add
 * - "hover-reveal" : Clean editorial card; Add to Cart bar reveals smoothly on hover (stays visible if qty > 0)
 * - "outlined"     : Crisp retail card with pack-size selector & outlined "Add" button
 * - "horizontal"   : Spacious side-by-side horizontal magazine card (image left, copy + pill button right)
 * - "value"        : Compact bundle/saver card with savings tag & lime pill "Add" button
 */
const ProductTile = ({
  id,
  img,
  unit,
  category,
  name,
  price,
  oldPrice,
  badge,
  isNew,
  options,
  variant = "minimal-plus",
  quantity = 0,
  wishlisted = false,
  onAdd,
  onDecrement,
  onRemove,
  onToggleWishlist,
}) => {
  const [selectedOption, setSelectedOption] = useState(options?.[0] || unit);

  const savings =
    oldPrice && Number(oldPrice) > Number(price)
      ? (Number(oldPrice) - Number(price)).toFixed(2)
      : null;

  const renderBadge = (compact = false) => {
    if (!badge && !isNew) return null;
    return (
      <div className="absolute top-0 left-0 z-20 flex items-start gap-1">
        {badge && (
          <span
            className={`badge-leaf bg-badge-sale text-ink-inverse font-bold tracking-wide shadow-xs ${
              compact ? "px-2.5 py-1 text-[10px]" : "px-3.5 py-1.5 text-[11px]"
            }`}
          >
            {badge}
          </span>
        )}
        {isNew && !badge?.toLowerCase().includes("new") && (
          <span className="badge-leaf bg-brand-accent text-ink px-2 py-0.5 text-[9.5px] font-bold mt-1">
            NEW
          </span>
        )}
      </div>
    );
  };

  const renderWishlist = () => (
    <button
      type="button"
      onClick={() => onToggleWishlist?.(id, name)}
      aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      className={`absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
        wishlisted
          ? "bg-pastel-blush text-badge-hot"
          : "bg-surface-muted/85 text-ink-muted hover:bg-pastel-blush hover:text-badge-hot"
      }`}
    >
      <i
        className={
          wishlisted ? "ri-heart-3-fill text-sm" : "ri-heart-3-line text-sm"
        }
      />
    </button>
  );

  const renderMiniStepper = (accent = false) => (
    <div
      className={`inline-flex items-center gap-1 rounded-full px-1 h-9 font-bold text-xs ${
        accent
          ? "bg-brand-accent text-ink"
          : "bg-pastel-lavender border border-pastel-lavender-strong text-brand-deep"
      }`}
    >
      <button
        type="button"
        onClick={() => onDecrement?.(id)}
        aria-label={`Decrease quantity of ${name}`}
        className="w-7 h-7 rounded-full bg-surface hover:bg-surface-soft flex items-center justify-center transition-colors shadow-xs"
      >
        <i className="ri-subtract-line text-xs" />
      </button>
      <span className="tabular-nums min-w-[16px] text-center">{quantity}</span>
      <button
        type="button"
        onClick={() => onAdd?.(id, name)}
        aria-label={`Increase quantity of ${name}`}
        className="w-7 h-7 rounded-full bg-surface hover:bg-surface-soft flex items-center justify-center transition-colors shadow-xs"
      >
        <i className="ri-add-line text-xs" />
      </button>
    </div>
  );

  const renderFullStepper = () => (
    <div className="flex items-center gap-1.5 w-full">
      <div className="flex-1 flex items-center justify-between bg-pastel-lavender border border-pastel-lavender-strong rounded-xl px-1.5 h-10 text-brand-deep font-bold text-sm">
        <button
          type="button"
          onClick={() => onDecrement?.(id)}
          aria-label={`Decrease quantity of ${name}`}
          className="w-7 h-7 rounded-lg bg-surface hover:bg-surface-soft flex items-center justify-center transition-colors shadow-xs"
        >
          <i className="ri-subtract-line text-sm" />
        </button>
        <span className="tabular-nums px-1 text-[13px]">{quantity}</span>
        <button
          type="button"
          onClick={() => onAdd?.(id, name)}
          aria-label={`Increase quantity of ${name}`}
          className="w-7 h-7 rounded-lg bg-surface hover:bg-surface-soft flex items-center justify-center transition-colors shadow-xs"
        >
          <i className="ri-add-line text-sm" />
        </button>
      </div>
      <button
        type="button"
        onClick={() => onRemove?.(id, name)}
        aria-label={`Remove ${name} from cart`}
        className="w-10 h-10 rounded-xl bg-surface-muted border border-border-soft text-ink-muted hover:bg-pastel-blush hover:text-badge-hot flex items-center justify-center transition-colors shrink-0"
      >
        <i className="ri-delete-bin-6-line text-sm" />
      </button>
    </div>
  );

  /* =========================================================
     VARIANT 4: HORIZONTAL (Fresh Pantry & Brew Deals — 2x2)
     ========================================================= */
  if (variant === "horizontal") {
    return (
      <article className="group card-leaf bg-surface border border-border-soft hover:border-border-strong shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-250 relative overflow-hidden flex flex-col sm:flex-row sm:items-stretch p-4 sm:p-5 gap-4 sm:gap-6">
        {renderBadge(true)}
        {renderWishlist()}

        {/* Left Image Stage */}
        <div className="w-full sm:w-[190px] shrink-0 rounded-lg bg-surface-soft flex items-center justify-center p-2 mt-4 sm:mt-3 overflow-hidden">
          <img
            src={img}
            alt={name}
            className="w-full h-[170px] sm:h-[176px] object-contain scale-[1.12] mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-[1.2]"
          />
        </div>

        {/* Right Copy + Action */}
        <div className="flex-1 min-w-0 flex flex-col justify-between pt-1 sm:pt-5">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary">
              {category}
            </span>
            <h3 className="mt-1 text-base sm:text-[17px] font-bold text-ink leading-snug line-clamp-2 group-hover:text-brand-primary transition-colors pr-7">
              {name}
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              {unit} · Organic Certified
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-extrabold text-brand-deep">
                ${Number(price).toFixed(2)}
              </span>
              {oldPrice && (
                <span className="text-xs text-ink-muted line-through">
                  ${Number(oldPrice).toFixed(2)}
                </span>
              )}
            </div>

            {quantity > 0 ? (
              renderMiniStepper()
            ) : (
              <AnimatedButton
                effect="flood"
                tone="dark"
                size="sm"
                icon={<i className="ri-add-line text-sm" />}
                onClick={() => onAdd?.(id, name)}
              >
                Add
              </AnimatedButton>
            )}
          </div>
        </div>
      </article>
    );
  }

  /* =========================================================
     VARIANT 2: HOVER-REVEAL (Daily Essentials)
     ========================================================= */
  if (variant === "hover-reveal") {
    return (
      <article className="group card-leaf bg-surface border border-border-soft hover:border-border-strong shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-250 flex flex-col overflow-hidden relative h-full">
        {renderBadge()}
        {renderWishlist()}

        <div className="relative h-[255px] bg-surface-soft/55 flex items-center justify-center p-2 pt-8 overflow-hidden">
          <img
            src={img}
            alt={name}
            className="w-[92%] h-[92%] object-contain scale-[1.12] mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-[1.2]"
          />

          {/* Smooth Hover-Reveal Add to Cart Pill */}
          <div
            className={`absolute inset-x-4 bottom-3 z-20 transition-all duration-250 ${
              quantity > 0
                ? "opacity-100 translate-y-0"
                : "opacity-100 sm:opacity-0 translate-y-0 sm:translate-y-3 sm:group-hover:opacity-100 sm:group-hover:translate-y-0"
            }`}
          >
            {quantity > 0 ? (
              renderFullStepper()
            ) : (
              <AnimatedButton
                effect="flood"
                tone="dark"
                fullWidth
                icon={<i className="ri-shopping-cart-2-line text-sm" />}
                onClick={() => onAdd?.(id, name)}
                className="shadow-md"
              >
                Quick Add to Cart
              </AnimatedButton>
            )}
          </div>
        </div>

        <div className="p-5 flex flex-col flex-1 text-left">
          <span className="text-[11px] font-medium text-ink-muted">
            {category} · {unit}
          </span>
          <h3 className="mt-1 text-[15px] font-bold text-ink leading-snug line-clamp-2 group-hover:text-brand-primary transition-colors">
            {name}
          </h3>
          <div className="mt-auto pt-3 flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-brand-deep">
              ${Number(price).toFixed(2)}
            </span>
            {oldPrice && (
              <span className="text-xs font-medium text-ink-muted line-through">
                ${Number(oldPrice).toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </article>
    );
  }

  /* =========================================================
     VARIANT 3: OUTLINED (Limited Products w/ pack selector)
     ========================================================= */
  if (variant === "outlined") {
    return (
      <article className="group card-leaf bg-surface border border-border-soft hover:border-brand-primary/50 hover:shadow-[var(--shadow-card)] transition-all duration-250 flex flex-col overflow-hidden relative h-full">
        {renderBadge()}
        {renderWishlist()}

        <div className="h-[255px] sm:h-[270px] bg-surface-soft/45 flex items-center justify-center p-2 pt-8 overflow-hidden">
          <img
            src={img}
            alt={name}
            className="w-[92%] h-[92%] object-contain scale-[1.12] mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-[1.2]"
          />
        </div>

        <div className="px-5 pb-5 flex flex-col flex-1">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
            {category}
          </span>
          <h3 className="mt-1 text-[15px] font-bold text-ink leading-snug line-clamp-2 min-h-[2.45rem] group-hover:text-brand-primary transition-colors">
            {name}
          </h3>

          {options && options.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedOption(opt)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors ${
                    selectedOption === opt
                      ? "bg-pastel-lavender border-brand-primary text-brand-deep"
                      : "bg-surface border-border-soft text-ink-muted hover:border-border-strong"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {/* Seasonal scarcity indicator */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-[10.5px] font-semibold text-ink-muted mb-1">
              <span>Seasonal batch</span>
              <span className="text-badge-sale">Low stock</span>
            </div>
            <div className="w-full h-1.5 bg-surface-muted rounded-sm overflow-hidden">
              <div className="h-full w-[72%] bg-badge-sale" />
            </div>
          </div>

          <div className="mt-auto pt-4 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-brand-deep">
                ${Number(price).toFixed(2)}
              </span>
              {oldPrice && (
                <span className="text-xs text-ink-muted line-through">
                  ${Number(oldPrice).toFixed(2)}
                </span>
              )}
            </div>

            {quantity > 0 ? (
              renderMiniStepper()
            ) : (
              <AnimatedButton
                effect="flood"
                tone="outline"
                size="sm"
                onClick={() => onAdd?.(id, name)}
              >
                Add
              </AnimatedButton>
            )}
          </div>
        </div>
      </article>
    );
  }

  /* =========================================================
     VARIANT 5: VALUE (Monthly Grocery Deal)
     ========================================================= */
  if (variant === "value") {
    return (
      <article className="group card-leaf bg-surface border border-border-soft hover:border-border-strong shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-250 flex flex-col overflow-hidden relative h-full">
        {renderBadge()}
        {renderWishlist()}

        <div className="h-[245px] bg-surface flex items-center justify-center p-2 pt-8 overflow-hidden">
          <img
            src={img}
            alt={name}
            className="w-[92%] h-[92%] object-contain scale-[1.12] mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-[1.2]"
          />
        </div>

        <div className="px-5 pb-5 flex flex-col items-center text-center flex-1">
          <span className="text-[11px] font-medium text-ink-muted">
            {unit || category}
          </span>
          <h3 className="mt-1 text-[15px] font-bold text-ink leading-snug line-clamp-2 min-h-[2.4rem]">
            {name}
          </h3>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-brand-deep">
              ${Number(price).toFixed(2)}
            </span>
            {oldPrice && (
              <span className="text-xs text-ink-muted line-through">
                ${Number(oldPrice).toFixed(2)}
              </span>
            )}
          </div>

          {savings && (
            <span className="mt-1.5 text-[11px] font-semibold text-success">
              You save ${savings}
            </span>
          )}

          <div className="mt-auto pt-4 w-full">
            {quantity > 0 ? (
              renderFullStepper()
            ) : (
              <AnimatedButton
                effect="flood"
                tone="lime"
                fullWidth
                icon={<i className="ri-shopping-bag-3-line text-sm" />}
                onClick={() => onAdd?.(id, name)}
              >
                Add Bundle Item
              </AnimatedButton>
            )}
          </div>
        </div>
      </article>
    );
  }

  /* =========================================================
     VARIANT 1 (DEFAULT): MINIMAL-PLUS (Best Deals For You)
     Clean airy gallery card with compact "+" circle beside price
     ========================================================= */
  return (
    <article className="group card-leaf bg-surface border border-border-soft hover:border-border-strong hover:shadow-[var(--shadow-card-hover)] transition-all duration-250 flex flex-col overflow-hidden relative h-full">
      {renderBadge()}
      {renderWishlist()}

      <div className="relative h-[248px] bg-surface flex items-center justify-center p-2 pt-8 overflow-hidden">
        <img
          src={img}
          alt={name}
          className="w-[92%] h-[92%] object-contain scale-[1.14] mix-blend-multiply brightness-[1.04] contrast-[1.06] transition-transform duration-300 group-hover:scale-[1.22]"
        />
      </div>

      <div className="px-5 pb-5 flex flex-col flex-1 text-left">
        <span className="text-[11px] font-medium text-ink-muted">
          {unit || category}
        </span>

        <h3 className="mt-1 text-[14.5px] font-bold text-ink leading-snug line-clamp-2 min-h-[2.45rem] group-hover:text-brand-primary transition-colors">
          {name}
        </h3>

        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-extrabold text-brand-deep">
              ${Number(price).toFixed(2)}
            </span>
            {oldPrice && (
              <span className="text-xs font-medium text-ink-muted line-through">
                ${Number(oldPrice).toFixed(2)}
              </span>
            )}
          </div>

          {quantity > 0 ? (
            renderMiniStepper(true)
          ) : (
            <button
              type="button"
              onClick={() => onAdd?.(id, name)}
              aria-label={`Add ${name} to cart`}
              className="w-9 h-9 rounded-full bg-surface-muted hover:bg-brand-deep text-ink hover:text-ink-inverse border border-border-soft hover:border-brand-deep flex items-center justify-center transition-all duration-200 shrink-0"
            >
              <i className="ri-add-line text-lg font-bold" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductTile;
