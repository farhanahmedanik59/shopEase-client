"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Create product cards with emoji icons
  const productCards = [
    { icon: "💻", title: "Electronics", color: "from-blue-500 to-cyan-500" },
    { icon: "👕", title: "Fashion", color: "from-pink-500 to-rose-500" },
    { icon: "🏠", title: "Home", color: "from-amber-500 to-orange-500" },
    { icon: "⚽", title: "Sports", color: "from-emerald-500 to-green-500" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 py-20">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 1.5 + Math.random(),
              delay: Math.random() * 2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Mouse-following lights */}
      <motion.div
        className="fixed w-64 h-64 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none"
        animate={{
          x: mousePosition.x - 128,
          y: mousePosition.y - 128,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Hero text */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <motion.h1 className="text-6xl md:text-9xl font-black text-white mb-6" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.7 }}>
            SHOP{" "}
            <motion.span
              className="inline-block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              animate={{
                textShadow: ["0 0 30px rgba(96, 165, 250, 0.5)", "0 0 60px rgba(167, 139, 250, 0.8)", "0 0 30px rgba(244, 114, 182, 0.5)", "0 0 30px rgba(96, 165, 250, 0.5)"],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Ease
            </motion.span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-2xl md:text-4xl text-gray-300 mb-8 font-light">
            Your next shopping experience starts{" "}
            <motion.span
              animate={{
                color: ["#60A5FA", "#A78BFA", "#F472B6"],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="font-bold"
            >
              RIGHT HERE
            </motion.span>
          </motion.p>
        </motion.div>

        {/* Animated buttons */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/items" className="group relative px-12 py-4 text-lg font-bold text-white rounded-2xl overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-70" animate={{ opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />
              <span className="relative z-10 flex items-center justify-center gap-3">
                <motion.span animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
                  🚀
                </motion.span>
                EXPLORE PRODUCTS
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  →
                </motion.span>
              </span>
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/login" className="px-12 py-4 text-lg font-bold text-white border-2 border-white/30 rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm">
              JOIN NOW
            </Link>
          </motion.div>
        </motion.div>

        {/* Product categories */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {productCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
              whileHover={{
                y: -10,
                scale: 1.05,
                transition: { type: "spring", stiffness: 300 },
              }}
              whileTap={{ scale: 0.95 }}
              className="relative group"
            >
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${card.color} rounded-3xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity`}
                animate={{
                  rotate: [0, 5, 0, -5, 0],
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              />
              <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8">
                <motion.div
                  className="text-6xl mb-4"
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 2 + index * 0.5,
                    repeat: Infinity,
                  }}
                >
                  {card.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <motion.div className="text-gray-300 text-sm" animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity }}>
                  Shop now →
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Animated scrolling indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="mt-20">
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="inline-flex flex-col items-center gap-3"
          >
            <div className="text-gray-400 text-sm uppercase tracking-widest">Scroll to explore</div>
            <motion.div
              className="w-8 h-12 border-2 border-gray-400/30 rounded-full flex justify-center"
              animate={{
                borderColor: ["rgba(156, 163, 175, 0.3)", "rgba(96, 165, 250, 0.5)", "rgba(156, 163, 175, 0.3)"],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                className="w-1 h-3 bg-gradient-to-b from-blue-400 to-purple-400 rounded-full mt-3"
                animate={{
                  y: [0, 16, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4 rounded-full"
          style={{
            background: `linear-gradient(45deg, rgba(${96 + i * 10}, ${165 + i * 5}, ${250 - i * 10}, 0.3), rgba(${167 - i * 10}, ${139 + i * 5}, ${250 - i * 10}, 0.3))`,
            top: `${20 + i * 15}%`,
            left: `${10 + i * 12}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + i,
            delay: i * 0.5,
            repeat: Infinity,
          }}
        />
      ))}
    </section>
  );
}
