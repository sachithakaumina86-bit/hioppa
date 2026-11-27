import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatLkr } from '../utils/formatters';
import { ProductImage } from './ProductImage';

export function CartDrawer() {
  const {
    isCartDrawerOpen,
    closeCartDrawer,
    cartSummary,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const remainingForFreeShipping = Math.max(
    0,
    cartSummary.freeShippingThresholdLkr - cartSummary.subtotalLkr,
  );

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={closeCartDrawer}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag drawer"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="w-full max-w-md bg-surface-container-lowest h-full shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-outline-variant/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary-container text-[24px]">
                  shopping_bag
                </span>
                <div>
                  <h2 className="font-headline-sm text-on-surface font-bold">Shopping Bag</h2>
                  <p className="font-body-sm text-on-surface-variant">
                    {cartSummary.totalQuantity} item{cartSummary.totalQuantity === 1 ? '' : 's'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeCartDrawer}
                className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
                aria-label="Close shopping bag"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Free shipping progress */}
            <div className="px-6 py-3 bg-surface-container-low text-body-sm">
              {cartSummary.subtotalLkr === 0 ? (
                <p className="text-on-surface-variant">
                  Free islandwide shipping on orders over{' '}
                  <strong className="text-primary-container">
                    {formatLkr(cartSummary.freeShippingThresholdLkr)}
                  </strong>
                  .
                </p>
              ) : remainingForFreeShipping === 0 ? (
                <p className="text-secondary font-semibold flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">local_shipping</span>
                  You unlocked FREE islandwide delivery!
                </p>
              ) : (
                <p className="text-on-surface-variant">
                  Add{' '}
                  <strong className="text-secondary font-bold">
                    {formatLkr(remainingForFreeShipping)}
                  </strong>{' '}
                  more for free islandwide delivery.
                </p>
              )}
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartSummary.items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined text-[32px]">shopping_bag</span>
                  </div>
                  <div className="space-y-1">
                    <p className="font-headline-sm text-on-surface font-bold">
                      Your shopping bag is empty
                    </p>
                    <p className="font-body-sm text-on-surface-variant max-w-xs">
                      Explore authentic Korean skincare, viral ramyun, and curated global finds.
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    onClick={closeCartDrawer}
                    className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                cartSummary.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId || 'default'}`}
                    className="flex gap-3.5 p-3 rounded-xl bg-surface-container-low/60"
                  >
                    <Link
                      to={`/product/${item.productId}`}
                      onClick={closeCartDrawer}
                      className="w-20 h-20 rounded-lg bg-surface-container-lowest p-1.5 shrink-0 flex items-center justify-center overflow-hidden"
                    >
                      <ProductImage
                        src={item.product.images[0]}
                        alt={item.product.name}
                        brand={item.product.brand}
                        className="w-full h-full object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.productId}`}
                            onClick={closeCartDrawer}
                            className="font-label-md text-on-surface font-bold line-clamp-2 hover:text-secondary transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.productId, item.variantId)}
                            className="text-on-surface-variant hover:text-error shrink-0 cursor-pointer"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                        {item.variantLabel && (
                          <span className="font-body-sm text-on-surface-variant block">
                            {item.variantLabel}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center bg-surface-container-lowest rounded-full px-2 py-0.5 shadow-2xs">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.quantity - 1, item.variantId)
                            }
                            className="w-6 h-6 flex items-center justify-center font-bold text-on-surface cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className="w-7 text-center font-label-md font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.quantity + 1, item.variantId)
                            }
                            className="w-6 h-6 flex items-center justify-center font-bold text-on-surface cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-label-lg text-primary font-extrabold tabular-nums">
                          {formatLkr(item.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartSummary.items.length > 0 && (
              <div className="p-6 border-t border-outline-variant/30 bg-surface-container-lowest space-y-4">
                <div className="space-y-1.5 text-body-sm">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Subtotal</span>
                    <span className="font-semibold text-on-surface tabular-nums">
                      {formatLkr(cartSummary.subtotalLkr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Islandwide Delivery</span>
                    <span className="font-semibold text-on-surface tabular-nums">
                      {cartSummary.deliveryChargeLkr === 0
                        ? 'FREE'
                        : formatLkr(cartSummary.deliveryChargeLkr)}
                    </span>
                  </div>
                  <div className="flex justify-between font-headline-sm text-primary font-extrabold pt-2 border-t border-outline-variant/20">
                    <span>Total</span>
                    <span className="tabular-nums">{formatLkr(cartSummary.totalLkr)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={closeCartDrawer}
                    className="py-3 rounded-full bg-surface-container text-on-surface font-label-md font-bold text-center hover:bg-surface-container-high transition-colors"
                  >
                    View Cart
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeCartDrawer}
                    className="py-3 rounded-full bg-primary-container text-on-primary font-label-md font-bold text-center hover:bg-secondary transition-colors shadow-md"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
