"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AddItemPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    brand: "",
    color: "Black",
    stock: "0",
    features: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Check authentication
  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = localStorage.getItem("isLoggedIn") === "true";
      setIsAuthenticated(loggedIn);

      if (!loggedIn) {
        router.push("/login");
      }
    };

    checkAuth();

    // Listen for storage changes
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
    };
  }, [router]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Check authentication again before submitting
      if (!isAuthenticated) {
        throw new Error("Please login to add products");
      }

      const productData = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock),
        rating: 0,
        features: form.features
          .split(",")
          .map((f) => f.trim())
          .filter((f) => f),
      };

      const response = await fetch("https://shopease-puce-seven.vercel.app/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error("Failed to add product");
      }
      toast.success("Item Added");
      // Success - redirect to products page
      router.push("/items");
    } catch (error) {
      setError(error.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  const categories = ["Electronics", "Fashion", "Home & Kitchen", "Sports", "Fitness", "Books", "Toys", "Beauty", "Other"];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 animate-fade-in">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 animate-slide-left">
          <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
          <p className="text-gray-600 mt-2">Fill in the details below to add a new product to the store</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg hover-lift transition-all duration-300">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg animate-shake">{error}</div>}

            <div className="animate-slide-left animation-delay-100">
              <label className="block text-gray-700 mb-2 font-medium">Product Name *</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="animate-slide-left animation-delay-200">
              <label className="block text-gray-700 mb-2 font-medium">Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                rows="3"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="animate-slide-left animation-delay-300">
                <label className="block text-gray-700 mb-2 font-medium">Price *</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                  step="0.01"
                  required
                />
              </div>

              <div className="animate-slide-left animation-delay-300">
                <label className="block text-gray-700 mb-2 font-medium">Stock *</label>
                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                  required
                />
              </div>
            </div>

            <div className="animate-slide-left animation-delay-400">
              <label className="block text-gray-700 mb-2 font-medium">Image URL *</label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="animate-slide-left animation-delay-500">
                <label className="block text-gray-700 mb-2 font-medium">Category *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="animate-slide-left animation-delay-500">
                <label className="block text-gray-700 mb-2 font-medium">Brand</label>
                <input
                  type="text"
                  name="brand"
                  value={form.brand}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                />
              </div>
            </div>

            <div className="animate-slide-left animation-delay-600">
              <label className="block text-gray-700 mb-2 font-medium">Features (comma separated)</label>
              <input
                type="text"
                name="features"
                value={form.features}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                placeholder="Feature 1, Feature 2, Feature 3"
              />
            </div>

            <div className="flex gap-4 pt-6 animate-slide-left animation-delay-700">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 transition-all duration-300 hover-lift hover-glow"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Adding Product...
                  </span>
                ) : (
                  "Add Product"
                )}
              </button>

              <button type="button" onClick={() => router.push("/items")} className="flex-1 bg-gray-100 text-gray-800 p-3 rounded-lg hover:bg-gray-200 transition-all duration-300 hover-lift">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
