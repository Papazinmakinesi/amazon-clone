"use client";

import { useState, useEffect } from "react";
import { useAdmin, useAuth } from "@/components/Providers";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminPage() {
  const { orders, updateOrderStatus, storeSettings, updateStoreSettings } = useAdmin();
  const { user } = useAuth();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<"dashboard" | "orders" | "settings">("dashboard");

  // Local state for settings form
  const [bannerTitle, setBannerTitle] = useState(storeSettings.homeBannerTitle);
  const [bannerSubtitle, setBannerSubtitle] = useState(storeSettings.homeBannerSubtitle);
  const [saveMessage, setSaveMessage] = useState("");

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !user?.isAdmin) {
      router.push("/login");
    }
  }, [user, isMounted, router]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings({
      homeBannerTitle: bannerTitle,
      homeBannerSubtitle: bannerSubtitle,
    });
    setSaveMessage("Settings saved successfully!");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  // Wait until mounted to prevent hydration errors and avoid flickering redirect
  if (!isMounted || !user?.isAdmin) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-4 border-orange-400 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-500 font-medium text-sm">Verifying access...</p>
      </div>
    );
  }

  // Dashboard Calculations
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === "Processing").length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full md:w-64 shrink-0">
        <h1 className="text-2xl font-extrabold text-gray-800 mb-6">
          Admin Panel
        </h1>
        <nav className="flex flex-col gap-2">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`text-left px-4 py-3 rounded-lg font-medium transition-colors ${
              activeTab === "dashboard" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            📊 Dashboard
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`text-left px-4 py-3 rounded-lg font-medium transition-colors flex justify-between items-center ${
              activeTab === "orders" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span>📦 Orders</span>
            {pendingOrders > 0 && (
              <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">{pendingOrders}</span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`text-left px-4 py-3 rounded-lg font-medium transition-colors ${
              activeTab === "settings" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            ⚙️ Store Settings
          </button>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <Link
              href="/"
              className="block text-left px-4 py-3 rounded-lg font-medium text-blue-600 hover:bg-blue-50 w-full transition-colors"
            >
              Return to Store
            </Link>
          </div>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1">
        {activeTab === "dashboard" && (
          <div className="animate-in fade-in">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Total Revenue</h3>
                <p className="text-3xl font-extrabold text-green-600">${totalSales.toFixed(2)}</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Total Orders</h3>
                <p className="text-3xl font-extrabold text-gray-900">{totalOrders}</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Pending processing</h3>
                <p className="text-3xl font-extrabold text-orange-500">{pendingOrders}</p>
              </div>
            </div>
            
            {orders.length === 0 && (
              <div className="mt-8 bg-orange-50 text-orange-800 p-4 rounded-lg text-sm border border-orange-100">
                No orders have been placed yet. Go to the storefront and place an order to see statistics!
              </div>
            )}
          </div>
        )}

        {activeTab === "orders" && (
          <div className="animate-in fade-in">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Management</h2>
            
            {orders.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                <span className="text-4xl mb-3 block">🧾</span>
                <p className="text-gray-500 font-medium">No orders found.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Header */}
                    <div className="bg-gray-50 p-4 border-b border-gray-100 flex flex-wrap gap-6 justify-between items-center text-sm">
                      <div>
                        <p className="text-gray-500 font-medium mb-1">ORDER PLACED</p>
                        <p className="font-semibold text-gray-800">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 font-medium mb-1">TOTAL</p>
                        <p className="font-semibold text-gray-800">${order.total.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 font-medium mb-1">SHIP TO</p>
                        <p className="font-semibold text-blue-600 hover:underline cursor-pointer">{order.shippingAddress.fullName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-500 font-medium mb-1">ORDER # {order.id}</p>
                      </div>
                    </div>
                    
                    {/* Body */}
                    <div className="p-6 flex flex-col md:flex-row gap-8">
                      {/* Status Control */}
                      <div className="shrink-0 w-full md:w-48 space-y-4">
                        <h3 className="font-bold text-gray-800">Status Update</h3>
                        <select 
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                          className={`w-full border rounded-lg px-3 py-2 text-sm font-semibold outline-none focus:ring-2 transition-colors ${
                            order.status === "Processing" ? "bg-orange-50 text-orange-700 border-orange-200 focus:ring-orange-200" :
                            order.status === "Shipped" ? "bg-blue-50 text-blue-700 border-blue-200 focus:ring-blue-200" :
                            order.status === "Delivered" ? "bg-green-50 text-green-700 border-green-200 focus:ring-green-200" :
                            "bg-gray-50 text-gray-700"
                          }`}
                        >
                          <option value="Processing">⏳ Processing</option>
                          <option value="Shipped">🚚 Shipped</option>
                          <option value="Delivered">✅ Delivered</option>
                          <option value="Cancelled">❌ Cancelled</option>
                        </select>
                        <div className="text-xs text-gray-500 mt-2">
                          <p><strong>Method:</strong> {order.paymentMethod.toUpperCase()}</p>
                          <p><strong>City:</strong> {order.shippingAddress.city}</p>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="flex-1 space-y-4">
                        <h3 className="font-bold text-gray-800">Items</h3>
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex gap-4 items-center">
                            <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded flex items-center justify-center text-xl shrink-0">
                              {item.product.emoji}
                            </div>
                            <div className="text-sm">
                              <p className="font-semibold text-gray-800">{item.product.name}</p>
                              <p className="text-gray-500">Qty: {item.quantity} · ${(item.product.price * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "settings" && (
          <div className="animate-in fade-in">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Store Settings</h2>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 max-w-2xl">
              <form onSubmit={handleSaveSettings} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Homepage Banner Title
                  </label>
                  <input
                    type="text"
                    required
                    value={bannerTitle}
                    onChange={(e) => setBannerTitle(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Homepage Banner Subtitle
                  </label>
                  <textarea
                    required
                    value={bannerSubtitle}
                    onChange={(e) => setBannerSubtitle(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 min-h-[100px]"
                  />
                </div>
                
                <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                  <button
                    type="submit"
                    className="bg-gray-900 hover:bg-gray-800 transition-colors text-white font-bold py-2.5 px-6 rounded-lg shadow"
                  >
                    Save Changes
                  </button>
                  {saveMessage && (
                    <span className="text-green-600 text-sm font-medium animate-in fade-in">
                      {saveMessage}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
