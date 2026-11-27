import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';
import { useStore } from '../context/StoreContext';
import { productService } from '../services/productService';
import { formatLkr } from '../utils/formatters';

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { addToCart, isWishlisted, toggleWishlist } = useStore();

  const product = productId ? productService.getById(productId) : undefined;
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
    setSelectedVariantId(product?.variants?.[0]?.id);
  }, [productId, product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-gutter py-20 text-center space-y-4">
        <span className="material-symbols-outlined text-[48px] text-secondary">search_off</span>
        <h1 className="font-headline-lg text-primary font-extrabold">Product Not Found</h1>
        <p className="font-body-md text-on-surface-variant">
          The product you are looking for is unavailable or has moved.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const activeVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const activePrice = activeVariant?.priceLkr ?? product.priceLkr;
  const wished = isWishlisted(product.id);
  const relatedProducts = productService.getRelated(product, 6);
  const sameBrandProducts = productService.getMoreFromBrand(product, 6);

  const handleAddToCart = () => {
    addToCart(product.id, quantity, activeVariant?.id, activeVariant?.label);
  };

  const handleBuyNow = () => {
    addToCart(product.id, quantity, activeVariant?.id, activeVariant?.label);
    navigate('/checkout');
  };

  return (
    <div className="flex flex-col w-full bg-surface">
      {/* Breadcrumb */}
      <section className="bg-surface-container-low py-4">
        <div className="max-w-7xl mx-auto px-gutter">
          <nav className="flex items-center flex-wrap gap-2 font-label-md text-on-surface-variant">
            <Link to="/" className="hover:text-secondary">
              Home
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <Link to={`/category/${product.categorySlug}`} className="hover:text-secondary">
              {product.category}
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Main PDP Split */}
      <section className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="aspect-square rounded-3xl bg-surface-container-lowest p-6 shadow-sm flex items-center justify-center overflow-hidden relative">
                {product.badgeText && (
                  <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm uppercase font-bold">
                    {product.badgeText}
                  </span>
                )}
                <ProductImage
                  src={product.images[selectedImageIdx] || product.images[0]}
                  alt={product.name}
                  brand={product.brand}
                  category={product.category}
                  className="w-full h-full object-contain transition-all duration-300"
                  loading="eager"
                />
              </div>

              {product.images.length > 1 && (
                <div className="flex items-center gap-3">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`w-20 h-20 rounded-xl bg-surface-container-lowest p-2 overflow-hidden border-2 transition-colors cursor-pointer ${
                        selectedImageIdx === idx
                          ? 'border-primary-container'
                          : 'border-transparent hover:border-outline-variant'
                      }`}
                    >
                      <ProductImage
                        src={img}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        brand={product.brand}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Purchase Details */}
            <div className="lg:col-span-6 space-y-6 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <Link
                    to={`/brand/${product.brandSlug}`}
                    className="font-label-md text-secondary uppercase tracking-wider font-bold hover:underline"
                  >
                    {product.brand} • {product.originCountry}
                  </Link>
                  <span
                    className={`px-3 py-1 rounded-full font-label-sm font-bold ${
                      product.inStock
                        ? 'bg-primary-fixed text-on-primary-fixed'
                        : 'bg-error-container text-on-error-container'
                    }`}
                  >
                    {product.inStock ? `In Stock (${product.stockCount} available)` : 'Out of Stock'}
                  </span>
                </div>

                <h1 className="font-sans text-[24px] sm:text-[28px] leading-[1.22] tracking-[-0.015em] text-primary-container font-extrabold">
                  {product.name}
                </h1>

                <div className="flex items-center gap-2 pt-1">
                  <div className="flex items-center text-tertiary-fixed-dim">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[16px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-label-md text-on-surface font-bold">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="font-body-sm text-on-surface-variant">
                    ({product.reviewCount} verified customer reviews)
                  </span>
                </div>
              </div>

              <div className="flex items-baseline gap-3 py-2 border-y border-outline-variant/20">
                <span className="font-display-lg-mobile text-primary font-extrabold tabular-nums">
                  {formatLkr(activePrice)}
                </span>
                {product.originalPriceLkr && (
                  <>
                    <span className="font-body-lg text-outline line-through tabular-nums">
                      {formatLkr(product.originalPriceLkr)}
                    </span>
                    {product.discountPercent && (
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-bold">
                        Save {product.discountPercent}%
                      </span>
                    )}
                  </>
                )}
              </div>

              <p className="font-body-md text-on-surface-variant leading-relaxed">
                {product.description}
              </p>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div className="space-y-2">
                  <span className="font-label-md text-on-surface font-bold block">
                    Select Option
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`px-4 py-2 rounded-xl font-label-md transition-colors cursor-pointer ${
                          selectedVariantId === v.id
                            ? 'bg-primary-container text-on-primary font-bold'
                            : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Wishlist */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center bg-surface-container-low rounded-full px-3 py-1.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 flex items-center justify-center font-bold text-on-surface cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-label-lg font-bold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stockCount || 99, q + 1))}
                    className="w-8 h-8 flex items-center justify-center font-bold text-on-surface cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className="px-4 py-2.5 rounded-full bg-surface-container-low text-on-surface hover:text-secondary font-label-md font-bold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      wished ? 'text-secondary' : ''
                    }`}
                    style={{ fontVariationSettings: wished ? "'FILL' 1" : "'FILL' 0" }}
                  >
                    favorite
                  </span>
                  <span>{wished ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
                </button>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="py-3.5 px-6 rounded-full bg-primary-container text-on-primary font-label-lg font-bold hover:bg-secondary transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-50 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="py-3.5 px-6 rounded-full bg-secondary text-on-secondary font-label-lg font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-md disabled:opacity-50 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">bolt</span>
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Product Specifications */}
              <div className="pt-4 border-t border-outline-variant/20 space-y-3">
                <h2 className="font-headline-sm text-primary font-bold">Product Specifications</h2>
                <dl className="divide-y divide-outline-variant/15 text-body-sm">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="py-2 flex justify-between gap-4">
                      <dt className="text-on-surface-variant font-medium">{spec.label}</dt>
                      <dd className="text-on-surface font-semibold text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More From the Same Brand */}
      {sameBrandProducts.length > 0 && (
        <section className="py-12 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-gutter space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-lg text-primary-container font-extrabold">
                More from {product.brand}
              </h2>
              <Link
                to={`/brand/${product.brandSlug}`}
                className="font-label-md text-secondary font-bold hover:underline"
              >
                View All {product.brand} →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
              {sameBrandProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  variant={item.categorySlug === 'food-beverages' ? 'food' : 'cosmetics'}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-10 bg-surface">
          <div className="max-w-7xl mx-auto px-gutter space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-lg text-primary-container font-extrabold">
                Related Products
              </h2>
              <Link
                to={`/category/${product.categorySlug}`}
                className="font-label-md text-secondary font-bold hover:underline"
              >
                Explore {product.category} →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
              {relatedProducts.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  variant={item.categorySlug === 'food-beverages' ? 'food' : 'cosmetics'}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
