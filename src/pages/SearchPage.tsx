import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { productService } from '../services/productService';
import { searchService } from '../services/searchService';
import { SortOption } from '../types/ecommerce';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'all';

  const [queryInput, setQueryInput] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    searchService.getRecentSearches(),
  );

  const activeQuery = searchParams.get('q') || '';
  const activeCategory = searchParams.get('category') || 'all';

  const suggestions = useMemo(
    () => searchService.getSuggestions(activeQuery, activeCategory),
    [activeQuery, activeCategory],
  );

  const matchedProducts = useMemo(() => {
    const raw = searchService.searchAll(activeQuery, activeCategory);
    return productService.filterProducts(raw, {
      brands: [],
      subcategories: [],
      skinConcerns: [],
      heatLevels: [],
      dietaryTags: [],
      inStockOnly: false,
      specialOffersOnly: false,
      newArrivalsOnly: false,
      popularOnly: false,
      searchQuery: '',
      sortBy,
    });
  }, [activeQuery, activeCategory, sortBy]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = queryInput.trim();
    if (clean) {
      setRecentSearches(searchService.saveRecentSearch(clean));
    }
    const next = new URLSearchParams();
    if (clean) next.set('q', clean);
    if (selectedCategory !== 'all') next.set('category', selectedCategory);
    setSearchParams(next);
  };

  const applyQuickTerm = (term: string) => {
    setQueryInput(term);
    setRecentSearches(searchService.saveRecentSearch(term));
    setSearchParams({ q: term });
  };

  const clearSearch = () => {
    setQueryInput('');
    setSelectedCategory('all');
    setSearchParams({});
  };

  return (
    <div className="flex flex-col w-full bg-surface">
      <section className="bg-surface-container-low py-8">
        <div className="max-w-7xl mx-auto px-gutter space-y-5">
          <nav className="flex items-center gap-2 font-label-md text-on-surface-variant">
            <Link to="/" className="hover:text-secondary">
              Home
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">Search</span>
          </nav>

          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm space-y-4">
            <h1 className="font-headline-lg text-primary-container font-extrabold">
              Search HI OPPA Global Catalog
            </h1>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 flex items-center bg-surface-container-low rounded-full px-4 py-2">
                <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                  search
                </span>
                <input
                  type="text"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  placeholder="Search Medicube, Anua, Carbo HOTDAK, Ramen, Skincare..."
                  className="w-full bg-transparent font-body-md text-on-surface focus:outline-none"
                />
                {queryInput && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="text-on-surface-variant hover:text-on-surface cursor-pointer"
                    aria-label="Clear search"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                )}
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-surface-container-low rounded-full px-4 py-2.5 font-label-md text-on-surface focus:outline-none"
              >
                <option value="all">All Categories</option>
                <option value="cosmetics-skincare">Cosmetics &amp; Skincare</option>
                <option value="food-beverages">Food &amp; Beverages</option>
                <option value="health-beauty">Health &amp; Beauty</option>
                <option value="fashion-accessories">Fashion &amp; Accessories</option>
                <option value="electronics">Electronics</option>
                <option value="korean-products">Korean Products</option>
                <option value="other-products">Other Products</option>
              </select>

              <button
                type="submit"
                className="px-7 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-label-sm text-on-surface-variant uppercase">Try:</span>
              {(recentSearches.length > 0
                ? recentSearches
                : ['Medicube', 'Anua', 'Carbo HOTDAK', 'Ramen', 'Skincare']
              ).map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => applyQuickTerm(term)}
                  className="px-3 py-1 rounded-full bg-surface-container-low hover:bg-secondary-fixed hover:text-on-secondary-fixed font-label-sm font-semibold transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-7xl mx-auto px-gutter space-y-6">
          {/* Brand & Category Matches */}
          {activeQuery && (suggestions.brands.length > 0 || suggestions.categories.length > 0) && (
            <div className="flex flex-wrap items-center gap-3">
              {suggestions.brands.map((b) => (
                <Link
                  key={b.slug}
                  to={`/brand/${b.slug}`}
                  className="px-4 py-2 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md font-bold hover:bg-secondary hover:text-on-secondary transition-colors"
                >
                  Brand: {b.name} →
                </Link>
              ))}
              {suggestions.categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className="px-4 py-2 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md font-bold hover:bg-primary-container hover:text-on-primary transition-colors"
                >
                  Category: {c.name} →
                </Link>
              ))}
            </div>
          )}

          {/* Results Toolbar */}
          <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-4">
            <p className="font-body-md text-on-surface">
              {activeQuery ? (
                <>
                  Showing <strong className="tabular-nums">{matchedProducts.length}</strong> results
                  for &ldquo;<strong>{activeQuery}</strong>&rdquo;
                </>
              ) : (
                <>
                  Showing all <strong className="tabular-nums">{matchedProducts.length}</strong>{' '}
                  products
                </>
              )}
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-surface-container-low font-label-md px-3 py-1.5 rounded-lg focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="popularity">Popularity</option>
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {matchedProducts.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-2xl p-12 text-center shadow-sm space-y-4">
              <span className="material-symbols-outlined text-[42px] text-secondary">
                search_off
              </span>
              <h2 className="font-headline-md text-primary font-bold">
                No products matched &ldquo;{activeQuery}&rdquo;
              </h2>
              <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
                Try searching by brand (Medicube, Anua, Nongshim, Migawon) or browse our top
                categories.
              </p>
              <button
                type="button"
                onClick={clearSearch}
                className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
              {matchedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant={product.categorySlug === 'food-beverages' ? 'food' : 'cosmetics'}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
