import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { COMPANY_INFO } from '../constants/company';
import { useStore } from '../context/StoreContext';
import { categoryService } from '../services/categoryService';
import { searchService } from '../services/searchService';
import { formatLkr } from '../utils/formatters';
import { ProductImage } from './ProductImage';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop All' },
  { to: '/category/cosmetics-skincare', label: 'Cosmetics & Skincare' },
  { to: '/category/food-beverages', label: 'Food & Beverages' },
  { to: '/category/health-beauty', label: 'Health & Beauty' },
  { to: '/category/fashion-accessories', label: 'Fashion & Accessories' },
  { to: '/category/electronics', label: 'Electronics' },
  { to: '/category/korean-products', label: 'Korean Products' },
  { to: '/brands', label: 'Brands' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { cartSummary, wishlistIds, customer, openCartDrawer } = useStore();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    searchService.getRecentSearches(),
  );

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const categories = categoryService.getAll();

  const suggestions = searchService.getSuggestions(searchQuery, selectedCategory);
  const hasSuggestions =
    suggestions.products.length > 0 ||
    suggestions.brands.length > 0 ||
    suggestions.categories.length > 0;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
        setIsCategoryMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      setRecentSearches(searchService.saveRecentSearch(q));
    }
    setIsSearchFocused(false);
    setIsMobileMenuOpen(false);
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    navigate(`/search?${params.toString()}`);
  };

  const selectedCategoryLabel =
    selectedCategory === 'all'
      ? 'All Categories'
      : categories.find((c) => c.slug === selectedCategory)?.name || 'All Categories';

  return (
    <>
    <header className="sticky top-0 left-0 w-full z-40 bg-surface/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(7,27,56,0.06)]">
      {/* Top Announcement Bar */}
      <div className="bg-primary-container text-on-primary font-body-sm">
        <div className="max-w-7xl mx-auto px-gutter flex items-center justify-between py-1.5 gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="material-symbols-outlined text-[15px] text-tertiary-fixed shrink-0">
              verified
            </span>
            <span className="hidden sm:inline font-medium truncate">
              Discover the World with HI OPPA | Islandwide Delivery Available | Authentic Korean
              &amp; Global Trends
            </span>
            <span className="sm:hidden font-medium truncate">
              Islandwide Delivery | 100% Authentic Korean Trends
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 text-slate-200 font-label-sm shrink-0">
            <a
              href={COMPANY_INFO.contacts.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]">call</span>
              <span>{COMPANY_INFO.contacts.whatsappDisplay}</span>
            </a>
            <div className="hidden sm:block h-3 w-px bg-slate-600" />
            <div className="hidden sm:flex items-center gap-1">
              <span>LKR</span>
            </div>
            <div className="hidden sm:block h-3 w-px bg-slate-600" />
            <div className="hidden sm:flex items-center gap-1">
              <span>EN</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-gutter py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-3 sm:gap-5 lg:gap-6">
          {/* Mobile Menu Trigger + Official HI OPPA Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary-container hover:bg-surface-container transition-colors cursor-pointer"
              aria-label="Open navigation menu"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>

            <Link to="/" className="flex items-center gap-2.5 sm:gap-3">
              <img
                src={COMPANY_INFO.logos.hiOppa}
                alt="HI OPPA Official Brand Logo"
                className="h-9 sm:h-12 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span className="font-headline-sm text-primary-container tracking-tight leading-none font-bold">
                  HI OPPA
                </span>
                <span className="font-label-sm text-secondary uppercase tracking-widest text-[9px]">
                  Korea &amp; Global
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Global Search Bar */}
          <div ref={searchContainerRef} className="flex-1 max-w-2xl hidden md:block relative lg:mx-2">
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center bg-surface-container-low rounded-full p-1 shadow-[0_2px_8px_-2px_rgba(7,27,56,0.06)]"
            >
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => setIsCategoryMenuOpen((v) => !v)}
                  className="flex items-center gap-1 pl-4 pr-3 py-1.5 text-on-surface-variant font-label-md bg-transparent hover:text-on-surface shrink-0 cursor-pointer"
                >
                  <span className="max-w-[120px] truncate">{selectedCategoryLabel}</span>
                  <span className="material-symbols-outlined text-[16px]">expand_more</span>
                </button>

                {isCategoryMenuOpen && (
                  <div className="absolute left-0 top-full mt-2 w-56 rounded-2xl bg-surface-container-lowest shadow-xl p-2 z-50 border border-outline-variant/20">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory('all');
                        setIsCategoryMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl font-label-md transition-colors cursor-pointer ${
                        selectedCategory === 'all'
                          ? 'bg-primary-container text-on-primary font-bold'
                          : 'text-on-surface hover:bg-surface-container-low'
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat.slug);
                          setIsCategoryMenuOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl font-label-md transition-colors cursor-pointer ${
                          selectedCategory === cat.slug
                            ? 'bg-primary-container text-on-primary font-bold'
                            : 'text-on-surface hover:bg-surface-container-low'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="h-4 w-px bg-outline-variant shrink-0" />

              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                }}
                placeholder="Search genuine Korean cosmetics, noodles, snacks, global brands..."
                className="w-full bg-transparent px-3 py-1.5 font-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none"
                aria-label="Search products"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-on-surface-variant hover:text-on-surface cursor-pointer"
                  aria-label="Clear search query"
                >
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              )}

              <button
                type="submit"
                className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0 hover:bg-secondary transition-colors cursor-pointer"
                aria-label="Submit search"
              >
                <span className="material-symbols-outlined text-[18px]">search</span>
              </button>
            </form>

            {/* Live Search Suggestions Dropdown */}
            <AnimatePresence>
              {isSearchFocused && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 right-0 top-full mt-2 bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/20 p-4 z-50 max-h-[70vh] overflow-y-auto"
                >
                  {!searchQuery.trim() ? (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-on-surface-variant uppercase tracking-wider">
                          Popular &amp; Recent Searches
                        </span>
                        {recentSearches.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              searchService.clearRecentSearches();
                              setRecentSearches([]);
                            }}
                            className="font-label-sm text-secondary hover:underline cursor-pointer"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(recentSearches.length > 0
                          ? recentSearches
                          : ['Medicube', 'Anua', 'Carbo HOTDAK', 'Ramen', 'Skincare']
                        ).map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              setSearchQuery(term);
                              setIsSearchFocused(false);
                              navigate(`/search?q=${encodeURIComponent(term)}`);
                            }}
                            className="px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-secondary-fixed hover:text-on-secondary-fixed font-label-md text-on-surface transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : hasSuggestions ? (
                    <div className="space-y-4">
                      {suggestions.brands.length > 0 && (
                        <div>
                          <span className="font-label-sm text-on-surface-variant uppercase tracking-wider block mb-2">
                            Matching Brands
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {suggestions.brands.map((b) => (
                              <Link
                                key={b.slug}
                                to={`/brand/${b.slug}`}
                                onClick={() => setIsSearchFocused(false)}
                                className="px-3 py-1 rounded-full bg-secondary-fixed/60 text-on-secondary-fixed font-label-md hover:bg-secondary hover:text-on-secondary transition-colors"
                              >
                                {b.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {suggestions.categories.length > 0 && (
                        <div>
                          <span className="font-label-sm text-on-surface-variant uppercase tracking-wider block mb-2">
                            Matching Categories
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {suggestions.categories.map((c) => (
                              <Link
                                key={c.slug}
                                to={`/category/${c.slug}`}
                                onClick={() => setIsSearchFocused(false)}
                                className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-md hover:bg-primary-container hover:text-on-primary transition-colors"
                              >
                                {c.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {suggestions.products.length > 0 && (
                        <div>
                          <span className="font-label-sm text-on-surface-variant uppercase tracking-wider block mb-2">
                            Matching Products
                          </span>
                          <div className="divide-y divide-outline-variant/15">
                            {suggestions.products.map((prod) => (
                              <Link
                                key={prod.id}
                                to={`/product/${prod.id}`}
                                onClick={() => {
                                  setRecentSearches(searchService.saveRecentSearch(searchQuery));
                                  setIsSearchFocused(false);
                                }}
                                className="flex items-center gap-3 py-2 hover:bg-surface-container-low px-2 rounded-xl transition-colors"
                              >
                                <div className="w-11 h-11 rounded-lg bg-surface-container-low p-1 shrink-0 overflow-hidden">
                                  <ProductImage
                                    src={prod.images[0]}
                                    alt={prod.name}
                                    brand={prod.brand}
                                    className="w-full h-full object-contain"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="font-label-md text-on-surface font-bold truncate">
                                    {prod.name}
                                  </div>
                                  <div className="font-body-sm text-on-surface-variant truncate">
                                    {prod.brand} • {prod.category}
                                  </div>
                                </div>
                                <span className="font-label-md text-primary font-extrabold shrink-0 tabular-nums">
                                  {formatLkr(prod.priceLkr)}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full py-2.5 rounded-xl bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors cursor-pointer"
                      >
                        View all results for &ldquo;{searchQuery}&rdquo;
                      </button>
                    </div>
                  ) : (
                    <div className="text-center py-6 space-y-2">
                      <p className="font-label-lg text-on-surface font-bold">
                        No matches for &ldquo;{searchQuery}&rdquo;
                      </p>
                      <p className="font-body-sm text-on-surface-variant">
                        Try searching for Medicube, Anua, Carbo HOTDAK, Ramen, or Skincare.
                      </p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Action Icons: Wishlist, Cart, Login (far right) */}
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <Link
              to="/search"
              className="md:hidden w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-secondary transition-colors"
              aria-label="Search products"
            >
              <span className="material-symbols-outlined text-[20px]">search</span>
            </Link>

            <Link
              to="/wishlist"
              className="relative flex flex-col items-center text-on-surface-variant hover:text-secondary transition-colors"
            >
              <div className="relative">
                <span className="material-symbols-outlined text-[23px]">favorite</span>
                {wishlistIds.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-secondary text-on-secondary rounded-full w-4 h-4 flex items-center justify-center font-label-sm text-[9px] font-bold tabular-nums">
                    {wishlistIds.length}
                  </span>
                )}
              </div>
              <span className="font-label-sm text-[10px] hidden sm:block mt-0.5">Wishlist</span>
            </Link>

            <button
              type="button"
              onClick={openCartDrawer}
              className="flex items-center gap-2 group cursor-pointer"
              aria-label="Open shopping cart"
            >
              <div className="relative text-on-surface-variant group-hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[25px]">shopping_bag</span>
                <span className="absolute -top-1 -right-2 bg-secondary text-on-secondary rounded-full w-4 h-4 flex items-center justify-center font-label-sm text-[9px] font-bold tabular-nums">
                  {cartSummary.totalQuantity}
                </span>
              </div>
              <div className="hidden lg:flex flex-col text-left">
                <span className="font-label-sm text-on-surface-variant leading-none">Cart</span>
                <span className="font-label-md text-primary font-bold leading-tight tabular-nums">
                  {formatLkr(cartSummary.subtotalLkr)}
                </span>
              </div>
            </button>

            <div className="hidden sm:block h-5 w-px bg-outline-variant/40 shrink-0" />

            <Link
              to="/account"
              className="relative w-9 h-9 rounded-full bg-primary text-on-primary hover:bg-secondary transition-colors flex items-center justify-center shrink-0"
              aria-label={customer ? `Account (${customer.fullName})` : 'Sign In'}
              title={customer ? customer.fullName : 'Sign In'}
            >
              <span className="material-symbols-outlined text-[19px]">person</span>
              {customer && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-surface"
                  aria-hidden="true"
                />
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Navigation Row */}
      <nav
        className="hidden lg:block bg-surface-container-lowest/90 border-t border-outline-variant/15"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-gutter flex items-center justify-between gap-4 py-2.5 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-3 xl:gap-4 text-on-surface-variant font-sans text-[11.5px] xl:text-[12px] font-semibold tracking-[0.01em] shrink-0">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-secondary font-bold underline underline-offset-8 decoration-2'
                      : 'hover:text-secondary'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              to="/special-offers"
              className="bg-secondary-fixed text-on-secondary-fixed px-2.5 py-0.5 rounded-full font-sans text-[10px] font-bold uppercase tracking-wider whitespace-nowrap hover:bg-secondary hover:text-on-secondary transition-colors"
            >
              Trend Radar
            </Link>
            <Link
              to="/category/korean-products"
              className="bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-0.5 rounded-full font-sans text-[10px] font-bold uppercase tracking-wider whitespace-nowrap hover:opacity-90 transition-opacity"
            >
              K-Wave
            </Link>
          </div>
        </div>
      </nav>
    </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs lg:hidden flex"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-80 max-w-[85vw] bg-surface-container-lowest h-full shadow-2xl flex flex-col overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5 bg-primary-container text-on-primary flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={COMPANY_INFO.logos.hiOppa}
                    alt="HI OPPA Logo"
                    className="h-9 w-auto object-contain bg-white rounded-lg p-1"
                  />
                  <div>
                    <div className="font-headline-sm font-bold leading-none">HI OPPA</div>
                    <div className="font-label-sm text-secondary-fixed mt-0.5">
                      Bringing the World Closer to You.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center cursor-pointer"
                  aria-label="Close mobile menu"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="p-4 border-b border-outline-variant/20">
                <div className="flex items-center bg-surface-container-low rounded-full px-3 py-1.5">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search cosmetics, ramyun, brands..."
                    className="w-full bg-transparent text-body-sm text-on-surface focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0"
                    aria-label="Search"
                  >
                    <span className="material-symbols-outlined text-[16px]">search</span>
                  </button>
                </div>
              </form>

              <div className="p-4 space-y-1 flex-1">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-3.5 py-2.5 rounded-xl font-label-lg transition-colors ${
                        isActive
                          ? 'bg-secondary-fixed text-on-secondary-fixed font-bold'
                          : 'text-on-surface hover:bg-surface-container-low'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <Link
                  to="/special-offers"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3.5 py-2.5 rounded-xl font-label-lg text-secondary font-bold hover:bg-surface-container-low"
                >
                  Special Offers &amp; Trend Radar
                </Link>
              </div>

              <div className="p-4 border-t border-outline-variant/20 space-y-2 bg-surface-container-low">
                <Link
                  to="/account"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-surface-container-lowest text-on-surface font-label-md font-bold"
                >
                  <span className="material-symbols-outlined text-[18px]">person</span>
                  <span>{customer ? customer.fullName : 'Sign In'}</span>
                </Link>
                <a
                  href={COMPANY_INFO.contacts.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-primary-container text-on-primary font-label-md font-bold"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>WhatsApp {COMPANY_INFO.contacts.whatsappDisplay}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
