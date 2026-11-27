import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatLkr } from '../utils/formatters';
import { ProductImage } from './ProductImage';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, isWishlisted, toggleWishlist } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewProduct) {
        closeQuickView();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={closeQuickView}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            className="bg-surface-container-lowest rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeQuickView}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
              aria-label="Close quick view"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="aspect-square rounded-2xl bg-surface-container-low flex items-center justify-center p-4 overflow-hidden">
                <ProductImage
                  src={quickViewProduct.images[0]}
                  alt={quickViewProduct.name}
                  brand={quickViewProduct.brand}
                  category={quickViewProduct.category}
                  className="object-contain max-h-64 w-full h-full"
                  loading="eager"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <span className="font-label-sm text-secondary uppercase font-bold tracking-wider">
                    {quickViewProduct.brand} • {quickViewProduct.originCountry}
                  </span>
                  <h3
                    id="quickview-title"
                    className="font-sans text-[19px] sm:text-[20px] leading-snug text-on-surface font-extrabold mt-1"
                  >
                    {quickViewProduct.name}
                  </h3>
                  <div className="flex items-center gap-1 text-tertiary-fixed-dim mt-1.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[15px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                    <span className="font-label-sm text-on-surface font-bold ml-1">
                      {quickViewProduct.rating.toFixed(1)} / 5.0 ({quickViewProduct.reviewCount})
                    </span>
                  </div>
                </div>

                <p className="font-body-sm text-on-surface-variant leading-relaxed">
                  {quickViewProduct.description}
                </p>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-headline-lg text-primary font-extrabold tabular-nums">
                    {formatLkr(quickViewProduct.priceLkr)}
                  </span>
                  {quickViewProduct.originalPriceLkr && (
                    <span className="font-body-sm text-outline line-through tabular-nums">
                      {formatLkr(quickViewProduct.originalPriceLkr)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-label-md text-on-surface font-semibold">Quantity:</span>
                  <div className="flex items-center bg-surface-container rounded-full px-3 py-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="w-7 h-7 flex items-center justify-center text-on-surface font-bold cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-label-md font-bold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(99, q + 1))}
                      className="w-7 h-7 flex items-center justify-center text-on-surface font-bold cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct.id)}
                    className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
                    aria-label="Toggle wishlist"
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        isWishlisted(quickViewProduct.id) ? 'text-secondary' : ''
                      }`}
                      style={{
                        fontVariationSettings: isWishlisted(quickViewProduct.id)
                          ? "'FILL' 1"
                          : "'FILL' 0",
                      }}
                    >
                      favorite
                    </span>
                  </button>
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(quickViewProduct.id, qty);
                      closeQuickView();
                    }}
                    className="w-full py-3.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
                    <span>Add to Cart Now</span>
                  </button>

                  <Link
                    to={`/product/${quickViewProduct.id}`}
                    onClick={closeQuickView}
                    className="w-full py-2.5 rounded-full bg-surface-container text-on-surface font-label-md font-semibold hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Full Product Details</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
