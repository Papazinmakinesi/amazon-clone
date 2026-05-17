export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewCount: number;
  emoji: string;
  description: string;
  originalPrice?: number;
  inStock: boolean;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  isAdmin?: boolean;
}

export interface Address {
  fullName: string;
  addressLine: string;
  city: string;
  postalCode: string;
}

export type OrderStatus = "Processing" | "Shipped" | "Delivered" | "Cancelled";

export interface Order {
  id: string;
  userId?: string;
  userEmail: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: string;
}

export interface StoreSettings {
  homeBannerTitle: string;
  homeBannerSubtitle: string;
}
