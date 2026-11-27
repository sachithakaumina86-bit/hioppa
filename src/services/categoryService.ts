import { CATEGORIES } from '../data/catalog';
import { CategoryInfo, CategorySlug } from '../types/ecommerce';

export const categoryService = {
  getAll(): CategoryInfo[] {
    return CATEGORIES;
  },

  getBySlug(slug: string): CategoryInfo | undefined {
    return CATEGORIES.find((c) => c.slug === (slug as CategorySlug));
  },
};
