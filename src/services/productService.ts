import { PRODUCTS } from '../data/catalog';
import { BrandSlug, CategorySlug, FilterState, Product } from '../types/ecommerce';

export const productService = {
  getAll(): Product[] {
    return PRODUCTS;
  },

  getById(idOrSlug: string): Product | undefined {
    return PRODUCTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  },

  getByCategory(categorySlug: CategorySlug): Product[] {
    if (categorySlug === 'korean-products') {
      return PRODUCTS.filter((p) => p.isKoreanProduct);
    }
    return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
  },

  getByBrand(brandSlug: BrandSlug): Product[] {
    return PRODUCTS.filter((p) => p.brandSlug === brandSlug);
  },

  getRelated(product: Product, limit = 4): Product[] {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && p.categorySlug === product.categorySlug,
    ).slice(0, limit);
  },

  getMoreFromBrand(product: Product, limit = 4): Product[] {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && p.brandSlug === product.brandSlug,
    ).slice(0, limit);
  },

  filterProducts(baseProducts: Product[], filters: FilterState): Product[] {
    const query = filters.searchQuery.trim().toLowerCase();

    const filtered = baseProducts.filter((product) => {
      if (filters.brands.length > 0 && !filters.brands.includes(product.brandSlug)) {
        return false;
      }

      if (
        filters.subcategories.length > 0 &&
        !filters.subcategories.includes(product.subcategorySlug)
      ) {
        return false;
      }

      if (filters.skinConcerns.length > 0) {
        const productConcerns = product.skinConcerns || [];
        const hasMatch = filters.skinConcerns.some((c) => productConcerns.includes(c));
        if (!hasMatch) return false;
      }

      if (filters.heatLevels.length > 0) {
        const level = product.heatLevel ?? 0;
        if (!filters.heatLevels.includes(level)) return false;
      }

      if (filters.dietaryTags.length > 0) {
        const tags = product.dietaryTags || [];
        const hasMatch = filters.dietaryTags.some((t) => tags.includes(t));
        if (!hasMatch) return false;
      }

      if (typeof filters.minPrice === 'number' && product.priceLkr < filters.minPrice) {
        return false;
      }

      if (typeof filters.maxPrice === 'number' && product.priceLkr > filters.maxPrice) {
        return false;
      }

      if (filters.inStockOnly && !product.inStock) {
        return false;
      }

      if (filters.specialOffersOnly && !product.isSpecialOffer) {
        return false;
      }

      if (filters.newArrivalsOnly && !product.isNewArrival) {
        return false;
      }

      if (filters.popularOnly && !product.isBestSeller && product.popularityScore < 90) {
        return false;
      }

      if (typeof filters.minRating === 'number' && product.rating < filters.minRating) {
        return false;
      }

      if (query) {
        const haystack = [
          product.name,
          product.shortSubtitle,
          product.brand,
          product.category,
          product.subcategory,
          product.description,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    switch (filters.sortBy) {
      case 'popularity':
        sorted.sort((a, b) => b.popularityScore - a.popularityScore);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.priceLkr - b.priceLkr);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.priceLkr - a.priceLkr);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'heat-desc':
        sorted.sort((a, b) => (b.heatLevel ?? 0) - (a.heatLevel ?? 0));
        break;
      case 'heat-asc':
        sorted.sort((a, b) => (a.heatLevel ?? 0) - (b.heatLevel ?? 0));
        break;
      case 'featured':
      default:
        sorted.sort(
          (a, b) =>
            Number(b.isBestSeller) - Number(a.isBestSeller) ||
            b.popularityScore - a.popularityScore,
        );
        break;
    }

    return sorted;
  },
};
