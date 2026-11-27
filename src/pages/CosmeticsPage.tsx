import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { brandService } from '../services/brandService';
import { categoryService } from '../services/categoryService';
import { productService } from '../services/productService';
import { BrandSlug, SortOption } from '../types/ecommerce';
import { formatLkr } from '../utils/formatters';

const COSMETIC_BRAND_PILLS: { slug: BrandSlug; label: string }[] = [
  { slug: 'medicube', label: 'Medicube' },
  { slug: 'anua', label: 'Anua' },
  { slug: 'beauty-of-joseon', label: 'Beauty of Joseon' },
  { slug: 'cosrx', label: 'COSRX' },
  { slug: 'skin1004', label: 'SKIN1004' },
  { slug: 'torriden', label: 'Torriden' },
  { slug: 'round-lab', label: 'Round Lab' },
  { slug: 'innisfree', label: 'Innisfree' },
];

const SKIN_CONCERNS = [
  'Pore Tightening & Texture',
  'Glass Skin Hydration',
  'Anti-Aging & Peptides',
  'Barrier Repair & Calming',
  'Brightening & Dark Spots',
  'Acne & Sebum Balance',
];

export function CosmeticsPage() {
  const category = categoryService.getBySlug('cosmetics-skincare')!;
  const allCosmetics = useMemo(
    () => productService.getByCategory('cosmetics-skincare'),
    [],
  );

  const [selectedBrands, setSelectedBrands] = useState<BrandSlug[]>([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [brandSearch, setBrandSearch] = useState('');
  const [minPriceInput, setMinPriceInput] = useState('0');
  const [maxPriceInput, setMaxPriceInput] = useState('15000');
  const [appliedMinPrice, setAppliedMinPrice] = useState<number | undefined>(undefined);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number | undefined>(undefined);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [specialOffersOnly, setSpecialOffersOnly] = useState(false);
  const [newArrivalsOnly, setNewArrivalsOnly] = useState(false);
  const [popularOnly, setPopularOnly] = useState(false);
  const [minRatingOnly, setMinRatingOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid3' | 'grid4' | 'list'>('grid4');
  const [visibleLimit, setVisibleLimit] = useState(15);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return productService.filterProducts(allCosmetics, {
      categorySlug: 'cosmetics-skincare',
      brands: selectedBrands,
      subcategories: selectedSubcategories,
      skinConcerns: selectedConcerns,
      heatLevels: [],
      dietaryTags: [],
      minPrice: appliedMinPrice,
      maxPrice: appliedMaxPrice,
      inStockOnly,
      specialOffersOnly,
      newArrivalsOnly,
      popularOnly,
      minRating: minRatingOnly ? 4.5 : undefined,
      searchQuery: '',
      sortBy,
    });
  }, [
    allCosmetics,
    selectedBrands,
    selectedSubcategories,
    selectedConcerns,
    appliedMinPrice,
    appliedMaxPrice,
    inStockOnly,
    specialOffersOnly,
    newArrivalsOnly,
    popularOnly,
    minRatingOnly,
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

  const toggleConcern = (concern: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern) ? prev.filter((c) => c !== concern) : [...prev, concern],
    );
  };

  const applyPriceRange = () => {
    const parsedMin = Number(minPriceInput.replace(/,/g, ''));
    const parsedMax = Number(maxPriceInput.replace(/,/g, ''));
    setAppliedMinPrice(Number.isFinite(parsedMin) && parsedMin > 0 ? parsedMin : undefined);
    setAppliedMaxPrice(Number.isFinite(parsedMax) && parsedMax > 0 ? parsedMax : undefined);
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedSubcategories([]);
    setSelectedConcerns([]);
    setBrandSearch('');
    setMinPriceInput('0');
    setMaxPriceInput('15000');
    setAppliedMinPrice(undefined);
    setAppliedMaxPrice(undefined);
    setInStockOnly(false);
    setSpecialOffersOnly(false);
    setNewArrivalsOnly(false);
    setPopularOnly(false);
    setMinRatingOnly(false);
  };

  const hasActiveFilters =
    selectedBrands.length > 0 ||
    selectedSubcategories.length > 0 ||
    selectedConcerns.length > 0 ||
    appliedMinPrice !== undefined ||
    appliedMaxPrice !== undefined ||
    inStockOnly ||
    specialOffersOnly ||
    newArrivalsOnly ||
    popularOnly ||
    minRatingOnly;

  const sidebarBrandList = COSMETIC_BRAND_PILLS.filter((b) =>
    b.label.toLowerCase().includes(brandSearch.trim().toLowerCase()),
  );

  const renderFilterSidebarContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px] text-primary">tune</span>
          <h2 className="font-headline-sm text-primary font-bold">Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="font-label-sm text-secondary hover:underline font-bold uppercase tracking-wider cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Active Filter Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 pb-2">
          {selectedBrands.map((brandSlug) => {
            const label =
              COSMETIC_BRAND_PILLS.find((b) => b.slug === brandSlug)?.label || brandSlug;
            return (
              <button
                key={brandSlug}
                type="button"
                onClick={() => toggleBrand(brandSlug)}
                className="inline-flex items-center gap-1.5 bg-secondary-fixed text-on-secondary-fixed px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold cursor-pointer"
              >
                {label}
                <span className="material-symbols-outlined text-[13px]">close</span>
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
                className="inline-flex items-center gap-1.5 bg-surface-container-high text-on-surface px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold cursor-pointer"
              >
                {label}
                <span className="material-symbols-outlined text-[13px]">close</span>
              </button>
            );
          })}

          {selectedConcerns.map((concern) => (
            <button
              key={concern}
              type="button"
              onClick={() => toggleConcern(concern)}
              className="inline-flex items-center gap-1.5 bg-surface-container-high text-on-surface px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold cursor-pointer"
            >
              {concern}
              <span className="material-symbols-outlined text-[13px]">close</span>
            </button>
          ))}

          {(appliedMinPrice !== undefined || appliedMaxPrice !== undefined) && (
            <button
              type="button"
              onClick={() => {
                setAppliedMinPrice(undefined);
                setAppliedMaxPrice(undefined);
                setMinPriceInput('0');
                setMaxPriceInput('15000');
              }}
              className="inline-flex items-center gap-1.5 bg-surface-container-high text-on-surface px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold cursor-pointer"
            >
              {formatLkr(appliedMinPrice ?? 0)} – {formatLkr(appliedMaxPrice ?? 15000)}
              <span className="material-symbols-outlined text-[13px]">close</span>
            </button>
          )}

          {inStockOnly && (
            <button
              type="button"
              onClick={() => setInStockOnly(false)}
              className="inline-flex items-center gap-1.5 bg-surface-container-high text-on-surface px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold cursor-pointer"
            >
              In Stock
              <span className="material-symbols-outlined text-[13px]">close</span>
            </button>
          )}

          {specialOffersOnly && (
            <button
              type="button"
              onClick={() => setSpecialOffersOnly(false)}
              className="inline-flex items-center gap-1.5 bg-secondary-fixed text-on-secondary-fixed px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold cursor-pointer"
            >
              Special Offers
              <span className="material-symbols-outlined text-[13px]">close</span>
            </button>
          )}

          {newArrivalsOnly && (
            <button
              type="button"
              onClick={() => setNewArrivalsOnly(false)}
              className="inline-flex items-center gap-1.5 bg-surface-container-high text-on-surface px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold cursor-pointer"
            >
              New Arrivals
              <span className="material-symbols-outlined text-[13px]">close</span>
            </button>
          )}

          {popularOnly && (
            <button
              type="button"
              onClick={() => setPopularOnly(false)}
              className="inline-flex items-center gap-1.5 bg-surface-container-high text-on-surface px-2.5 py-1 rounded-full font-label-sm text-[11px] font-semibold cursor-pointer"
            >
              Popular Products
              <span className="material-symbols-outlined text-[13px]">close</span>
            </button>
          )}
        </div>
      )}

      {/* Brand Filter */}
      <div className="space-y-3">
        <h3 className="font-label-lg text-primary font-bold uppercase tracking-wider">Brand</h3>
        <div className="relative">
          <input
            type="text"
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            placeholder="Search brands..."
            className="w-full bg-surface-container-low px-3 py-1.5 rounded-lg font-body-sm placeholder:text-on-surface-variant focus:outline-none focus:ring-1 focus:ring-primary-container"
          />
          <span className="material-symbols-outlined absolute right-2.5 top-2 text-[16px] text-on-surface-variant">
            search
          </span>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {sidebarBrandList.map((brand) => {
            const count = brandService.getProductCountForBrand(brand.slug, 'cosmetics-skincare');
            const checked = selectedBrands.includes(brand.slug);
            return (
              <label
                key={brand.slug}
                className="flex items-center justify-between font-body-sm text-on-surface cursor-pointer py-0.5"
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleBrand(brand.slug)}
                    className="rounded text-primary-container focus:ring-0 w-4 h-4 accent-primary-container cursor-pointer"
                  />
                  <span className={checked ? 'font-bold text-primary' : ''}>{brand.label}</span>
                </span>
                <span className="text-on-surface-variant font-label-sm tabular-nums">{count}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Product Subcategories */}
      <div className="space-y-3 pt-3 border-t border-outline-variant/20">
        <h3 className="font-label-lg text-primary font-bold uppercase tracking-wider">
          Subcategory
        </h3>
        <ul className="space-y-1.5 font-body-sm text-on-surface-variant">
          {category.subcategories.map((sub) => {
            const count = allCosmetics.filter((p) => p.subcategorySlug === sub.slug).length;
            const active = selectedSubcategories.includes(sub.slug);
            return (
              <li key={sub.slug}>
                <button
                  type="button"
                  onClick={() => toggleSubcategory(sub.slug)}
                  className={`flex items-center justify-between w-full text-left py-0.5 cursor-pointer transition-colors ${
                    active ? 'text-secondary font-bold' : 'hover:text-secondary'
                  }`}
                >
                  <span>{sub.name}</span>
                  <span className="font-label-sm tabular-nums">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Skin Concerns */}
      <div className="space-y-3 pt-3 border-t border-outline-variant/20">
        <h3 className="font-label-lg text-primary font-bold uppercase tracking-wider">
          Skin Concern
        </h3>
        <div className="space-y-1.5">
          {SKIN_CONCERNS.map((concern) => (
            <label
              key={concern}
              className="flex items-center gap-2 font-body-sm text-on-surface cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedConcerns.includes(concern)}
                onChange={() => toggleConcern(concern)}
                className="rounded text-primary-container w-4 h-4 accent-primary-container cursor-pointer"
              />
              <span>{concern}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3 pt-3 border-t border-outline-variant/20">
        <h3 className="font-label-lg text-primary font-bold uppercase tracking-wider">
          Price (LKR)
        </h3>
        <input
          type="range"
          min={0}
          max={15000}
          step={250}
          value={Number(maxPriceInput) || 15000}
          onChange={(e) => {
            setMaxPriceInput(e.target.value);
            setAppliedMaxPrice(Number(e.target.value));
          }}
          className="w-full accent-primary-container cursor-pointer"
          aria-label="Maximum price slider"
        />
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div>
            <span className="font-label-sm text-[10px] text-on-surface-variant block uppercase">
              Min
            </span>
            <input
              type="number"
              min={0}
              value={minPriceInput}
              onChange={(e) => setMinPriceInput(e.target.value)}
              className="w-full bg-surface-container-low px-2 py-1.5 rounded font-body-sm text-on-surface"
            />
          </div>
          <div>
            <span className="font-label-sm text-[10px] text-on-surface-variant block uppercase">
              Max
            </span>
            <input
              type="number"
              min={0}
              value={maxPriceInput}
              onChange={(e) => setMaxPriceInput(e.target.value)}
              className="w-full bg-surface-container-low px-2 py-1.5 rounded font-body-sm text-on-surface"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={applyPriceRange}
          className="w-full py-2 bg-surface-container text-on-surface font-label-md rounded-lg hover:bg-primary-container hover:text-on-primary transition-colors cursor-pointer"
        >
          Filter Price
        </button>
      </div>

      {/* Collections & Availability */}
      <div className="space-y-2 pt-3 border-t border-outline-variant/20">
        <label className="flex items-center gap-2 font-body-sm text-on-surface cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded w-4 h-4 accent-primary-container cursor-pointer"
          />
          <span>In Stock Only</span>
        </label>
        <label className="flex items-center gap-2 font-body-sm text-on-surface cursor-pointer">
          <input
            type="checkbox"
            checked={specialOffersOnly}
            onChange={(e) => setSpecialOffersOnly(e.target.checked)}
            className="rounded w-4 h-4 accent-primary-container cursor-pointer"
          />
          <span>Special Offers</span>
        </label>
        <label className="flex items-center gap-2 font-body-sm text-on-surface cursor-pointer">
          <input
            type="checkbox"
            checked={newArrivalsOnly}
            onChange={(e) => setNewArrivalsOnly(e.target.checked)}
            className="rounded w-4 h-4 accent-primary-container cursor-pointer"
          />
          <span>New Arrivals</span>
        </label>
        <label className="flex items-center gap-2 font-body-sm text-on-surface cursor-pointer">
          <input
            type="checkbox"
            checked={popularOnly}
            onChange={(e) => setPopularOnly(e.target.checked)}
            className="rounded w-4 h-4 accent-primary-container cursor-pointer"
          />
          <span>Popular Products</span>
        </label>
        <label className="flex items-center gap-2 font-body-sm text-on-surface cursor-pointer">
          <input
            type="checkbox"
            checked={minRatingOnly}
            onChange={(e) => setMinRatingOnly(e.target.checked)}
            className="rounded w-4 h-4 accent-primary-container cursor-pointer"
          />
          <span className="flex items-center gap-1">
            4.5+ Stars Rating
            <span
              className="material-symbols-outlined text-[15px] text-tertiary-fixed-dim"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
          </span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col w-full">
      {/* Breadcrumbs & Category Intro Banner */}
      <section className="w-full bg-surface-container-low py-6 md:py-8">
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
            <span className="text-primary font-bold">Cosmetics &amp; Skincare</span>
          </nav>

          {/* Category Hero Card */}
          <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
            <div className="space-y-2.5 max-w-3xl z-10">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full font-label-sm uppercase tracking-wider font-bold">
                  K-Derma Certified
                </span>
                <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full font-label-sm font-semibold">
                  100% Authentic Direct Seoul Import
                </span>
              </div>
              <h1 className="font-headline-lg text-primary-container font-extrabold tracking-tight">
                Cosmetics &amp; Skincare
              </h1>
              <p className="font-body-md text-on-surface-variant leading-relaxed">
                {category.description}
              </p>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 z-10">
              <div className="text-left sm:text-right">
                <span className="font-label-sm text-on-surface-variant block uppercase tracking-wider">
                  Catalog Inventory
                </span>
                <span className="font-headline-md text-primary font-bold tabular-nums">
                  Showing {filteredProducts.length} Products
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-primary-container text-on-primary px-3.5 py-1.5 rounded-full font-label-md">
                <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">
                  verified
                </span>
                <span>Batch Tested &amp; Duty-Cleared</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Quick-Discovery Strip */}
      <section className="w-full bg-surface py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedBrands([])}
            className={`px-4 py-2 rounded-full font-label-md shrink-0 transition-colors cursor-pointer ${
              selectedBrands.length === 0
                ? 'bg-primary-container text-on-primary shadow-sm font-bold'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            All Brands ({allCosmetics.length})
          </button>

          {COSMETIC_BRAND_PILLS.map((brand) => {
            const count = brandService.getProductCountForBrand(brand.slug, 'cosmetics-skincare');
            const active = selectedBrands.includes(brand.slug);
            return (
              <button
                key={brand.slug}
                type="button"
                onClick={() => toggleBrand(brand.slug)}
                className={`px-4 py-2 rounded-full font-label-md flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-primary-container text-on-primary shadow-sm font-bold'
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                }`}
              >
                <span>{brand.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                    active
                      ? 'bg-white/20 text-on-primary'
                      : 'bg-surface-variant text-on-surface-variant'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Catalog Content Section with Faceted Sidebar */}
      <section className="w-full py-8 md:py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-gutter">
          {/* Mobile Filter Trigger Bar */}
          <div className="lg:hidden flex items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="flex-1 py-3 px-4 rounded-xl bg-surface-container-lowest shadow-sm font-label-md font-bold text-primary flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">tune</span>
              <span>
                Filters &amp; Brands{' '}
                {hasActiveFilters ? `(${selectedBrands.length + selectedSubcategories.length})` : ''}
              </span>
            </button>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="py-3 px-3 rounded-xl bg-surface-container-lowest shadow-sm font-label-md text-on-surface focus:outline-none"
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="popularity">Popularity</option>
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 items-start">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block lg:col-span-3 bg-surface-container-lowest p-6 rounded-xl shadow-sm">
              {renderFilterSidebarContent()}
            </aside>

            {/* Main Listing Grid Content */}
            <div className="lg:col-span-9 space-y-6">
              {/* Top Control Toolbar */}
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <p className="font-body-md text-on-surface font-medium">
                    <span className="font-bold text-primary tabular-nums">
                      {filteredProducts.length}
                    </span>{' '}
                    items curated from Seoul
                  </p>
                  <span className="h-4 w-px bg-surface-container-high hidden sm:block" />
                  <div className="hidden sm:flex items-center gap-1.5 text-on-surface-variant font-label-sm">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    <span>Fast 2-3 Day Islandwide Shipping</span>
                  </div>
                </div>

                {/* View Toggles & Sort Menu */}
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <div className="flex items-center bg-surface-container-low p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid3')}
                      className={`p-1 rounded cursor-pointer ${
                        viewMode === 'grid3'
                          ? 'bg-surface-container-lowest text-primary shadow-xs'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                      title="Grid 3 View"
                    >
                      <span className="material-symbols-outlined text-[18px]">grid_view</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('grid4')}
                      className={`p-1 rounded cursor-pointer ${
                        viewMode === 'grid4'
                          ? 'bg-surface-container-lowest text-primary shadow-xs'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                      title="Grid 4 View"
                    >
                      <span className="material-symbols-outlined text-[18px]">view_comfy</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      className={`p-1 rounded cursor-pointer ${
                        viewMode === 'list'
                          ? 'bg-surface-container-lowest text-primary shadow-xs'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                      title="List View"
                    >
                      <span className="material-symbols-outlined text-[18px]">view_list</span>
                    </button>
                  </div>

                  <div className="hidden lg:flex items-center gap-2">
                    <span className="font-label-sm text-on-surface-variant">Sort:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="bg-surface-container-low font-label-md text-on-surface px-3 py-1.5 rounded-lg focus:outline-none cursor-pointer"
                      aria-label="Sort products"
                    >
                      <option value="featured">Featured</option>
                      <option value="popularity">Popularity</option>
                      <option value="newest">Newest First</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="rating">Customer Rating</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Empty Results or Product Grid */}
              {displayedProducts.length === 0 ? (
                <div className="bg-surface-container-lowest rounded-xl p-12 text-center shadow-sm space-y-4">
                  <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-secondary">
                    <span className="material-symbols-outlined text-[32px]">search_off</span>
                  </div>
                  <h3 className="font-headline-md text-primary font-bold">
                    No matching skincare products found
                  </h3>
                  <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
                    Try adjusting your selected brand, skin concern, or price filters to discover
                    more authentic K-beauty essentials.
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
                <div
                  className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-3 gap-y-5 sm:gap-x-4 sm:gap-y-6 lg:gap-x-5 lg:gap-y-7 ${
                    viewMode === 'grid4' ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
                  }`}
                >
                  {displayedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} variant="cosmetics" />
                  ))}
                </div>
              )}

              {/* Pagination / Status Bar */}
              {filteredProducts.length > 0 && (
                <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
                  <span className="font-body-sm text-on-surface-variant">
                    Showing 1 – {displayedProducts.length} of {filteredProducts.length} matching
                    products
                  </span>
                  {visibleLimit < filteredProducts.length && (
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((v) => v + 15)}
                      className="px-5 py-2 rounded-lg bg-surface-container text-on-surface hover:bg-secondary hover:text-on-secondary transition-colors font-label-md font-bold cursor-pointer"
                    >
                      Load More Products
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Educational Guide Banner: 5-Step Korean Glass Skin Routine */}
      <section className="w-full bg-surface-container-low py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-gutter space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full font-label-sm uppercase tracking-wider font-bold">
              HI OPPA Skincare Academy
            </span>
            <h2 className="font-headline-lg text-primary-container font-extrabold">
              How to Build a 5-Step Glass Skin Routine
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Formulated by Seoul dermatologists to achieve porcelain translucence, hydration
              bounce, and a strengthened dermal barrier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              {
                num: '01',
                title: 'Double Cleanse',
                desc: 'Dissolve makeup and urban microdust gently without stripping natural skin sebum.',
                tag: 'Step 1 • Morning & Night',
              },
              {
                num: '02',
                title: 'Hydrating Toner',
                desc: 'Balance dermal pH and deliver deep botanical moisture layers with heartleaf or centella.',
                tag: 'Step 2 • Pre-treatment',
              },
              {
                num: '03',
                title: 'Targeted Serum',
                desc: 'Deploy active clinical molecules like PDRN, Niacinamide, and Vitamin C capsules.',
                tag: 'Step 3 • Deep Actives',
              },
              {
                num: '04',
                title: 'Barrier Cream',
                desc: 'Lock all nutrients with collagen jelly or panthenol-infused pore tightening balm.',
                tag: 'Step 4 • Seal Moisture',
              },
              {
                num: '05',
                title: 'Daily Sun Shield',
                desc: 'Defend against premature pigmentation with lightweight, invisible SPF50+ PA++++.',
                tag: 'Step 5 • Morning Defense',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-surface-container-lowest p-5 rounded-xl shadow-sm space-y-3 relative"
              >
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary font-bold flex items-center justify-center font-label-md">
                  {step.num}
                </div>
                <h4 className="font-headline-sm text-primary font-bold">{step.title}</h4>
                <p className="font-body-sm text-on-surface-variant">{step.desc}</p>
                <span className="font-label-sm text-[11px] text-secondary font-semibold block uppercase">
                  {step.tag}
                </span>
              </div>
            ))}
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
              className="w-full bg-surface-container-lowest rounded-t-3xl mt-auto max-h-[85vh] flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-outline-variant/20 flex items-center justify-between">
                <span className="font-headline-sm font-bold text-primary">
                  Filter Skincare ({filteredProducts.length} results)
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="px-4 py-1.5 rounded-full bg-primary-container text-on-primary font-label-md font-bold cursor-pointer"
                >
                  Apply
                </button>
              </div>
              <div className="p-5 overflow-y-auto">{renderFilterSidebarContent()}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
