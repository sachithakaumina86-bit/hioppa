import { Link } from 'react-router-dom';
import { ProductImage } from '../components/ProductImage';
import { useStore } from '../context/StoreContext';
import { formatLkr } from '../utils/formatters';

export function WishlistPage() {
  const { wishlistProducts, removeFromWishlist, addToCart } = useStore();

  return (
    <div className="flex flex-col w-full bg-surface">
      <section className="bg-surface-container-low py-8">
        <div className="max-w-7xl mx-auto px-gutter">
          <nav className="flex items-center gap-2 font-label-md text-on-surface-variant mb-4">
            <Link to="/" className="hover:text-secondary">
              Home
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">Wishlist</span>
          </nav>

          <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-headline-lg text-primary-container font-extrabold">
                My Saved Wishlist
              </h1>
              <p className="font-body-md text-on-surface-variant mt-1">
                Keep track of your favourite Korean skincare essentials and gourmet treats.
              </p>
            </div>
            <span className="px-4 py-2 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md font-bold tabular-nums self-start sm:self-center">
              {wishlistProducts.length} Saved Item{wishlistProducts.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-7xl mx-auto px-gutter">
          {wishlistProducts.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-2xl p-12 text-center shadow-sm space-y-4">
              <div className="w-16 h-16 rounded-full bg-secondary-fixed/50 text-secondary flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-[32px]">favorite</span>
              </div>
              <h2 className="font-headline-md text-primary font-bold">Your wishlist is empty</h2>
              <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
                Tap the heart icon on any product to save it here for quick shopping later.
              </p>
              <Link
                to="/shop"
                className="inline-block px-7 py-3 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
              {wishlistProducts.map((product) => (
                <article
                  key={product.id}
                  className="group bg-transparent flex flex-col justify-between gap-2"
                >
                  <div className="flex flex-col gap-2">
                    <Link
                      to={`/product/${product.id}`}
                      className="h-32 sm:h-36 lg:h-[144px] flex items-center justify-center overflow-hidden"
                    >
                      <ProductImage
                        src={product.images[0]}
                        alt={product.name}
                        brand={product.brand}
                        className="max-h-full max-w-full w-auto h-auto object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </Link>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label-sm text-[9.5px] text-on-surface-variant uppercase font-semibold block truncate">
                        {product.brand}
                      </span>
                      <Link to={`/product/${product.id}`}>
                        <h3 className="font-sans text-[12px] sm:text-[12.5px] text-on-surface font-semibold line-clamp-2 leading-[1.35] group-hover:text-secondary transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="font-headline-sm text-[14px] sm:text-[15px] text-primary font-extrabold tabular-nums">
                      {formatLkr(product.priceLkr)}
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
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => addToCart(product.id, 1)}
                        className="flex-1 py-1.5 px-2 rounded-[2px] border border-outline-variant/60 text-primary font-label-md text-[11px] font-bold hover:bg-primary-container hover:border-primary-container hover:text-on-primary transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[13px]">shopping_bag</span>
                        <span>Add</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id)}
                        className="w-8 h-8 rounded-[2px] border border-outline-variant/60 text-on-surface-variant hover:text-error hover:border-error flex items-center justify-center shrink-0 cursor-pointer"
                        aria-label={`Remove ${product.name} from wishlist`}
                      >
                        <span className="material-symbols-outlined text-[15px]">delete</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
