const WISHLIST_STORAGE_KEY = 'hioppa_wishlist_v1';

export const wishlistService = {
  loadWishlist(): string[] {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  saveWishlist(ids: string[]): void {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // ignore storage errors
    }
  },

  toggle(ids: string[], productId: string): { next: string[]; added: boolean } {
    const exists = ids.includes(productId);
    const next = exists ? ids.filter((id) => id !== productId) : [productId, ...ids];
    this.saveWishlist(next);
    return { next, added: !exists };
  },

  remove(ids: string[], productId: string): string[] {
    const next = ids.filter((id) => id !== productId);
    this.saveWishlist(next);
    return next;
  },
};
