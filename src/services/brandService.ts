import { BRANDS, PRODUCTS } from '../data/catalog';
import { BrandInfo, BrandSlug, CategorySlug } from '../types/ecommerce';

export const brandService = {
  getAll(): BrandInfo[] {
    return BRANDS;
  },

  getBySlug(slug: string): BrandInfo | undefined {
    return BRANDS.find((b) => b.slug === (slug as BrandSlug));
  },

  getByCategory(categorySlug: CategorySlug): BrandInfo[] {
    if (categorySlug === 'korean-products') {
      return BRANDS.filter((b) => b.origin.toLowerCase().includes('korea'));
    }
    return BRANDS.filter((b) => b.featuredCategories.includes(categorySlug));
  },

  getProductCountForBrand(brandSlug: BrandSlug, categorySlug?: CategorySlug): number {
    return PRODUCTS.filter((p) => {
      if (p.brandSlug !== brandSlug) return false;
      if (!categorySlug) return true;
      if (categorySlug === 'korean-products') return p.isKoreanProduct;
      return p.categorySlug === categorySlug;
    }).length;
  },
};
