import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { authService } from '../services/authService';
import { cartService } from '../services/cartService';
import { productService } from '../services/productService';
import { wishlistService } from '../services/wishlistService';
import { CartItem, CartSummary, CustomerProfile, Product } from '../types/ecommerce';
import { formatLkr } from '../utils/formatters';

interface ToastMessage {
  id: number;
  title: string;
  subtitle: string;
  tone?: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  cartItems: CartItem[];
  cartSummary: CartSummary;
  addToCart: (
    productId: string,
    quantity?: number,
    variantId?: string,
    variantLabel?: string,
  ) => void;
  updateCartQuantity: (productId: string, quantity: number, variantId?: string) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  clearCart: () => void;

  wishlistIds: string[];
  wishlistProducts: Product[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;

  quickViewProduct: Product | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;

  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;

  customer: CustomerProfile | null;
  setCustomer: (customer: CustomerProfile | null) => void;
  signOut: () => void;

  toast: ToastMessage | null;
  showToast: (title: string, subtitle: string, tone?: ToastMessage['tone']) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => cartService.loadCart());
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => wishlistService.loadWishlist());
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [customer, setCustomer] = useState<CustomerProfile | null>(() =>
    authService.getCurrentCustomer(),
  );
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback(
    (title: string, subtitle: string, tone: ToastMessage['tone'] = 'success') => {
      const id = Date.now();
      setToast({ id, title, subtitle, tone });
      window.setTimeout(() => {
        setToast((prev) => (prev && prev.id === id ? null : prev));
      }, 3200);
    },
    [],
  );

  const cartSummary = useMemo(() => cartService.summarize(cartItems), [cartItems]);

  const addToCart = useCallback(
    (productId: string, quantity = 1, variantId?: string, variantLabel?: string) => {
      const product = productService.getById(productId);
      if (!product) return;
      setCartItems((prev) => {
        const next = cartService.addItem(prev, product.id, quantity, variantId, variantLabel);
        const summary = cartService.summarize(next);
        showToast(
          `Added ${product.name}`,
          `Cart Total: ${formatLkr(summary.subtotalLkr)} (${summary.totalQuantity} items)`,
        );
        return next;
      });
    },
    [showToast],
  );

  const updateCartQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      setCartItems((prev) => cartService.updateQuantity(prev, productId, quantity, variantId));
    },
    [],
  );

  const removeFromCart = useCallback(
    (productId: string, variantId?: string) => {
      const product = productService.getById(productId);
      setCartItems((prev) => cartService.removeItem(prev, productId, variantId));
      if (product) {
        showToast('Removed from Cart', product.name, 'info');
      }
    },
    [showToast],
  );

  const clearCart = useCallback(() => {
    setCartItems(cartService.clearCart());
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds],
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = productService.getById(productId);
      setWishlistIds((prev) => {
        const { next, added } = wishlistService.toggle(prev, productId);
        if (product) {
          showToast(
            added ? 'Saved to Wishlist!' : 'Removed from Wishlist',
            product.name,
            added ? 'success' : 'info',
          );
        }
        return next;
      });
    },
    [showToast],
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      const product = productService.getById(productId);
      setWishlistIds((prev) => wishlistService.remove(prev, productId));
      if (product) {
        showToast('Removed from Wishlist', product.name, 'info');
      }
    },
    [showToast],
  );

  const wishlistProducts = useMemo(() => {
    return wishlistIds
      .map((id) => productService.getById(id))
      .filter((p): p is Product => Boolean(p));
  }, [wishlistIds]);

  const openQuickView = useCallback((productId: string) => {
    const prod = productService.getById(productId);
    if (prod) {
      setQuickViewProduct(prod);
    }
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);

  const signOut = useCallback(() => {
    authService.signOut();
    setCustomer(null);
    showToast('Signed Out', 'You have safely signed out of your HI OPPA account.', 'info');
  }, [showToast]);

  const value: StoreContextValue = {
    cartItems,
    cartSummary,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlistIds,
    wishlistProducts,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
    quickViewProduct,
    openQuickView,
    closeQuickView,
    isCartDrawerOpen,
    openCartDrawer,
    closeCartDrawer,
    customer,
    setCustomer,
    signOut,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
