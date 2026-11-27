export type CategorySlug =
  | 'cosmetics-skincare'
  | 'food-beverages'
  | 'health-beauty'
  | 'fashion-accessories'
  | 'electronics'
  | 'korean-products'
  | 'other-products';

export type BrandSlug =
  | 'medicube'
  | 'anua'
  | 'cosrx'
  | 'beauty-of-joseon'
  | 'skin1004'
  | 'torriden'
  | 'round-lab'
  | 'innisfree'
  | 'migawon'
  | 'nongshim'
  | 'samyang'
  | 'ottogi'
  | 'paldo'
  | 'haitai'
  | 'binggrae'
  | 'lotte'
  | 'yopokki'
  | 'cj-bibigo'
  | 'hi-oppa';

export interface ProductVariant {
  id: string;
  label: string;
  priceLkr?: number;
  inStock: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortSubtitle: string;
  brand: string;
  brandSlug: BrandSlug;
  originCountry: string;
  category: string;
  categorySlug: CategorySlug;
  subcategory: string;
  subcategorySlug: string;
  description: string;
  images: string[];
  priceLkr: number;
  originalPriceLkr?: number;
  discountPercent?: number;
  stockCount: number;
  inStock: boolean;
  status: 'Active' | 'Out of Stock' | 'Pre-Order';
  isNewArrival: boolean;
  isBestSeller: boolean;
  isSpecialOffer: boolean;
  isKoreanProduct: boolean;
  popularityScore: number;
  rating: number;
  reviewCount: number;
  badgeText?: string;
  badgeTone?: 'primary' | 'secondary' | 'tertiary' | 'neutral' | 'error';
  skinConcerns?: string[];
  heatLevel?: 0 | 1 | 2 | 3 | 4 | 5;
  heatLabel?: string;
  flavorTag?: string;
  dietaryTags?: string[];
  weightOrVolume?: string;
  specifications: ProductSpecification[];
  variants?: ProductVariant[];
  isDemoPricingPlaceholder?: boolean;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortTag: string;
  description: string;
  heroImage: string;
  subcategories: { slug: string; name: string }[];
  totalCatalogCountLabel?: string;
}

export interface BrandInfo {
  slug: BrandSlug;
  name: string;
  origin: string;
  tagline: string;
  description: string;
  featuredCategories: CategorySlug[];
}

export interface CartItem {
  productId: string;
  variantId?: string;
  variantLabel?: string;
  quantity: number;
  addedAt: string;
}

export interface CartSummary {
  items: Array<CartItem & { product: Product; unitPrice: number; lineTotal: number }>;
  totalQuantity: number;
  subtotalLkr: number;
  deliveryChargeLkr: number;
  freeShippingThresholdLkr: number;
  totalLkr: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  streetAddress: string;
  city: string;
  district: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  addresses: SavedAddress[];
  createdAt: string;
  isDemoUser: boolean;
}

export type PaymentMethod = 'cod' | 'bank-transfer' | 'card-demo';

export type OrderStatus =
  | 'Demo Order Recorded'
  | 'Pending Verification'
  | 'Packed in Warehouse'
  | 'In Transit (Islandwide)'
  | 'Delivered';

export interface OrderItem {
  productId: string;
  productName: string;
  brand: string;
  image: string;
  variantLabel?: string;
  quantity: number;
  unitPriceLkr: number;
  lineTotalLkr: number;
}

export interface Order {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Pending COD' | 'Awaiting Bank Slip' | 'Demo Test Mode (Unpaid)';
  customer: {
    fullName: string;
    email: string;
    mobile: string;
  };
  delivery: {
    streetAddress: string;
    city: string;
    district: string;
    province: string;
    postalCode: string;
    instructions?: string;
  };
  items: OrderItem[];
  subtotalLkr: number;
  deliveryChargeLkr: number;
  totalLkr: number;
  isDemoOrder: boolean;
}

export type SortOption =
  | 'featured'
  | 'popularity'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'heat-desc'
  | 'heat-asc';

export interface FilterState {
  categorySlug?: CategorySlug;
  brands: BrandSlug[];
  subcategories: string[];
  skinConcerns: string[];
  heatLevels: number[];
  dietaryTags: string[];
  minPrice?: number;
  maxPrice?: number;
  inStockOnly: boolean;
  specialOffersOnly: boolean;
  newArrivalsOnly: boolean;
  popularOnly: boolean;
  minRating?: number;
  searchQuery: string;
  sortBy: SortOption;
}
