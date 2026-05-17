"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart, useAuth, useAdmin } from "@/components/Providers";
import { useRouter } from "next/navigation";
import { Order } from "@/lib/types";

export default function CheckoutPage() {
  const { items, cartTotal, cartCount, clearCart } = useCart();
  const { user } = useAuth();
  const { addOrder } = useAdmin();
  
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Address State
  const [fullName, setFullName] = useState(user?.name || "");
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");

  if (items.length === 0 && !isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-4">Checkout</h1>
        <p className="text-gray-600 mb-8">Your cart is empty. Please add some items before checking out.</p>
        <Link href="/products" className="bg-orange-400 hover:bg-orange-500 transition-colors text-gray-900 font-bold px-8 py-3 rounded-full shadow">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    setTimeout(() => {
      // Create the order
      const newOrder: Order = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        userEmail: user?.email || "guest@example.com",
        items: [...items],
        total: cartTotal * 1.08, // with tax
        status: "Processing",
        paymentMethod,
        shippingAddress: {
          fullName,
          addressLine,
          city,
          postalCode,
        },
        createdAt: new Date().toISOString(),
      };
      
      addOrder(newOrder);

      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-6 animate-bounce">🎉</div>
        <h1 className="text-3xl font-extrabold text-green-600 mb-4">
          Order Placed Successfully!
        </h1>
        <p className="text-gray-600 mb-8">
          Thank you for shopping at AmazonClone. Your order is being processed and will be shipped soon.
        </p>
        <Link
          href="/products"
          className="bg-orange-400 hover:bg-orange-500 transition-colors text-gray-900 font-bold px-8 py-3 rounded-full shadow inline-block"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-8">Checkout ({cartCount} items)</h1>

      <form onSubmit={handleCheckout} id="checkout-form" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping Address */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="bg-gray-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">1</span>
              Shipping Address
            </h2>
            <div className="pl-8 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Doe" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Address Line</label>
                <input type="text" required value={addressLine} onChange={(e) => setAddressLine(e.target.value)} placeholder="123 Street Name, Apt 4B" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white" />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">City</label>
                  <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="Istanbul" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Postal Code</label>
                  <input type="text" required value={postalCode} onChange={(e) => setPostalCode(e.target.value)} placeholder="34000" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="bg-gray-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">2</span>
              Payment Method
            </h2>
            
            <div className="space-y-4 pl-8">
              {/* Card Option */}
              <label className={`block border rounded-xl p-4 cursor-pointer transition-colors ${paymentMethod === "card" ? "border-orange-400 bg-orange-50/50 shadow-sm" : "border-gray-200"}`}>
                <div className="flex items-center gap-3">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="card" 
                    checked={paymentMethod === "card"} 
                    onChange={() => setPaymentMethod("card")}
                    className="w-4 h-4 text-orange-500"
                  />
                  <span className="font-semibold text-gray-800">Credit / Debit Card</span>
                  <span className="ml-auto text-xl">💳</span>
                </div>
                {paymentMethod === "card" && (
                  <div className="mt-4 space-y-3 pl-7 animate-in fade-in slide-in-from-top-2">
                    <input type="text" placeholder="Card Number (e.g. 4111 1111...)" required={paymentMethod === "card"} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white" />
                    <div className="flex gap-3">
                      <input type="text" placeholder="MM/YY" required={paymentMethod === "card"} className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white" />
                      <input type="text" placeholder="CVC" required={paymentMethod === "card"} className="w-1/2 border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 bg-white" />
                    </div>
                  </div>
                )}
              </label>

              {/* Cash Option */}
              <label className={`block border rounded-xl p-4 cursor-pointer transition-colors ${paymentMethod === "cash" ? "border-orange-400 bg-orange-50/50 shadow-sm" : "border-gray-200"}`}>
                <div className="flex items-center gap-3">
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cash" 
                    checked={paymentMethod === "cash"} 
                    onChange={() => setPaymentMethod("cash")}
                    className="w-4 h-4 text-orange-500"
                  />
                  <span className="font-semibold text-gray-800">Cash on Delivery</span>
                  <span className="ml-auto text-xl">💵</span>
                </div>
              </label>
            </div>
          </div>

          {/* Items Preview */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
             <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="bg-gray-900 text-white w-6 h-6 flex items-center justify-center rounded-full text-sm">3</span>
              Review items and shipping
            </h2>
            <div className="pl-8 space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center text-2xl shrink-0">
                    {item.product.emoji}
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="font-semibold text-sm text-gray-800 line-clamp-1">{item.product.name}</p>
                    <p className="text-sm font-bold text-orange-600">${item.product.price.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-fit sticky top-24">
          <button
            type="submit"
            disabled={isProcessing}
            className={`w-full bg-yellow-300 hover:bg-yellow-400 transition-all text-gray-900 font-bold py-3 rounded-full shadow mb-6 ${isProcessing ? "opacity-50 cursor-wait scale-[0.98]" : ""}`}
          >
            {isProcessing ? "Processing..." : "Place your order"}
          </button>

          <h2 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm text-gray-600 border-b border-gray-100 pb-4 mb-4">
            <div className="flex justify-between">
              <span>Items ({cartCount}):</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping & handling:</span>
              <span className="text-green-600 font-semibold">FREE</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated tax:</span>
              <span>${(cartTotal * 0.08).toFixed(2)}</span>
            </div>
          </div>
          <div className="flex justify-between text-lg font-bold text-gray-900 mb-5">
            <span>Order Total:</span>
            <span className="text-orange-600 text-xl">${(cartTotal * 1.08).toFixed(2)}</span>
          </div>

          <p className="text-xs text-gray-500 text-center">
            By placing your order, you agree to AmazonClone&apos;s privacy notice and conditions of use.
          </p>
        </div>
      </form>
    </div>
  );
}
