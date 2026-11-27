import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { COMPANY_INFO } from '../constants/company';
import { brandService } from '../services/brandService';
import { categoryService } from '../services/categoryService';
import { productService } from '../services/productService';
import { BrandSlug, SortOption } from '../types/ecommerce';
import { formatLkr } from '../utils/formatters';

const FOOD_BRAND_PILLS: { slug: BrandSlug; label: string }[] = [
  { slug: 'nongshim', label: 'Nongshim' },
  { slug: 'migawon', label: 'Migawon' },
  { slug: 'ottogi', label: 'Ottogi' },
  { slug: 'yopokki', label: 'Yopokki' },
  { slug: 'haitai', label: 'Haitai' },
  { slug: 'binggrae', label: 'Binggrae' },
  { slug: 'cj-bibigo', label: 'CJ Bibigo' },
  { slug: 'lotte', label: 'Lotte' },
];

const HEAT_OPTIONS = [
  { level: 1, label: 'Mild / Savory', fires: 1, color: 'text-amber-500' },
  { level: 2, label: 'Medium Spicy', fires: 2, color: 'text-amber-600' },
  { level: 3, label: 'Hot & Fiery (Level 3)', fires: 3, color: 'text-secondary' },
  { level: 4, label: 'Extreme Buldak Heat (4-5)', fires: 4, color: 'text-error' },
];

const DIETARY_STYLES = [
  'Halal-Friendly / Vegetarian',
  'Stir-Fry / Brothless',
  'Hearty Soup / Rich Broth',
  'Microwave / Cup Noodles',
];

export function FoodBeveragesPage() {
  const category = categoryService.getBySlug('food-beverages')!;
  const allFood = useMemo(() => productService.getByCategory('food-beverages'), []);

  const [selectedBrands, setSelectedBrands] = useState<BrandSlug[]>([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [selectedHeatLevels, setSelectedHeatLevels] = useState<number[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [inCategorySearch, setInCategorySearch] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(3500);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [specialOffersOnly, setSpecialOffersOnly] = useState(false);
  const [newArrivalsOnly, setNewArrivalsOnly] = useState(false);
  const [popularOnly, setPopularOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleLimit, setVisibleLimit] = useState(15);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return productService.filterProducts(allFood, {
      categorySlug: 'food-beverages',
      brands: selectedBrands,
      subcategories: selectedSubcategories,
      skinConcerns: [],
      heatLevels: selectedHeatLevels,
      dietaryTags: selectedDietary,
      minPrice: 0,
      maxPrice,
      inStockOnly,
      specialOffersOnly,
      newArrivalsOnly,
      popularOnly,
      searchQuery: inCategorySearch,
      sortBy,
    });
  }, [
    allFood,
    selectedBrands,
    selectedSubcategories,
    selectedHeatLevels,
    selectedDietary,
    maxPrice,
    inStockOnly,
    specialOffersOnly,
    newArrivalsOnly,
    popularOnly,
    inCategorySearch,
    sortBy,
  ]);

  const displayedProducts = filteredProducts.slice(0, visibleLimit);

  const toggleBrand = (slug: BrandSlug) => {
    setSelectedBrands((prev) =>
      prev.includes(slug) ? prev.filter((b) => b !== slug) : [...prev, slug],
    );
  };

  const toggleSubcategory = (slug: string) => {
    setSelectedSubcategories((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  };

  const toggleHeat = (level: number) => {
    setSelectedHeatLevels((prev) =>
      prev.includes(level) ? prev.filter((h) => h !== level) : [...prev, level],
    );
  };

  const toggleDietary = (tag: string) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedSubcategories([]);
    setSelectedHeatLevels([]);
    setSelectedDietary([]);
    setInCategorySearch('');
    setMaxPrice(3500);
    setInStockOnly(false);
    setSpecialOffersOnly(false);
    setNewArrivalsOnly(false);
    setPopularOnly(false);
  };

  const hasActiveFilters =
    selectedBrands.length > 0 ||
    selectedSubcategories.length > 0 ||
    selectedHeatLevels.length > 0 ||
    selectedDietary.length > 0 ||
    inCategorySearch.trim() !== '' ||
    maxPrice < 3500 ||
    inStockOnly ||
    specialOffersOnly ||
    newArrivalsOnly ||
    popularOnly;

  const renderSidebar = () => (
    <div className="space-y-6">
      {/* Filter Header & Reset */}
      <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-primary-container">
              tune
            </span>
            <h2 className="font-headline-sm font-bold text-on-surface">Filters</h2>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="font-label-md text-secondary hover:underline font-semibold cursor-pointer"
            >
              Reset All
            </button>
          )}
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {selectedBrands.map((brandSlug) => {
              const label = FOOD_BRAND_PILLS.find((b) => b.slug === brandSlug)?.label || brandSlug;
              return (
                <button
                  key={brandSlug}
                  type="button"
                  onClick={() => toggleBrand(brandSlug)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm font-semibold cursor-pointer"
                >
                  {label}
                  <span className="material-symbols-outlined text-[12px] hover:text-error">
                    close
                  </span>
                </button>
              );
            })}

            {selectedSubcategories.map((subSlug) => {
              const label = category.subcategories.find((s) => s.slug === subSlug)?.name || subSlug;
              return (
                <button
                  key={subSlug}
                  type="button"
                  onClick={() => toggleSubcategory(subSlug)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-semibold cursor-pointer"
                >
                  {label}
                  <span className="material-symbols-outlined text-[12px] hover:text-error">
                    close
                  </span>
                </button>
              );
            })}

            {selectedHeatLevels.map((lvl) => {
              const label = HEAT_OPTIONS.find((h) => h.level === lvl)?.label || `Level ${lvl}`;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => toggleHeat(lvl)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-semibold cursor-pointer"
                >
                  {label}
                  <span className="material-symbols-outlined text-[12px] hover:text-error">
                    close
                  </span>
                </button>
              );
            })}

            {maxPrice < 3500 && (
              <button
                type="button"
                onClick={() => setMaxPrice(3500)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm font-semibold cursor-pointer"
              >
                Up to {formatLkr(maxPrice)}
                <span className="material-symbols-outlined text-[12px] hover:text-error">close</span>
              </button>
            )}
          </div>
        )}

        {/* Search In-Category */}
        <div className="relative pt-1">
          <input
            type="text"
            value={inCategorySearch}
            onChange={(e) => setInCategorySearch(e.target.value)}
            placeholder="Search noodles, snacks, drinks..."
            className="w-full bg-surface-container-low pl-9 pr-3 py-2 rounded-lg font-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary-container"
          />
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant absolute left-2.5 top-3.5">
            search
          </span>
        </div>
      </div>

      {/* Heat Meter / Spice Level Filter */}
      <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm space-y-3">
        <h3 className="font-label-lg font-bold text-on-surface flex items-center gap-1.5">
          <span className="material-symbols-outlined text-error text-[18px]">
            local_fire_department
          </span>
          Heat Meter / Spice Level
        </h3>
        <div className="space-y-2 pt-1 font-body-sm">
          {HEAT_OPTIONS.map((opt) => {
            const checked = selectedHeatLevels.includes(opt.level);
            return (
              <label
                key={opt.level}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleHeat(opt.level)}
                    className="w-4 h-4 rounded accent-secondary cursor-pointer"
                  />
                  <span className={checked ? 'font-semibold text-secondary' : 'group-hover:text-secondary'}>
                    {opt.label}
                  </span>
                </div>
                <div className={`flex ${opt.color}`}>
                  {Array.from({ length: opt.fires }).map((_, idx) => (
                    <span
                      key={idx}
                      className="material-symbols-outlined text-[14px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      local_fire_department
                    </span>
                  ))}
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* Food Subcategories (All 6 required subcategories) */}
      <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm space-y-3">
        <h3 className="font-label-lg font-bold text-on-surface">Subcategories</h3>
        <div className="space-y-2 pt-1 font-body-sm">
          {category.subcategories.map((sub) => {
            const count = allFood.filter((p) => p.subcategorySlug === sub.slug).length;
            const checked = selectedSubcategories.includes(sub.slug);
            return (
              <label
                key={sub.slug}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleSubcategory(sub.slug)}
                    className="w-4 h-4 rounded accent-secondary cursor-pointer"
                  />
                  <span className={checked ? 'font-semibold text-on-surface' : 'group-hover:text-secondary'}>
                    {sub.name}
                  </span>
                </div>
                <span className="text-on-surface-variant font-label-sm tabular-nums">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm space-y-3">
        <h3 className="font-label-lg font-bold text-on-surface">Brands</h3>
        <div className="space-y-2 pt-1 font-body-sm">
          {FOOD_BRAND_PILLS.map((brand) => {
            const count = brandService.getProductCountForBrand(brand.slug, 'food-beverages');
            const checked = selectedBrands.includes(brand.slug);
            return (
              <label
                key={brand.slug}
                className="flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleBrand(brand.slug)}
                    className="w-4 h-4 rounded accent-secondary cursor-pointer"
                  />
                  <span className={checked ? 'font-semibold text-on-surface' : 'group-hover:text-secondary'}>
                    {brand.label}
                  </span>
                </div>
                <span className="text-on-surface-variant font-label-sm tabular-nums">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm space-y-3">
        <h3 className="font-label-lg font-bold text-on-surface">Price Range (LKR)</h3>
        <div className="space-y-3 pt-1">
          <input
            type="range"
            min={500}
            max={3500}
            step={50}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-primary-container cursor-pointer"
            aria-label="Maximum food price"
          />
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 p-2 rounded-lg bg-surface-container-low font-body-sm text-on-surface text-center font-semibold tabular-nums">
              LKR 500
            </div>
            <span className="text-on-surface-variant text-body-sm">—</span>
            <div className="flex-1 p-2 rounded-lg bg-surface-container-low font-body-sm text-on-surface text-center font-semibold tabular-nums">
              {formatLkr(maxPrice)}
            </div>
          </div>
        </div>
      </div>

      {/* Dietary, Style & Collections */}
      <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm space-y-3">
        <h3 className="font-label-lg font-bold text-on-surface">Dietary &amp; Collections</h3>
        <div className="space-y-2 pt-1 font-body-sm">
          {DIETARY_STYLES.map((tag) => (
            <label key={tag} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedDietary.includes(tag)}
                onChange={() => toggleDietary(tag)}
                className="w-4 h-4 rounded accent-secondary cursor-pointer"
              />
              <span className="group-hover:text-secondary">{tag}</span>
            </label>
          ))}
          <hr className="border-outline-variant/20 my-2" />
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="w-4 h-4 rounded accent-secondary cursor-pointer"
            />
            <span>In Stock Only</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={specialOffersOnly}
              onChange={(e) => setSpecialOffersOnly(e.target.checked)}
              className="w-4 h-4 rounded accent-secondary cursor-pointer"
            />
            <span>Special Offers</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={newArrivalsOnly}
              onChange={(e) => setNewArrivalsOnly(e.target.checked)}
              className="w-4 h-4 rounded accent-secondary cursor-pointer"
            />
            <span>New Arrivals</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={popularOnly}
              onChange={(e) => setPopularOnly(e.target.checked)}
              className="w-4 h-4 rounded accent-secondary cursor-pointer"
            />
            <span>Popular Products</span>
          </label>
        </div>
      </div>

      {/* Quick Help Card */}
      <div className="p-5 rounded-xl bg-primary-container text-on-primary space-y-3">
        <span className="material-symbols-outlined text-[24px] text-tertiary-fixed">
          headset_mic
        </span>
        <h4 className="font-headline-sm font-bold">Ramyun Concierge</h4>
        <p className="font-body-sm text-slate-200">
          Need bulk catering, cafe supplies, or personalized spice guidance? Chat directly with our
          Colombo gourmet specialists.
        </p>
        <a
          href={COMPANY_INFO.contacts.whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest text-primary font-label-md font-bold hover:bg-tertiary-fixed transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] text-secondary">chat</span>
          WhatsApp Support
        </a>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col w-full">
      {/* Top Breadcrumb & Ambient Category Header */}
      <section className="w-full bg-surface-container-low/70 py-6">
        <div className="max-w-7xl mx-auto px-gutter">
          <nav
            className="flex items-center gap-2 font-label-md text-on-surface-variant mb-4"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="hover:text-secondary transition-colors">
              Home
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <Link to="/shop" className="hover:text-secondary transition-colors">
              Categories
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-on-surface font-bold">Food &amp; Beverages</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm uppercase tracking-wider font-bold">
                <span className="material-symbols-outlined text-[14px]">restaurant_menu</span>
                Direct Seoul Imports • 100% Certified
              </div>
              <h1 className="font-display-lg-mobile md:font-display-lg text-on-surface tracking-tight font-extrabold">
                Korean Gourmet, Ramyun &amp; Asian Treats
              </h1>
              <p className="font-body-lg text-on-surface-variant leading-relaxed">
                {category.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 rounded-xl bg-surface-container-lowest shadow-sm shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-tertiary-fixed">
                  inventory_2
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-lg font-bold text-on-surface tabular-nums">
                  {filteredProducts.length} Imported Gourmet Items
                </span>
                <span className="font-body-sm text-on-surface-variant">
                  Temperature-Controlled Air &amp; Sea Shipping
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Horizontal Brand & Cuisine Quick Filters */}
      <section className="w-full bg-surface-container-lowest sticky top-[88px] sm:top-[100px] lg:top-[136px] z-30 shadow-[0_2px_8px_-2px_rgba(7,27,56,0.06)]">
        <div className="max-w-7xl mx-auto px-gutter py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              <button
                type="button"
                onClick={() => setSelectedBrands([])}
                className={`px-4 py-2 rounded-full font-label-md shrink-0 transition-transform active:scale-95 cursor-pointer ${
                  selectedBrands.length === 0
                    ? 'bg-primary-container text-on-primary font-bold'
                    : 'bg-surface-container-low text-on-surface hover:bg-secondary-fixed hover:text-on-secondary-fixed'
                }`}
              >
                All Food ({allFood.length})
              </button>

              {FOOD_BRAND_PILLS.map((brand) => {
                const count = brandService.getProductCountForBrand(brand.slug, 'food-beverages');
                const active = selectedBrands.includes(brand.slug);
                return (
                  <button
                    key={brand.slug}
                    type="button"
                    onClick={() => toggleBrand(brand.slug)}
                    className={`px-4 py-2 rounded-full font-label-md shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary-container text-on-primary font-bold'
                        : 'bg-surface-container-low text-on-surface hover:bg-secondary-fixed hover:text-on-secondary-fixed'
                    }`}
                  >
                    {brand.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0 font-label-sm text-on-surface-variant">
              <span className="whitespace-nowrap">Sort By:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none bg-surface-container-low font-label-md text-on-surface font-semibold pl-3 pr-8 py-2 rounded-lg cursor-pointer focus:outline-none"
                  aria-label="Sort food products"
                >
                  <option value="popularity">Popularity &amp; Best Sellers</option>
                  <option value="featured">Featured</option>
                  <option value="newest">Newest First</option>
                  <option value="heat-desc">Heat Level: High to Mild</option>
                  <option value="heat-asc">Heat Level: Mild to Spicy</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <span className="material-symbols-outlined text-[16px] text-on-surface-variant absolute right-2 top-2.5 pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout: Sidebar + Product Grid */}
      <section className="w-full max-w-7xl mx-auto px-gutter py-8">
        {/* Mobile Filter Trigger */}
        <div className="lg:hidden flex items-center justify-between gap-3 mb-5">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex-1 py-3 px-4 rounded-xl bg-surface-container-lowest shadow-sm font-label-md font-bold text-primary flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
            <span>Filters &amp; Subcategories</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 items-start">
          {/* Desktop Left-Rail Faceted Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">{renderSidebar()}</aside>

          {/* Right Main: Product Grid */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex items-center justify-between">
              <div className="font-body-sm text-on-surface-variant">
                Showing{' '}
                <strong className="text-on-surface font-semibold tabular-nums">
                  {displayedProducts.length}
                </strong>{' '}
                of{' '}
                <strong className="text-on-surface font-semibold tabular-nums">
                  {filteredProducts.length}
                </strong>{' '}
                Korean Gourmet Delicacies
              </div>
              <div className="flex items-center gap-3 text-on-surface-variant font-label-md">
                <span className="hidden sm:inline">View:</span>
                <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`p-1 rounded cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-surface-container-lowest text-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                    title="Grid View"
                  >
                    <span className="material-symbols-outlined text-[18px]">grid_view</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`p-1 rounded cursor-pointer ${
                      viewMode === 'list'
                        ? 'bg-surface-container-lowest text-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                    title="List View"
                  >
                    <span className="material-symbols-outlined text-[18px]">view_list</span>
                  </button>
                </div>
              </div>
            </div>

            {displayedProducts.length === 0 ? (
              <div className="bg-surface-container-lowest rounded-xl p-12 text-center shadow-sm space-y-4">
                <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-secondary">
                  <span className="material-symbols-outlined text-[32px]">ramen_dining</span>
                </div>
                <h3 className="font-headline-md text-primary font-bold">
                  No matching food items found
                </h3>
                <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
                  Clear one or more active brand, subcategory, or spice filters to view all Korean
                  noodles, snacks, and beverages.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold hover:bg-secondary transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : viewMode === 'list' ? (
              <div className="divide-y divide-outline-variant/20 border-t border-outline-variant/20">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} variant="list" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} variant="food" />
                ))}
              </div>
            )}

            {/* Pagination & Load More */}
            {filteredProducts.length > 0 && (
              <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-body-sm text-on-surface-variant">
                  Displaying {displayedProducts.length} of {filteredProducts.length} matching items
                </span>
                {visibleLimit < filteredProducts.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((v) => v + 15)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md font-bold hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
                  >
                    Load More Products ({filteredProducts.length - visibleLimit} Remaining)
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* "How to Cook the Perfect Korean Ramyun" Gourmet Guide Banner */}
      <section className="w-full bg-surface-container-low/80 py-12">
        <div className="max-w-7xl mx-auto px-gutter space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 font-label-sm uppercase tracking-widest text-secondary font-bold">
              <span className="material-symbols-outlined text-[16px]">skillet</span>
              Master The Art of K-Street Dining
            </div>
            <h2 className="font-display-lg-mobile sm:font-display-lg text-on-surface font-bold tracking-tight">
              How to Cook the Perfect Korean Ramyun
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Follow Seoul&apos;s traditional culinary method for maximum chewiness (Taeng-Taeng),
              aromatic broth diffusion, and rich umami depth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                icon: 'water_drop',
                iconBg: 'bg-surface-container text-primary-container',
                title: '550ml Precision Water',
                desc: 'Measure precisely 550ml of fresh water in a shallow brass ramyun pot. Bring to a rapid rolling boil over medium-high heat.',
              },
              {
                num: '02',
                icon: 'soup_kitchen',
                iconBg: 'bg-secondary-fixed text-on-secondary-fixed',
                title: 'Flavour & Veggies First',
                desc: 'Add dehydrated vegetable flakes and soup powder before the noodles to raise the boiling point and infuse the water.',
              },
              {
                num: '03',
                icon: 'timer',
                iconBg: 'bg-tertiary-fixed text-on-tertiary-fixed',
                title: 'Aeration Boil (4m 30s)',
                desc: 'Boil vigorously for 4 min 30 sec. Lift noodles into the air repeatedly with chopsticks for springy texture.',
              },
              {
                num: '04',
                icon: 'egg_alt',
                iconBg: 'bg-primary-container text-tertiary-fixed',
                title: 'Seoul Finishing Touch',
                desc: 'Turn heat off. Drop in an egg yolk, finely sliced scallions, and a slice of cheddar cheese to melt on top.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-xl bg-surface-container-lowest shadow-sm space-y-3 relative overflow-hidden hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step.iconBg}`}
                >
                  <span className="material-symbols-outlined text-[20px]">{step.icon}</span>
                </div>
                <h3 className="font-headline-sm font-bold text-on-surface">
                  {step.num}. {step.title}
                </h3>
                <p className="font-body-sm text-on-surface-variant">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reusable Islandwide Dispatch & Trust Guarantee Bar */}
      <section className="w-full bg-surface-container-lowest py-8 shadow-[0_2px_12px_rgba(7,27,56,0.04)]">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[24px]">verified</span>
              </div>
              <div>
                <h4 className="font-label-md font-bold text-on-surface">100% Genuine Imports</h4>
                <p className="font-body-sm text-on-surface-variant">
                  Direct from Seoul &amp; Asian makers
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary-container shrink-0">
                <span className="material-symbols-outlined text-[24px]">local_shipping</span>
              </div>
              <div>
                <h4 className="font-label-md font-bold text-on-surface">Fast Islandwide Transit</h4>
                <p className="font-body-sm text-on-surface-variant">
                  Doorstep express in 2-4 days
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-secondary shrink-0">
                <span className="material-symbols-outlined text-[24px]">ac_unit</span>
              </div>
              <div>
                <h4 className="font-label-md font-bold text-on-surface">Fresh-Seal Packaging</h4>
                <p className="font-body-sm text-on-surface-variant">
                  Protected against moisture &amp; heat
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary-container shrink-0">
                <span className="material-symbols-outlined text-[24px]">support_agent</span>
              </div>
              <div>
                <h4 className="font-label-md font-bold text-on-surface">SL &amp; KR Direct Care</h4>
                <p className="font-body-sm text-on-surface-variant">
                  Dedicated bilingual helpline
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs lg:hidden flex justify-end"
            onClick={() => setIsMobileFilterOpen(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-full bg-surface rounded-t-3xl mt-auto max-h-[85vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 bg-surface-container-lowest border-b border-outline-variant/20 flex items-center justify-between">
                <span className="font-headline-sm font-bold text-primary">
                  Food Filters ({filteredProducts.length} results)
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="px-4 py-1.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold cursor-pointer"
                >
                  Apply
                </button>
              </div>
              <div className="p-4 overflow-y-auto">{renderSidebar()}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
