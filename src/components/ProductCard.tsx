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
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.25 }}
        className="bg-surface-container-lowest rounded-xl p-3 sm:p-3.5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row gap-4 items-center"
      >
        <Link
          to={`/product/${product.id}`}
          className="relative w-full sm:w-32 h-32 bg-surface-container-low rounded-lg overflow-hidden flex items-center justify-center p-2.5 shrink-0 group"
        >
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            brand={product.brand}
            category={product.category}
            className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <div className="flex-1 min-w-0 space-y-2 w-full">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label-sm text-secondary uppercase tracking-wider font-bold">
              {product.brand} • {product.originCountry}
            </span>
            <div className="flex items-center gap-1 text-tertiary-fixed-dim">
              <span
                className="material-symbols-outlined text-[14px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span className="text-on-surface font-bold font-label-sm">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-on-surface-variant text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-headline-sm text-primary font-bold hover:text-secondary transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="font-body-sm text-on-surface-variant line-clamp-2">{product.description}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-primary font-extrabold tabular-nums">
                {formatLkr(product.priceLkr)}
              </span>
              {product.originalPriceLkr && (
                <span className="font-body-sm text-on-surface-variant line-through tabular-nums">
                  {formatLkr(product.originalPriceLkr)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleWishlist}
                className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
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
                className="px-3.5 py-2.5 rounded-lg bg-surface-container text-on-surface font-label-md font-bold hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Quick View
              </button>
              <button
                type="button"
                onClick={handleAdd}
                className={`px-5 py-2.5 rounded-lg font-label-md font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  justAdded
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-primary-container text-on-primary hover:bg-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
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
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.25 }}
        className="group relative flex flex-col justify-between rounded-xl bg-surface-container-lowest p-2.5 sm:p-3 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
      >
        {/* Visual Canvas */}
        <div className="relative w-full h-32 sm:h-36 md:h-40 bg-surface-container-low rounded-lg overflow-hidden flex items-center justify-center p-2.5">
          {product.badgeText && (
            <span
              className={`absolute top-1.5 left-1.5 z-10 px-1.5 py-0.5 rounded-full font-label-sm text-[9px] font-bold uppercase ${badgeClass}`}
            >
              {product.badgeText}
            </span>
          )}
          <button
            type="button"
            onClick={handleWishlist}
            className="absolute top-1.5 right-1.5 z-10 w-7 h-7 rounded-full bg-surface-container-lowest/90 text-on-surface-variant hover:text-secondary flex items-center justify-center shadow-sm transition-transform active:scale-90 cursor-pointer"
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
              className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          <button
            type="button"
            onClick={handleQuickView}
            className="hidden sm:flex absolute bottom-1.5 right-1.5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity px-2 py-0.5 rounded-full bg-surface-container-lowest/95 text-primary font-label-sm text-[10px] shadow-sm items-center gap-1 cursor-pointer"
            title="Quick View"
          >
            <span className="material-symbols-outlined text-[13px]">visibility</span>
            <span>Quick View</span>
          </button>
        </div>

        {/* Content Hierarchy */}
        <div className="pt-2.5 flex flex-col flex-1">
          <div className="flex items-center justify-between gap-1 text-on-surface-variant font-label-sm text-[10px] uppercase tracking-wider mb-1">
            <span className="truncate min-w-0">
              {product.brand} • {product.originCountry}
            </span>
            <div className="flex items-center text-amber-500 font-semibold gap-0.5 shrink-0">
              <span
                className="material-symbols-outlined text-[12px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span>
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-headline-sm text-[13.5px] sm:text-[14px] font-bold text-on-surface group-hover:text-secondary transition-colors line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center gap-1.5 my-1.5 flex-wrap">
            {product.flavorTag && (
              <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px] font-semibold">
                {product.flavorTag}
              </span>
            )}
            {heat > 0 ? (
              <div className={`flex ${heatColor}`} title={product.heatLabel || `Heat Level ${heat}`}>
                {Array.from({ length: heat }).map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined text-[13px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    local_fire_department
                  </span>
                ))}
              </div>
            ) : (
              product.heatLabel === 'Zero Spice' && (
                <span className="text-tertiary font-label-sm text-[10px] font-bold">Zero Spice</span>
              )
            )}
          </div>

          <div className="mt-auto pt-1.5 flex items-baseline justify-between gap-1">
            <div className="min-w-0">
              <span className="font-headline-sm text-[15px] sm:text-[16px] font-bold text-on-surface tabular-nums">
                {formatLkr(product.priceLkr)}
              </span>
              {product.originalPriceLkr && (
                <span className="font-body-sm text-[11px] text-outline line-through ml-1 tabular-nums">
                  {formatLkr(product.originalPriceLkr)}
                </span>
              )}
            </div>
            {product.discountPercent && (
              <span className="font-label-sm text-[10px] font-bold text-secondary bg-secondary-fixed/50 px-1.5 py-0.5 rounded shrink-0">
                -{product.discountPercent}%
              </span>
            )}
          </div>

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 py-2 px-2.5 rounded-lg font-label-md text-[12px] font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer ${
                justAdded
                  ? 'bg-secondary text-on-secondary'
                  : 'bg-primary-container hover:bg-secondary text-on-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">
                {justAdded ? 'check' : 'shopping_bag'}
              </span>
              <span>{justAdded ? 'Added!' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </motion.article>
    );
  }

  // Default: Cosmetics & Skincare / Standard Stitch Card
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.25 }}
      className="bg-surface-container-lowest rounded-xl p-2.5 sm:p-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between relative"
    >
      <div>
        <div className="relative w-full h-32 sm:h-36 md:h-40 bg-surface-container-low rounded-lg overflow-hidden flex items-center justify-center p-2.5 mb-2.5">
          <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
            <ProductImage
              src={product.images[0]}
              alt={product.name}
              brand={product.brand}
              category={product.category}
              className="max-h-full max-w-full w-auto h-auto object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          <div className="absolute top-1.5 left-1.5 flex flex-col gap-1 z-10 pointer-events-none">
            {product.badgeText && (
              <span
                className={`${badgeClass} font-label-sm text-[9px] uppercase px-1.5 py-0.5 rounded font-bold tracking-wider`}
              >
                {product.badgeText}
              </span>
            )}
            {product.discountPercent && (
              <span className="bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[9px] uppercase px-1.5 py-0.5 rounded font-bold">
                -{product.discountPercent}% OFF
              </span>
            )}
            {product.isNewArrival && !product.discountPercent && (
              <span className="bg-surface-container-highest text-on-surface font-label-sm text-[9px] uppercase px-1.5 py-0.5 rounded font-bold">
                New
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleWishlist}
            className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-secondary shadow-xs transition-transform active:scale-90 cursor-pointer"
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
            className="hidden sm:flex absolute bottom-1.5 right-1.5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity px-2 py-0.5 rounded-full bg-surface-container-lowest/95 text-primary font-label-sm text-[10px] shadow-sm items-center gap-1 cursor-pointer"
            title="Quick View"
          >
            <span className="material-symbols-outlined text-[13px]">visibility</span>
            <span>Quick View</span>
          </button>
        </div>

        <div className="space-y-0.5">
          <div className="flex items-center justify-between gap-1 text-on-surface-variant font-label-sm text-[10px] uppercase tracking-wider">
            <span className="truncate min-w-0">
              {product.brand} • {product.originCountry}
            </span>
            <div className="flex items-center gap-0.5 text-tertiary-fixed-dim shrink-0">
              <span
                className="material-symbols-outlined text-[13px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
              <span className="text-on-surface font-bold font-label-sm text-[10px]">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-on-surface-variant text-[10px] hidden sm:inline">
                ({product.reviewCount})
              </span>
            </div>
          </div>

          <Link to={`/product/${product.id}`}>
            <h3 className="font-headline-sm text-[13.5px] sm:text-[14px] text-primary font-bold line-clamp-1 group-hover:text-secondary transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="font-body-sm text-[11.5px] text-on-surface-variant line-clamp-1">
            {product.shortSubtitle}
          </p>
        </div>
      </div>

      <div className="pt-2.5 mt-1.5">
        <div className="flex items-baseline gap-1.5 mb-2">
          <span className="font-headline-sm text-[15px] sm:text-[16px] text-primary font-extrabold tabular-nums">
            {formatLkr(product.priceLkr)}
          </span>
          {product.originalPriceLkr && (
            <span className="font-body-sm text-[11px] text-on-surface-variant line-through tabular-nums">
              {formatLkr(product.originalPriceLkr)}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={`w-full py-2 rounded-lg font-label-md text-[12px] font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer ${
            justAdded
              ? 'bg-secondary text-on-secondary'
              : 'bg-primary-container text-on-primary hover:bg-secondary'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">
            {justAdded ? 'check' : 'shopping_bag'}
          </span>
          <span>{justAdded ? 'Added to Cart' : 'Add to Cart'}</span>
        </button>
      </div>
    </motion.article>
  );
}
