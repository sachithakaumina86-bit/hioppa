import { COMPANY_INFO } from '../constants/company';
import { PRODUCTS } from '../data/catalog';
import { CartItem, CartSummary } from '../types/ecommerce';
import { clampQuantity } from '../utils/formatters';

const CART_STORAGE_KEY = 'hioppa_cart_v1';

// Default initial cart mirrors the Stitch header badge preview if storage is empty on first visit, or starts clean?
// Wait: let's start clean with an empty array OR wait: Stitch header showed "Cart (2) LKR 8,450", while real cart behavior should reflect actual user actions cleanly! Starting with empty cart or 1 item? Actually a real cart that starts empty (0 items) or lets user add items immediately is cleanest, and when they add Medicube Zero Pore One Day Cream (LKR 8,450), it shows LKR 8,450 accurately! Let's start with empty cart so counts/totals are 100% honest and never fake.

export const cartService = {
  loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveCart(items: CartItem[]): void {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  },

  addItem(
    items: CartItem[],
    productId: string,
    quantity = 1,
    variantId?: string,
    variantLabel?: string,
  ): CartItem[] {
    const qty = clampQuantity(quantity);
    const existingIdx = items.findIndex(
      (item) => item.productId === productId && item.variantId === variantId,
    );

    if (existingIdx >= 0) {
      const next = [...items];
      next[existingIdx] = {
        ...next[existingIdx],
        quantity: clampQuantity(next[existingIdx].quantity + qty),
      };
      this.saveCart(next);
      return next;
    }

    const next: CartItem[] = [
      ...items,
      {
        productId,
        variantId,
        variantLabel,
        quantity: qty,
        addedAt: new Date().toISOString(),
      },
    ];
    this.saveCart(next);
    return next;
  },

  updateQuantity(
    items: CartItem[],
    productId: string,
    quantity: number,
    variantId?: string,
  ): CartItem[] {
    if (quantity <= 0) {
      return this.removeItem(items, productId, variantId);
    }
    const qty = clampQuantity(quantity);
    const next = items.map((item) =>
      item.productId === productId && item.variantId === variantId
        ? { ...item, quantity: qty }
        : item,
    );
    this.saveCart(next);
    return next;
  },

  removeItem(items: CartItem[], productId: string, variantId?: string): CartItem[] {
    const next = items.filter(
      (item) => !(item.productId === productId && item.variantId === variantId),
    );
    this.saveCart(next);
    return next;
  },

  clearCart(): CartItem[] {
    this.saveCart([]);
    return [];
  },

  summarize(items: CartItem[]): CartSummary {
    const resolved = items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const variant = item.variantId
          ? product.variants?.find((v) => v.id === item.variantId)
          : undefined;
        const unitPrice = variant?.priceLkr ?? product.priceLkr;
        const lineTotal = unitPrice * item.quantity;
        return {
          ...item,
          product,
          unitPrice,
          lineTotal,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const totalQuantity = resolved.reduce((sum, i) => sum + i.quantity, 0);
    const subtotalLkr = resolved.reduce((sum, i) => sum + i.lineTotal, 0);
    const freeShippingThresholdLkr = COMPANY_INFO.freeShippingThresholdLkr;
    const deliveryChargeLkr =
      subtotalLkr === 0 || subtotalLkr >= freeShippingThresholdLkr
        ? 0
        : COMPANY_INFO.standardDeliveryChargeLkr;
    const totalLkr = subtotalLkr + deliveryChargeLkr;

    return {
      items: resolved,
      totalQuantity,
      subtotalLkr,
      deliveryChargeLkr,
      freeShippingThresholdLkr,
      totalLkr,
    };
  },
};
