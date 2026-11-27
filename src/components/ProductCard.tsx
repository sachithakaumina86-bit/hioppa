import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Product } from '../types/ecommerce';
import { formatLkr } from '../utils/formatters';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  variant?: 'cosmetics' | 'food' | 'list';
}

export function ProductCard({ product, variant = 'cosmetics' }: ProductCardProps) {
  const { addToCart, isWishlisted, toggleWishlist, openQuickView } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product.id);
  };

  const badgeClass =
    product.badgeTone === 'primary'
      ? 'bg-primary-container text-on-primary'
      : product.badgeTone === 'secondary'
        ? 'bg-secondary-fixed text-on-secondary-fixed'
        : product.badgeTone === 'tertiary'
          ? 'bg-tertiary-fixed text-on-tertiary-fixed'
          : product.badgeTone === 'error'
            ? 'bg-error-container text-on-error-container'
            : 'bg-surface-container-highest text-on-surface';

  if (variant === 'list') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.25 }}
        className="bg-transparent py-4 border-b border-outline-variant/25 flex flex-col sm:flex-row gap-4 items-center group"
      >
        <Link
          to={`/product/${product.id}`}
          className="relative w-full sm:w-32 h-32 flex items-center justify-center overflow-hidden shrink-0"
        >
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            brand={product.brand}
            category={product.category}
            className="max-h-full max-w-full w-auto h-auto object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-300"
          />
        </Link>

        <div className="flex-1 min-w-0 space-y-1.5 w-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
              {product.brand} • {product.originCountry}
            </span>
            <div className="flex items-center gap-1 text-on-surface-variant">
              <span
                className="material-symbols-outlined text-[14px] text-amber-500"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span className="text-on-surface font-bold font-label-sm tabular-nums">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-outline text-[11px] tabular-nums">({product.reviewCount})</span>
            </div>
          </div>

          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-sans text-[15.5px] sm:text-[16px] leading-snug line-clamp-2 text-on-surface font-bold group-hover:text-secondary transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="font-body-sm text-on-surface-variant line-clamp-2">{product.description}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-baseline gap-2">
              {product.discountPercent && (
                <span className="font-label-lg text-secondary font-extrabold tabular-nums">
                  {product.discountPercent}%
                </span>
              )}
              <span className="font-headline-md text-primary font-extrabold tabular-nums">
                {formatLkr(product.priceLkr)}
              </span>
              {product.originalPriceLkr && (
                <span className="font-body-sm text-outline line-through tabular-nums">
                  {formatLkr(product.originalPriceLkr)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleWishlist}
                className="w-9 h-9 border border-outline-variant/50 rounded-[2px] flex items-center justify-center text-on-surface-variant hover:text-secondary hover:border-secondary transition-colors cursor-pointer"
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    wishlisted ? 'text-secondary' : ''
                  }`}
                  style={{ fontVariationSettings: wishlisted ? "'FILL' 1" : "'FILL' 0" }}
                >
                  favorite
                </span>
              </button>
              <button
                type="button"
                onClick={handleQuickView}
                className="px-3.5 py-2 border border-outline-variant/50 rounded-[2px] text-on-surface font-label-md font-semibold hover:border-primary-container transition-colors cursor-pointer"
              >
                Quick View
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className={`px-5 py-2 rounded-[2px] font-label-md font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  justAdded
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-primary-container text-on-primary hover:bg-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-[17px]">
                  {justAdded ? 'check' : 'shopping_bag'}
                </span>
                <span>{justAdded ? 'Added!' : 'Add to Cart'}</span>
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    );
  }

  if (variant === 'food') {
    const heat = product.heatLevel ?? 0;
    const heatColor =
      heat >= 4 ? 'text-error' : heat === 3 ? 'text-secondary' : heat >= 1 ? 'text-amber-600' : '';

    return (
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.25 }}
        className="group relative flex flex-col justify-between gap-2 bg-transparent"
      >
        <div className="flex flex-col gap-2">
          {/* Flat Natural Product Image Area */}
          <div className="relative w-full h-32 sm:h-36 lg:h-[144px] flex items-center justify-center overflow-hidden">
            {product.badgeText && (
              <span
                className={`absolute top-0 left-0 z-10 px-1.5 py-0.5 rounded-[2px] font-label-sm text-[8.5px] font-bold uppercase ${badgeClass}`}
              >
                {product.badgeText}
              </span>
            )}
            <button
              type="button"
              onClick={handleWishlist}
              className="absolute top-0 right-0 z-10 w-6 h-6 flex items-center justify-center text-on-surface-variant hover:text-secondary transition-transform active:scale-90 cursor-pointer"
              title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
              aria-label={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <span
                className={`material-symbols-outlined text-[16px] ${
                  wishlisted ? 'text-secondary' : ''
                }`}
                style={{ fontVariationSettings: wishlisted ? "'FILL' 1" : "'FILL' 0" }}
              >
                favorite
              </span>
            </button>

            <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
              <ProductImage
                src={product.images[0]}
                alt={product.name}
                brand={product.brand}
                category={product.category}
                className="max-h-full max-w-full w-auto h-auto object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-300"
              />
            </Link>

            <button
              type="button"
              onClick={handleQuickView}
              className="hidden sm:flex absolute bottom-0 right-0 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity px-1.5 py-0.5 rounded-[2px] bg-surface/90 text-primary font-label-sm text-[9px] items-center gap-0.5 cursor-pointer"
              title="Quick View"
            >
              <span className="material-symbols-outlined text-[11px]">visibility</span>
              <span>Quick View</span>
            </button>
          </div>

          <div className="flex flex-col gap-0.5">
            <div className="text-on-surface-variant font-label-sm text-[9.5px] uppercase tracking-wider font-semibold truncate">
              {product.brand} • {product.originCountry}
            </div>

            <Link to={`/product/${product.id}`}>
              <h3 className="font-sans text-[12px] sm:text-[12.5px] font-semibold text-on-surface group-hover:text-secondary transition-colors line-clamp-2 leading-[1.35]">
                {product.name}
              </h3>
            </Link>

            {(product.flavorTag || heat > 0 || product.heatLabel === 'Zero Spice') && (
              <div className="flex items-center gap-1.5 flex-wrap text-on-surface-variant">
                {product.flavorTag && (
                  <span className="font-body-sm text-[10.5px] text-on-surface-variant">
                    {product.flavorTag}
                  </span>
                )}
                {heat > 0 ? (
                  <div className={`flex ${heatColor}`} title={product.heatLabel || `Heat Level ${heat}`}>
                    {Array.from({ length: heat }).map((_, idx) => (
                      <span
                        key={idx}
                        className="material-symbols-outlined text-[12px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        local_fire_department
                      </span>
                    ))}
                  </div>
                ) : (
                  product.heatLabel === 'Zero Spice' && (
                    <span className="text-tertiary font-label-sm text-[9.5px] font-bold">Zero Spice</span>
                  )
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer Hierarchy */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            {product.discountPercent && (
              <span className="font-label-md text-[12.5px] font-extrabold text-secondary tabular-nums">
                {product.discountPercent}%
              </span>
            )}
            <span className="font-headline-sm text-[14px] sm:text-[15px] font-extrabold text-primary tabular-nums">
              {formatLkr(product.priceLkr)}
            </span>
            {product.originalPriceLkr && (
              <span className="font-body-sm text-[10.5px] text-outline line-through tabular-nums">
                {formatLkr(product.originalPriceLkr)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-on-surface-variant">
            <span
              className="material-symbols-outlined text-[12px] text-amber-500"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="font-label-sm text-[10.5px] font-bold text-on-surface tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="font-body-sm text-[10.5px] text-outline tabular-nums">
              ({product.reviewCount})
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-1.5 px-2 rounded-[2px] font-label-md text-[11px] font-bold flex items-center justify-center gap-1 transition-colors border cursor-pointer ${
              justAdded
                ? 'bg-secondary border-secondary text-on-secondary'
                : 'bg-transparent border-outline-variant/60 text-primary hover:bg-primary-container hover:border-primary-container hover:text-on-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[13px]">
              {justAdded ? 'check' : 'shopping_bag'}
            </span>
            <span>{justAdded ? 'Added!' : 'Add to Cart'}</span>
          </button>
        </div>
      </motion.article>
    );
  }

  // Default: Cosmetics & Skincare / Flat Korean E-Commerce Listing
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col justify-between gap-2 bg-transparent"
    >
      <div className="flex flex-col gap-2">
        <div className="relative w-full h-32 sm:h-36 lg:h-[144px] flex items-center justify-center overflow-hidden">
          <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
            <ProductImage
              src={product.images[0]}
              alt={product.name}
              brand={product.brand}
              category={product.category}
              className="max-h-full max-w-full w-auto h-auto object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-300"
            />
          </Link>

          <div className="absolute top-0 left-0 flex flex-col gap-0.5 z-10 pointer-events-none">
            {product.badgeText && (
              <span
                className={`${badgeClass} font-label-sm text-[8.5px] uppercase px-1.5 py-0.5 rounded-[2px] font-bold tracking-wider`}
              >
                {product.badgeText}
              </span>
            )}
            {product.isNewArrival && !product.discountPercent && !product.badgeText && (
              <span className="bg-surface-container-highest text-on-surface font-label-sm text-[8.5px] uppercase px-1.5 py-0.5 rounded-[2px] font-bold">
                New
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleWishlist}
            className="absolute top-0 right-0 z-10 w-6 h-6 flex items-center justify-center text-on-surface-variant hover:text-secondary transition-transform active:scale-90 cursor-pointer"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <span
              className={`material-symbols-outlined text-[16px] ${
                wishlisted ? 'text-secondary' : ''
              }`}
              style={{ fontVariationSettings: wishlisted ? "'FILL' 1" : "'FILL' 0" }}
            >
              favorite
            </span>
          </button>

          <button
            type="button"
            onClick={handleQuickView}
            className="hidden sm:flex absolute bottom-0 right-0 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity px-1.5 py-0.5 rounded-[2px] bg-surface/90 text-primary font-label-sm text-[9px] items-center gap-0.5 cursor-pointer"
            title="Quick View"
          >
            <span className="material-symbols-outlined text-[11px]">visibility</span>
            <span>Quick View</span>
          </button>
        </div>

        <div className="flex flex-col gap-0.5">
          <div className="text-on-surface-variant font-label-sm text-[9.5px] uppercase tracking-wider font-semibold truncate">
            {product.brand} • {product.originCountry}
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-sans text-[12px] sm:text-[12.5px] text-on-surface font-semibold line-clamp-2 leading-[1.35] group-hover:text-secondary transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="font-body-sm text-[11px] text-on-surface-variant line-clamp-1">
            {product.shortSubtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          {product.discountPercent && (
            <span className="font-label-md text-[12.5px] font-extrabold text-secondary tabular-nums">
              {product.discountPercent}%
            </span>
          )}
          <span className="font-headline-sm text-[14px] sm:text-[15px] text-primary font-extrabold tabular-nums">
            {formatLkr(product.priceLkr)}
          </span>
          {product.originalPriceLkr && (
            <span className="font-body-sm text-[10.5px] text-outline line-through tabular-nums">
              {formatLkr(product.originalPriceLkr)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 text-on-surface-variant">
          <span
            className="material-symbols-outlined text-[12px] text-amber-500"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
          <span className="font-label-sm text-[10.5px] font-bold text-on-surface tabular-nums">
            {product.rating.toFixed(1)}
          </span>
          <span className="font-body-sm text-[10.5px] text-outline tabular-nums">
            ({product.reviewCount})
          </span>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`w-full py-1.5 px-2 rounded-[2px] font-label-md text-[11px] font-bold flex items-center justify-center gap-1 transition-colors border cursor-pointer ${
            justAdded
              ? 'bg-secondary border-secondary text-on-secondary'
              : 'bg-transparent border-outline-variant/60 text-primary hover:bg-primary-container hover:border-primary-container hover:text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined text-[13px]">
            {justAdded ? 'check' : 'shopping_bag'}
          </span>
          <span>{justAdded ? 'Added to Cart' : 'Add to Cart'}</span>
        </button>
      </div>
    </motion.article>
  );
}
