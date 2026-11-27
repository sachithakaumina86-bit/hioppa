import { BRANDS, CATEGORIES, PRODUCTS } from '../data/catalog';
import { BrandInfo, CategoryInfo, Product } from '../types/ecommerce';

const RECENT_SEARCHES_KEY = 'hioppa_recent_searches_v1';

export interface SearchSuggestionsResult {
  products: Product[];
  brands: BrandInfo[];
  categories: CategoryInfo[];
}

export const searchService = {
  searchAll(query: string, categorySlug?: string): Product[] {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (categorySlug && categorySlug !== 'all') {
        if (categorySlug === 'korean-products') {
          if (!product.isKoreanProduct) return false;
        } else if (product.categorySlug !== categorySlug) {
          return false;
        }
      }
      if (!q) return true;
      const fields = [
        product.name,
        product.brand,
        product.category,
        product.subcategory,
        product.shortSubtitle,
        product.description,
        product.flavorTag || '',
      ]
        .join(' ')
        .toLowerCase();
      return fields.includes(q);
    });
  },

  getSuggestions(query: string, categorySlug?: string): SearchSuggestionsResult {
    const q = query.trim().toLowerCase();
    if (!q) {
      return { products: [], brands: [], categories: [] };
    }

    const products = this.searchAll(q, categorySlug).slice(0, 6);
    const brands = BRANDS.filter(
      (b) => b.name.toLowerCase().includes(q) || b.tagline.toLowerCase().includes(q),
    ).slice(0, 4);
    const categories = CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.subcategories.some((s) => s.name.toLowerCase().includes(q)),
    ).slice(0, 4);

    return { products, brands, categories };
  },

  getRecentSearches(): string[] {
    try {
      const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
      if (!raw) return ['Medicube', 'Carbo HOTDAK', 'Anua', 'Ramen'];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 6) : [];
    } catch {
      return [];
    }
  },

  saveRecentSearch(query: string): string[] {
    const clean = query.trim();
    if (!clean) return this.getRecentSearches();
    const existing = this.getRecentSearches().filter(
      (item) => item.toLowerCase() !== clean.toLowerCase(),
    );
    const updated = [clean, ...existing].slice(0, 6);
    try {
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    return updated;
  },

  clearRecentSearches(): void {
    try {
      localStorage.removeItem(RECENT_SEARCHES_KEY);
    } catch {
      // ignore
    }
  },
};
