import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import { toast } from "sonner";

interface CartItem {
  _id: string;
  quantity: number;
  product: {
    _id: string;
    name: string;
    slug: string;
    price: number;
    discountPrice?: number;
    imageUrl: string;
    categoryName: string;
    dosage?: string;
    stock: number;
  };
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: CartItem["product"]) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    // Load from localStorage on initial render
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = useCallback((product: CartItem["product"]) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.product._id === product._id);
      
      if (existingItem) {
        // Update quantity if item already exists
        const updatedItems = currentItems.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        toast.success(`Added another ${product.name} to cart!`, {
          action: { label: "View Cart", onClick: () => (window.location.href = "/cart") },
        });
        return updatedItems;
      }
      
      // Add new item
      const newItem: CartItem = {
        _id: `cart-${product._id}-${Date.now()}`,
        quantity: 1,
        product,
      };
      toast.success(`${product.name} added to cart!`, {
        action: { label: "View Cart", onClick: () => (window.location.href = "/cart") },
      });
      return [...currentItems, newItem];
    });
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item._id !== itemId));
    toast.success("Item removed from cart");
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((currentItems) =>
      currentItems.map((item) =>
        item._id === itemId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setItems([]);
    toast.success("Cart cleared");
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  const subtotal = items.reduce((sum, item) => {
    const price = item.product.discountPrice ?? item.product.price;
    return sum + price * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
