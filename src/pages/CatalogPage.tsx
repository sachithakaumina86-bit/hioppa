import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { brandService } from '../services/brandService';
import { categoryService } from '../services/categoryService';
import { productService } from '../services/productService';
import { BrandSlug, CategorySlug, SortOption } from '../types/ecommerce';
import { formatLkr } from '../utils/formatters';

interface CatalogPageProps {
  mode: 'shop' | 'category' | 'brand' | 'brands-directory' | 'special-offers';
}

export function CatalogPage({ mode }: CatalogPageProps) {
  const { categorySlug, brandSlug } = useParams<{
    categorySlug?: string;
    brandSlug?: string;
  }>();

  const categoryInfo =
    mode === 'category' && categorySlug ? categoryService.getBySlug(categorySlug) : undefined;
  const brandInfo = mode === 'brand' && brandSlug ? brandService.getBySlug(brandSlug) : undefined;

  const allBrands = brandService.getAll();
  const allCategories = categoryService.getAll();

  const baseProducts = useMemo(() => {
    if (mode === 'category' && categorySlug) {
      return productService.getByCategory(categorySlug as CategorySlug);
    }
    if (mode === 'brand' && brandSlug) {
      return productService.getByBrand(brandSlug as BrandSlug);
    }
    if (mode === 'special-offers') {
      return productService.getAll().filter((p) => p.isSpecialOffer || Boolean(p.discountPercent));
    }
    return productService.getAll();
  }, [mode, categorySlug, brandSlug]);

  const [selectedBrands, setSelectedBrands] = useState<BrandSlug[]>([]);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(20000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [newArrivalsOnly, setNewArrivalsOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const preFiltered =
      selectedCategoryFilter === 'all'
        ? baseProducts
        : baseProducts.filter((p) =>
            selectedCategoryFilter === 'korean-products'
              ? p.isKoreanProduct
              : p.categorySlug === selectedCategoryFilter,
          );

    return productService.filterProducts(preFiltered, {
      brands: selectedBrands,
      subcategories: [],
      skinConcerns: [],
      heatLevels: [],
      dietaryTags: [],
      minPrice: 0,
      maxPrice,
      inStockOnly,
      specialOffersOnly: mode === 'special-offers',
      newArrivalsOnly,
      popularOnly: false,
      searchQuery: '',
      sortBy,
    });
  }, [
    baseProducts,
    selectedCategoryFilter,
    selectedBrands,
    maxPrice,
    inStockOnly,
    mode,
    newArrivalsOnly,
    sortBy,
  ]);

  const toggleBrand = (slug: BrandSlug) => {
    setSelectedBrands((prev) =>
      prev.includes(slug) ? prev.filter((b) => b !== slug) : [...prev, slug],
    );
  };

  if (mode === 'brands-directory') {
    return (
      <div className="flex flex-col w-full">
        <section className="w-full bg-surface-container-low py-8">
          <div className="max-w-7xl mx-auto px-gutter">
            <nav className="flex items-center gap-2 font-label-md text-on-surface-variant mb-4">
              <Link to="/" className="hover:text-secondary">
                Home
              </Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-primary font-bold">Brands</span>
            </nav>

            <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm">
              <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full font-label-sm uppercase tracking-wider font-bold inline-block mb-3">
                Authorized Brand Directory
              </span>
              <h1 className="font-headline-lg text-primary-container font-extrabold">
                Featured Global &amp; Korean Brands
              </h1>
              <p className="font-body-md text-on-surface-variant max-w-2xl mt-2">
                Explore authentic brands curated independently across skincare, gourmet ramyun,
                wellness, and lifestyle collections.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full py-10 bg-surface">
          <div className="max-w-7xl mx-auto px-gutter grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allBrands.map((brand) => {
              const count = brandService.getProductCountForBrand(brand.slug);
              return (
                <Link
                  key={brand.slug}
                  to={`/brand/${brand.slug}`}
                  className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-label-sm text-secondary uppercase font-bold tracking-wider">
                        {brand.origin}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm tabular-nums">
                        {count} Products
                      </span>
                    </div>
                    <h2 className="font-headline-md text-primary font-extrabold group-hover:text-secondary transition-colors">
                      {brand.name}
                    </h2>
                    <p className="font-label-md text-primary-container">{brand.tagline}</p>
                    <p className="font-body-sm text-on-surface-variant leading-relaxed">
                      {brand.description}
                    </p>
                  </div>
                  <div className="pt-5 flex items-center gap-1.5 font-label-md text-primary font-bold group-hover:text-secondary">
                    <span>Shop {brand.name}</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  const pageTitle =
    mode === 'category'
      ? categoryInfo?.name || 'Category Not Found'
      : mode === 'brand'
        ? brandInfo?.name || brandSlug || 'Brand'
        : mode === 'special-offers'
          ? 'Special Offers & Trend Radar'
          : 'Shop All Products';

  const pageDesc =
    mode === 'category'
      ? categoryInfo?.description || 'Browse authentic international products in this category.'
      : mode === 'brand'
        ? brandInfo?.description || 'Browse all authentic products from this brand.'
        : mode === 'special-offers'
          ? 'Explore weekly hot deals, promotional discounts, and curated Seoul bundles.'
          : 'Browse the complete HI OPPA catalog across Korean beauty, gourmet ramyun, wellness, fashion, and tech.';

  const pageTag =
    mode === 'category'
      ? categoryInfo?.shortTag || 'Curated Category'
      : mode === 'brand'
        ? brandInfo?.origin || 'Official Brand'
        : mode === 'special-offers'
          ? 'Limited Offers'
          : 'Complete Catalog';

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-surface-container-low py-8">
        <div className="max-w-7xl mx-auto px-gutter">
          <nav className="flex items-center gap-2 font-label-md text-on-surface-variant mb-4">
            <Link to="/" className="hover:text-secondary">
              Home
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            {mode === 'brand' && (
              <>
                <Link to="/brands" className="hover:text-secondary">
                  Brands
                </Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              </>
            )}
            <span className="text-primary font-bold">{pageTitle}</span>
          </nav>

          <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full font-label-sm uppercase tracking-wider font-bold">
                  {pageTag}
                </span>
                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full font-label-sm font-semibold">
                  100% Genuine Authentic Imports
                </span>
              </div>
              <h1 className="font-headline-lg text-primary-container font-extrabold">{pageTitle}</h1>
              <p className="font-body-md text-on-surface-variant">{pageDesc}</p>
            </div>

            <div className="shrink-0 text-left lg:text-right">
              <span className="font-label-sm text-on-surface-variant block uppercase tracking-wider">
                Available Catalog
              </span>
              <span className="font-headline-md text-primary font-bold tabular-nums">
                {filteredProducts.length} Products
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-8 md:py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 items-start">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-3 bg-surface-container-lowest p-6 rounded-xl shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-primary">tune</span>
                  <h2 className="font-headline-sm text-primary font-bold">Filters</h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBrands([]);
                    setSelectedCategoryFilter('all');
                    setMaxPrice(20000);
                    setInStockOnly(false);
                    setNewArrivalsOnly(false);
                  }}
                  className="font-label-sm text-secondary hover:underline font-bold uppercase cursor-pointer"
                >
                  Clear All
                </button>
              </div>

              {(mode === 'shop' || mode === 'brand' || mode === 'special-offers') && (
                <div className="space-y-2.5">
                  <h3 className="font-label-lg text-primary font-bold uppercase tracking-wider">
                    Category
                  </h3>
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedCategoryFilter('all')}
                      className={`w-full text-left font-body-sm py-1 cursor-pointer ${
                        selectedCategoryFilter === 'all'
                          ? 'text-secondary font-bold'
                          : 'text-on-surface-variant hover:text-secondary'
                      }`}
                    >
                      All Categories
                    </button>
                    {allCategories.map((c) => (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => setSelectedCategoryFilter(c.slug)}
                        className={`w-full text-left font-body-sm py-1 cursor-pointer ${
                          selectedCategoryFilter === c.slug
                            ? 'text-secondary font-bold'
                            : 'text-on-surface-variant hover:text-secondary'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {mode !== 'brand' && (
                <div className="space-y-2.5 pt-3 border-t border-outline-variant/20">
                  <h3 className="font-label-lg text-primary font-bold uppercase tracking-wider">
                    Brand
                  </h3>
                  <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                    {allBrands.map((b) => {
                      const count = baseProducts.filter((p) => p.brandSlug === b.slug).length;
                      if (count === 0) return null;
                      return (
                        <label
                          key={b.slug}
                          className="flex items-center justify-between font-body-sm text-on-surface cursor-pointer py-0.5"
                        >
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={selectedBrands.includes(b.slug)}
                              onChange={() => toggleBrand(b.slug)}
                              className="w-4 h-4 accent-primary-container cursor-pointer"
                            />
                            <span>{b.name}</span>
                          </span>
                          <span className="font-label-sm text-on-surface-variant tabular-nums">
                            {count}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-3 pt-3 border-t border-outline-variant/20">
                <h3 className="font-label-lg text-primary font-bold uppercase tracking-wider">
                  Max Price
                </h3>
                <input
                  type="range"
                  min={500}
                  max={20000}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary-container cursor-pointer"
                />
                <div className="font-label-md text-primary font-bold tabular-nums">
                  Up to {formatLkr(maxPrice)}
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-outline-variant/20">
                <label className="flex items-center gap-2 font-body-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 accent-primary-container cursor-pointer"
                  />
                  <span>In Stock Only</span>
                </label>
                <label className="flex items-center gap-2 font-body-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newArrivalsOnly}
                    onChange={(e) => setNewArrivalsOnly(e.target.checked)}
                    className="w-4 h-4 accent-primary-container cursor-pointer"
                  />
                  <span>New Arrivals</span>
                </label>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="lg:col-span-9 space-y-6">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-4">
                <p className="font-body-md text-on-surface font-medium">
                  Showing <strong className="text-primary tabular-nums">{filteredProducts.length}</strong>{' '}
                  products
                </p>
                <div className="flex items-center gap-2">
                  <span className="font-label-sm text-on-surface-variant">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-surface-container-low font-label-md text-on-surface px-3 py-1.5 rounded-lg focus:outline-none cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="popularity">Popularity</option>
                    <option value="newest">Newest First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="bg-surface-container-lowest rounded-xl p-12 text-center shadow-sm space-y-4">
                  <span className="material-symbols-outlined text-[40px] text-secondary">
                    inventory_2
                  </span>
                  <h3 className="font-headline-md text-primary font-bold">
                    No matching products found
                  </h3>
                  <p className="font-body-md text-on-surface-variant">
                    Try resetting your active filters or explore our full store catalog.
                  </p>
                  <Link
                    to="/shop"
                    className="inline-block px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors"
                  >
                    Browse All Products
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant={product.categorySlug === 'food-beverages' ? 'food' : 'cosmetics'}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
