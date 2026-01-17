"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simple mock authentication
    setTimeout(() => {
      if (email === "admin@example.com" && password === "password123") {
        // Store login status in localStorage
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem(
          "user",
          JSON.stringify({
            email: "admin@example.com",
            name: "Admin User",
          }),
        );

        // Redirect to items page with animation
        router.push("/items");
      } else {
        setError("Invalid credentials. Use admin@example.com / password123");
        setLoading(false);
      }
    }, 800); // Simulate API delay
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 px-4 animate-fade-in">
      <div className="max-w-md w-full animate-scale-in">
        <div className="text-center mb-8 animate-slide-left">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg hover-lift transition-all duration-300">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg animate-shake">{error}</div>}

            <div className="animate-slide-left animation-delay-100">
              <label className="block text-gray-700 mb-2 font-medium">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                required
              />
            </div>

            <div className="animate-slide-left animation-delay-200">
              <label className="block text-gray-700 mb-2 font-medium">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-all duration-300 hover-lift hover-glow animate-slide-left animation-delay-300"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Logging in...
                </span>
              ) : (
                "Login"
              )}
            </button>

            <div className="text-center animate-slide-left animation-delay-400">
              <button type="button" onClick={() => router.push("/")} className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-300 hover:scale-105">
                ← Back to Home
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
