"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// Fetcher function
async function getProduct(id) {
  try {
    const res = await fetch(`https://shopease-puce-seven.vercel.app/products/${id}`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
}

export default function ItemDetailsPage() {
  const params = useParams();
  const router = useRouter();

  // State Management
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Refs
  const quantityRef = useRef(null);
  const successTimeoutRef = useRef(null);

  // Page animations variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    enter: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
    exit: { opacity: 0, y: -20 },
  };

  // Image gallery animation variants
  const imageVariants = {
    initial: { scale: 0.9, opacity: 0, rotateX: 10 },
    animate: {
      scale: 1,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.7,
        ease: "backOut",
      },
    },
  };

  // Success toast animation variants
  const toastVariants = {
    hidden: {
      y: -100,
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 25,
      },
    },
    exit: {
      y: -100,
      opacity: 0,
      transition: { duration: 0.3 },
    },
  };

  // Quantity button animation variants
  const quantityButtonVariants = {
    tap: { scale: 0.95 },
    hover: { scale: 1.05 },
  };

  // 1. Prevent Hydration Mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 2. Fetch data once mounted
  useEffect(() => {
    if (!isMounted || !params?.id) return;

    const loadData = async () => {
      setLoading(true);
      const data = await getProduct(params.id);

      if (data) {
        // Staggered loading effect
        setTimeout(() => {
          setProduct(data);
          setSelectedImage(data.image);
          setLoading(false);
        }, 300);
      } else {
        setError("Could not find this product. Ensure your backend is running on port 5000.");
        setLoading(false);
      }
    };

    loadData();
  }, [params?.id, isMounted]);

  const handleAddToCart = () => {
    // Clear any existing timeout
    if (successTimeoutRef.current) {
      clearTimeout(successTimeoutRef.current);
    }

    setShowSuccess(true);

    // Add haptic feedback if available
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }

    // Animate quantity button
    if (quantityRef.current) {
      quantityRef.current.style.transform = "scale(1.1)";
      setTimeout(() => {
        if (quantityRef.current) {
          quantityRef.current.style.transform = "scale(1)";
        }
      }, 150);
    }

    successTimeoutRef.current = setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const handleQuantityChange = (delta) => {
    setQuantity((q) => {
      const newQty = Math.max(1, q + delta);

      // Add subtle animation feedback
      if (delta > 0) {
        // Adding - subtle bounce up
        const button = document.querySelector("[data-increment]");
        if (button) {
          button.animate([{ transform: "translateY(0)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0)" }], { duration: 200 });
        }
      }

      return newQty;
    });
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  if (!isMounted) return null;

  if (loading) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-white">
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
          ></motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-16 h-16 border-2 border-blue-300 border-b-transparent rounded-full"
          ></motion.div>
        </div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 text-gray-600 font-medium text-lg">
          Loading product details...
        </motion.p>
      </motion.div>
    );
  }

  if (error || !product) {
    return (
      <motion.div initial="initial" animate="enter" variants={pageVariants} className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-gray-50 to-white">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="mb-6">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
            <span className="text-4xl">❌</span>
          </div>
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Product Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md">{error}</p>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link href="/items" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-lg transition-shadow">
            <span>← Return to Gallery</span>
          </Link>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div initial="initial" animate="enter" variants={pageVariants} className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 md:py-12 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-64 h-64 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 opacity-30"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 20}%`,
            }}
            animate={{
              y: [0, 20, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            key="success-toast"
            variants={toastVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-8 right-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl z-50 max-w-sm"
          >
            <div className="flex items-center gap-3">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-green-600 text-xl">✓</span>
              </motion.div>
              <div>
                <p className="font-bold">Added to cart!</p>
                <p className="text-sm opacity-90">
                  {quantity} × {product.name}
                </p>
              </div>
            </div>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 3, ease: "linear" }} className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 origin-left" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back button */}
      <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="max-w-7xl mx-auto px-4 md:px-6 mb-8">
        <motion.div whileHover={{ x: -5 }} whileTap={{ scale: 0.95 }}>
          <Link href="/items" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium group">
            <motion.span animate={{ x: [0, -3, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              ←
            </motion.span>
            <span className="group-hover:underline">Back to products</span>
          </Link>
        </motion.div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-8 md:gap-16 relative z-10">
        {/* Left: Product Image Gallery */}
        <div className="space-y-6">
          <motion.div
            variants={imageVariants}
            initial="initial"
            animate={imageLoaded ? "animate" : "initial"}
            onLoad={() => setImageLoaded(true)}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-100 to-white shadow-2xl group"
          >
            <motion.img src={selectedImage || product.image} alt={product.name} className="w-full h-auto aspect-square object-cover" whileHover={{ scale: 1.05 }} transition={{ duration: 0.5 }} />

            {/* Loading shimmer effect */}
            {!imageLoaded && (
              <motion.div
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%"],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent bg-[length:200%_100%]"
              />
            )}

            {/* Floating badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg"
            >
              <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Featured</span>
            </motion.div>
          </motion.div>

          {/* Thumbnail Gallery (if available) */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {product.images.map((img, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedImage(img)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 ${selectedImage === img ? "border-blue-500" : "border-transparent"}`}
                >
                  <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="flex flex-col justify-center space-y-8">
          {/* Category badge */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-bold uppercase tracking-widest text-xs rounded-full">{product.category}</span>
          </motion.div>

          {/* Product Title */}
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
            {product.name}
          </motion.h1>

          {/* Price */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="flex items-baseline gap-3">
            <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">${product.price?.toFixed(2)}</span>
            <span className="text-gray-400 line-through text-xl">${(product.price * 1.2).toFixed(2)}</span>
            <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-bold rounded-full">-20%</span>
          </motion.div>

          {/* Description */}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="text-gray-600 leading-relaxed text-lg md:text-xl">
            {product.description}
          </motion.p>

          {/* Rating (if available) */}
          {product.rating && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9 + i * 0.1 }} className="text-yellow-500 text-xl">
                    {i < Math.floor(product.rating) ? "★" : "☆"}
                  </motion.span>
                ))}
              </div>
              <span className="text-gray-600 font-medium">({product.rating}/5)</span>
            </motion.div>
          )}

          {/* Quantity and Add to Cart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="pt-8 space-y-6">
            {/* Quantity Selector */}
            <div className="space-y-3">
              <label className="text-gray-700 font-medium">Quantity</label>
              <div className="flex items-center gap-4">
                <motion.div ref={quantityRef} className="flex items-center border-2 border-gray-200 rounded-2xl p-1 bg-white shadow-inner">
                  <motion.button
                    data-decrement
                    variants={quantityButtonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => handleQuantityChange(-1)}
                    className="w-12 h-12 hover:bg-gray-100 rounded-xl transition-colors text-xl font-bold"
                  >
                    –
                  </motion.button>
                  <motion.span key={quantity} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="w-12 text-center font-bold text-2xl">
                    {quantity}
                  </motion.span>
                  <motion.button
                    data-increment
                    variants={quantityButtonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => handleQuantityChange(1)}
                    className="w-12 h-12 hover:bg-gray-100 rounded-xl transition-colors text-xl font-bold"
                  >
                    +
                  </motion.button>
                </motion.div>

                <div className="text-gray-600">
                  <span className="font-bold">Total: </span>
                  <motion.span key={quantity * product.price} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="text-2xl font-bold text-blue-600">
                    ${(quantity * product.price).toFixed(2)}
                  </motion.span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 group relative overflow-hidden bg-gradient-to-r from-gray-900 to-gray-800 text-white font-bold py-5 px-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
              >
                <motion.span animate={{ x: [0, 100, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <span className="relative flex items-center justify-center gap-3">
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </motion.svg>
                  Add to Cart
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 border-2 border-gray-300 text-gray-800 font-bold py-5 px-8 rounded-2xl hover:border-blue-500 hover:text-blue-600 transition-colors"
              >
                Buy Now
              </motion.button>
            </div>
          </motion.div>

          {/* Additional Info */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="pt-8 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600">✓</span>
                </div>
                <div>
                  <p className="font-medium">In Stock</p>
                  <p className="text-sm text-gray-500">Ready to ship</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600">🔄</span>
                </div>
                <div>
                  <p className="font-medium">30-Day Returns</p>
                  <p className="text-sm text-gray-500">Hassle-free</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
