"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product, CartItem, User } from "../lib/types";

// --- CART CONTEXT ---
interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within Providers");
  return context;
}

// --- AUTH CONTEXT ---
interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within Providers");
  return context;
}

// --- TOAST CONTEXT ---
type ToastMessage = { id: string; message: string; type: "success" | "error" | "info" };

interface ToastContextType {
  toasts: ToastMessage[];
  addToast: (message: string, type?: "success" | "error" | "info") => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within Providers");
  return context;
}

// --- ADMIN & ORDERS CONTEXT ---
import { Order, StoreSettings } from "../lib/types";

interface AdminContextType {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  storeSettings: StoreSettings;
  updateStoreSettings: (settings: Partial<StoreSettings>) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error("useAdmin must be used within Providers");
  return context;
}

// --- PROVIDERS COMPONENT ---
export function Providers({ children }: { children: ReactNode }) {
  // Global States
  const [items, setItems] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [storeSettings, setStoreSettings] = useState<StoreSettings>({
    homeBannerTitle: "Welcome to AmazonClone",
    homeBannerSubtitle: "Millions of products, unbeatable prices, lightning-fast delivery.",
  });
  const [isClient, setIsClient] = useState(false);

  // Hydration sync
  useEffect(() => {
    setIsClient(true);
    const savedCart = localStorage.getItem("amazon-clone-cart");
    const savedUser = localStorage.getItem("amazon-clone-user");
    const savedOrders = localStorage.getItem("amazon-clone-orders");
    const savedSettings = localStorage.getItem("amazon-clone-settings");
    if (savedCart) setItems(JSON.parse(savedCart));
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedSettings) setStoreSettings(JSON.parse(savedSettings));
  }, []);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem("amazon-clone-cart", JSON.stringify(items));
      localStorage.setItem("amazon-clone-orders", JSON.stringify(orders));
      localStorage.setItem("amazon-clone-settings", JSON.stringify(storeSettings));
    }
  }, [items, orders, storeSettings, isClient]);

  useEffect(() => {
    if (isClient) {
      if (user) {
        localStorage.setItem("amazon-clone-user", JSON.stringify(user));
      } else {
        localStorage.removeItem("amazon-clone-user");
      }
    }
  }, [user, isClient]);

  // Cart Methods
  const addToCart = (product: Product, quantity: number = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(productId);
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => setItems([]);

  const cartTotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const cartCount = items.reduce((count, item) => count + item.quantity, 0);

  // Auth Methods
  const login = (newUser: User) => setUser(newUser);
  const logout = () => setUser(null);

  // Admin Methods
  const addOrder = (order: Order) => setOrders((prev) => [order, ...prev]);
  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };
  const updateStoreSettings = (settings: Partial<StoreSettings>) => {
    setStoreSettings((prev) => ({ ...prev, ...settings }));
  };

  // Toast Methods
  const addToast = (message: string, type: "success" | "error" | "info" = "info") => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Return children even if not client yet to allow SSR, but cart will hydrate
  // on client side via useEffect
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <AdminContext.Provider value={{ orders, addOrder, updateOrderStatus, storeSettings, updateStoreSettings }}>
        <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
          <ToastContext.Provider value={{ toasts, addToast }}>
            {children}

            {/* Toast Container */}
            <div className="fixed bottom-4 right-4 z-[999] flex flex-col gap-2">
              {toasts.map((t) => (
                <div
                  key={t.id}
                  className={`px-4 py-3 rounded-lg shadow-lg text-sm font-medium text-white ${
                    t.type === "success" ? "bg-green-600" : t.type === "error" ? "bg-red-600" : "bg-gray-800"
                  } animate-in slide-in-from-right-8 fade-in`}
                >
                  {t.message}
                </div>
              ))}
            </div>
          </ToastContext.Provider>
        </CartContext.Provider>
      </AdminContext.Provider>
    </AuthContext.Provider>
  );
}
