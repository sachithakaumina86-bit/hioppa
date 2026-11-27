import { Link } from 'react-router-dom';
import { ProductImage } from '../components/ProductImage';
import { COMPANY_INFO } from '../constants/company';
import { useStore } from '../context/StoreContext';
import { formatLkr } from '../utils/formatters';

export function CartPage() {
  const { cartSummary, updateCartQuantity, removeFromCart, clearCart } = useStore();
  const remainingForFreeShipping = Math.max(
    0,
    cartSummary.freeShippingThresholdLkr - cartSummary.subtotalLkr,
  );
  const freeShippingProgress = Math.min(
    100,
    Math.round((cartSummary.subtotalLkr / cartSummary.freeShippingThresholdLkr) * 100),
  );

  return (
    <div className="bg-surface min-h-[75vh] py-10">
      <div className="max-w-7xl mx-auto px-gutter space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-body-sm text-on-surface-variant" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-secondary transition-colors">
            Home
          </Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface font-semibold">Shopping Cart</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant/20 pb-5">
          <div>
            <span className="font-label-sm uppercase tracking-widest text-secondary font-bold">
              HI OPPA BAG
            </span>
            <h1 className="font-headline-lg text-primary-container font-extrabold mt-1">
              Your Shopping Cart ({cartSummary.totalQuantity}{' '}
              {cartSummary.totalQuantity === 1 ? 'Item' : 'Items'})
            </h1>
          </div>
          {cartSummary.items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="self-start sm:self-auto px-4 py-2 rounded-full border border-outline-variant/40 font-label-md text-on-surface-variant hover:text-error hover:border-error/40 transition-colors cursor-pointer"
            >
              Clear Shopping Bag
            </button>
          )}
        </div>

        {cartSummary.items.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-3xl p-10 sm:p-16 text-center max-w-2xl mx-auto shadow-[0_8px_24px_rgba(7,27,56,0.04)] space-y-5">
            <div className="w-20 h-20 rounded-full bg-surface-container-low mx-auto flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined text-[40px]">shopping_bag</span>
            </div>
            <div className="space-y-2">
              <h2 className="font-headline-md text-primary-container font-bold">
                Your shopping bag is currently empty
              </h2>
              <p className="font-body-md text-on-surface-variant">
                Explore authentic Korean skincare from Medicube &amp; Anua, spicy ramyun from
                Migawon &amp; Nongshim, and global lifestyle curations.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                to="/shop"
                className="px-7 py-3 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors"
              >
                Explore All Products
              </Link>
              <Link
                to="/category/cosmetics-skincare"
                className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface font-label-lg font-semibold hover:bg-secondary-fixed transition-colors"
              >
                Shop Korean Skincare
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {/* Free shipping banner */}
              <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-[0_4px_16px_rgba(7,27,56,0.04)]">
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <div className="flex items-center gap-2 font-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-[20px] text-secondary">
                      local_shipping
                    </span>
                    {remainingForFreeShipping === 0 ? (
                      <span className="font-bold text-primary-container">
                        You unlocked FREE islandwide delivery across Sri Lanka!
                      </span>
                    ) : (
                      <span>
                        Add{' '}
                        <strong className="text-secondary tabular-nums">
                          {formatLkr(remainingForFreeShipping)}
                        </strong>{' '}
                        more for free islandwide shipping (orders over{' '}
                        {formatLkr(cartSummary.freeShippingThresholdLkr)})
                      </span>
                    )}
                  </div>
                  <span className="font-label-sm font-bold text-primary tabular-nums shrink-0">
                    {freeShippingProgress}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-secondary rounded-full transition-all duration-300"
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Items */}
              <div className="space-y-3">
                {cartSummary.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId || 'default'}`}
                    className="bg-surface-container-lowest rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center shadow-[0_4px_16px_rgba(7,27,56,0.04)]"
                  >
                    <Link
                      to={`/product/${item.productId}`}
                      className="w-24 h-24 rounded-xl bg-surface-container-low p-2 shrink-0 overflow-hidden mx-auto sm:mx-0"
                    >
                      <ProductImage
                        src={item.product.images[0]}
                        alt={item.product.name}
                        brand={item.product.brand}
                        className="w-full h-full object-contain"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 space-y-1 text-center sm:text-left">
                      <span className="font-label-sm uppercase tracking-wider text-secondary font-bold block">
                        {item.product.brand} • {item.product.originCountry}
                      </span>
                      <Link
                        to={`/product/${item.productId}`}
                        className="font-sans text-[15.5px] sm:text-[16px] leading-snug text-primary-container font-bold hover:text-secondary transition-colors block"
                      >
                        {item.product.name}
                      </Link>
                      <p className="font-body-sm text-on-surface-variant">
                        {item.variantLabel || item.product.weightOrVolume || item.product.category}
                      </p>
                      <p className="font-label-md text-on-surface-variant tabular-nums">
                        Unit Price: {formatLkr(item.unitPrice)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant/15">
                      <div className="flex items-center rounded-full bg-surface-container-low p-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.quantity - 1, item.variantId)
                          }
                          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-lowest text-on-surface cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <span className="material-symbols-outlined text-[16px]">remove</span>
                        </button>
                        <span className="w-9 text-center font-label-lg font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.quantity + 1, item.variantId)
                          }
                          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-lowest text-on-surface cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <span className="material-symbols-outlined text-[16px]">add</span>
                        </button>
                      </div>

                      <div className="text-right min-w-[100px]">
                        <div className="font-headline-sm text-primary-container font-extrabold tabular-nums">
                          {formatLkr(item.lineTotal)}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantId)}
                          className="font-label-sm text-on-surface-variant hover:text-error transition-colors inline-flex items-center gap-1 mt-1 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[14px]">delete</span>
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <aside className="lg:col-span-4 bg-surface-container-lowest rounded-3xl p-6 shadow-[0_8px_28px_rgba(7,27,56,0.06)] space-y-5 sticky top-40">
              <h2 className="font-headline-sm text-primary-container font-extrabold border-b border-outline-variant/20 pb-3">
                Order Summary
              </h2>

              <div className="space-y-3 font-body-md">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Subtotal ({cartSummary.totalQuantity} items)</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    {formatLkr(cartSummary.subtotalLkr)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Islandwide Delivery</span>
                  <span className="font-bold text-on-surface tabular-nums">
                    {cartSummary.deliveryChargeLkr === 0
                      ? 'FREE'
                      : formatLkr(cartSummary.deliveryChargeLkr)}
                  </span>
                </div>
                <div className="border-t border-outline-variant/20 pt-3 flex items-center justify-between">
                  <span className="font-headline-sm text-primary-container font-bold">Total</span>
                  <span className="font-headline-md text-primary-container font-extrabold tabular-nums">
                    {formatLkr(cartSummary.totalLkr)}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <Link
                  to="/checkout"
                  className="w-full py-3.5 px-6 rounded-full bg-primary-container text-on-primary font-label-lg font-bold flex items-center justify-center gap-2 hover:bg-secondary transition-colors shadow-lg"
                >
                  <span>Proceed to Checkout</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <Link
                  to="/shop"
                  className="w-full py-3 px-6 rounded-full bg-surface-container-low text-on-surface font-label-lg font-semibold flex items-center justify-center hover:bg-surface-container transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="rounded-2xl bg-surface-container-low p-4 space-y-2 font-body-sm text-on-surface-variant">
                <div className="flex items-center gap-2 text-on-surface font-semibold">
                  <span className="material-symbols-outlined text-[18px] text-secondary">
                    verified_user
                  </span>
                  <span>100% Authentic Guaranteed</span>
                </div>
                <p>
                  Need bulk or urgent delivery in Colombo? Reach us on WhatsApp at{' '}
                  <a
                    href={COMPANY_INFO.contacts.whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-secondary font-bold hover:underline"
                  >
                    {COMPANY_INFO.contacts.whatsappDisplay}
                  </a>
                  .
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
