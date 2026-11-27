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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={`/product/${product.id}`}
                      className="aspect-square rounded-xl bg-surface-container-low p-3 flex items-center justify-center overflow-hidden mb-3 block"
                    >
                      <ProductImage
                        src={product.images[0]}
                        alt={product.name}
                        brand={product.brand}
                        className="w-full h-full object-contain"
                      />
                    </Link>
                    <span className="font-label-sm text-secondary uppercase font-bold">
                      {product.brand}
                    </span>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-headline-sm text-primary font-bold mt-0.5 line-clamp-2 hover:text-secondary transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                  </div>

                  <div className="pt-4 space-y-3">
                    <div className="font-headline-md text-primary font-extrabold tabular-nums">
                      {formatLkr(product.priceLkr)}
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(product.id, 1)}
                        className="flex-1 py-2.5 rounded-lg bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
                        <span>Add to Cart</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(product.id)}
                        className="w-10 h-10 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-error flex items-center justify-center cursor-pointer"
                        aria-label={`Remove ${product.name} from wishlist`}
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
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
