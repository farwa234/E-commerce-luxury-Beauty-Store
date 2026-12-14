import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { CartItem, OrderDetails, Product, ToastMessage } from '../types';
import { calculateShipping, calculateVolumePrice } from '../utils/formatters';

const CART_STORAGE_KEY = 'tl_atelier_cart_v1';
const WISHLIST_STORAGE_KEY = 'tl_atelier_wishlist_v1';
const ORDERS_STORAGE_KEY = 'tl_atelier_orders_v1';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: Product[];
  orders: OrderDetails[];
  toasts: ToastMessage[];
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  shippingFee: number;
  cartTotal: number;
  addToCart: (product: Product, volume?: string, quantity?: number) => void;
  removeFromCart: (productId: string, volume: string) => void;
  updateCartQuantity: (productId: string, volume: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (product: Product) => void;
  recordOrder: (order: OrderDetails) => void;
  showToast: (title: string, subtitle?: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<Product[]>(() =>
    readStorage<Product[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<OrderDetails[]>(() =>
    readStorage<OrderDetails[]>(ORDERS_STORAGE_KEY, [])
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (title: string, subtitle?: string, type: ToastMessage['type'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, subtitle, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  const addToCart = useCallback(
    (product: Product, volume?: string, quantity = 1) => {
      const selectedVolume = volume || product.defaultVolume;
      const unitPrice = calculateVolumePrice(product.price, selectedVolume, product.defaultVolume);

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === product.id && item.volume === selectedVolume
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            product,
            volume: selectedVolume,
            quantity,
            unitPrice,
          },
        ];
      });

      showToast(
        `Added ${product.name}`,
        `${selectedVolume} · Quantity ${quantity} added to your bag`,
        'cart'
      );
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: string, volume: string) => {
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.volume === volume))
      );
      showToast('Item removed from bag', undefined, 'info');
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, volume: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, volume);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.volume === volume
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.some((item) => item.id === productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.some((p) => p.id === product.id);
        if (exists) {
          showToast('Removed from wishlist', product.name, 'wishlist');
          return prev.filter((p) => p.id !== product.id);
        }
        showToast('Saved to wishlist', product.name, 'wishlist');
        return [product, ...prev];
      });
    },
    [showToast]
  );

  const moveWishlistToCart = useCallback(
    (product: Product) => {
      addToCart(product, product.defaultVolume, 1);
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
    },
    [addToCart]
  );

  const recordOrder = useCallback((order: OrderDetails) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const wishlistCount = wishlist.length;

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const shippingFee = useMemo(() => calculateShipping(cartSubtotal), [cartSubtotal]);
  const cartTotal = cartSubtotal + shippingFee;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        toasts,
        isSearchOpen,
        setIsSearchOpen,
        cartCount,
        wishlistCount,
        cartSubtotal,
        shippingFee,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        recordOrder,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
