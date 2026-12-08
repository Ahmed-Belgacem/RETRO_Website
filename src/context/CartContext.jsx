import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "nextech-cart";

const readStoredCart = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable — cart still works for this session */
    }
  }, [items]);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = useCallback((message, options = {}) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({
      id: Date.now(),
      message,
      icon: options.icon || "fa-solid fa-circle-check",
      variant: options.variant || "",
    });
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const addItem = useCallback(
    (product, quantity = 1) => {
      const qty = Math.max(1, Number(quantity) || 1);
      setItems((previous) => {
        const existing = previous.find((item) => item.id === product.id);
        if (existing) {
          return previous.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + qty }
              : item,
          );
        }
        return [
          ...previous,
          {
            id: product.id,
            name: product.shortName || product.name,
            price: product.price,
            image: product.images?.[0] || "",
            type: product.type,
            quantity: qty,
          },
        ];
      });
      showToast("Item(s) added to cart", { icon: "fa-solid fa-check" });
    },
    [showToast],
  );

  const increment = useCallback((id) => {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  const decrement = useCallback((id) => {
    setItems((previous) =>
      previous.flatMap((item) => {
        if (item.id !== id) return [item];
        if (item.quantity > 1) return [{ ...item, quantity: item.quantity - 1 }];
        return [];
      }),
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((previous) => previous.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const cartCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      cartCount,
      subtotal,
      addItem,
      increment,
      decrement,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toast,
      showToast,
    }),
    [
      items,
      isOpen,
      cartCount,
      subtotal,
      addItem,
      increment,
      decrement,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toast,
      showToast,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside a CartProvider");
  return context;
}
