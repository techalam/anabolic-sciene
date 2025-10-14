"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Products from "../utils/products.json";
import Link from "next/link";

export default function ProductsPage() {
  const [search, setSearch] = useState("");

  const filtered = Products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen relative bg-gradient-to-b from-white to-emerald-50 text-zinc-900 py-12 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto text-center mb-12 sm:mb-16 px-2"
      >
        <h1 className="text-3xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-cyan-600">
          Explore Our Premium Products
        </h1>
        <p className="text-zinc-600 mt-3 sm:mt-4 text-base sm:text-lg">
          Search and discover high-performance formulas made for results.
        </p>
      </motion.div>

      {/* Search Bar */}
      <div className="max-w-2xl sm:max-w-3xl mx-auto mb-12 sm:mb-16 relative w-full px-2">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
          size={20}
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for products..."
          className="w-full pl-12 pr-6 py-3 sm:py-4 rounded-2xl bg-white/80 backdrop-blur-md border border-zinc-200 shadow-md focus:ring-2 focus:ring-emerald-500 outline-none transition text-sm sm:text-base"
        />
      </div>

      {/* Product Grid */}
      <motion.div
        layout
        className="max-w-7xl mx-auto grid gap-6 sm:gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-2"
      >
        {filtered.length > 0 ? (
          filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="rounded-2xl overflow-hidden bg-white shadow border border-zinc-100 hover:shadow-2xl transition-all"
            >
              <div className="relative overflow-hidden">
                <motion.img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-52 sm:h-64 object-cover rounded-t-2xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              <div className="p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-semibold text-emerald-700 mb-2 truncate">
                  {product.name}
                </h3>
                <p className="text-zinc-600 text-sm sm:text-base line-clamp-2">
                  {product.title}
                </p>
                <Link
                  href={`/product/${product.id}`}
                  className="inline-block mt-4 sm:mt-6 text-emerald-700 font-medium hover:text-emerald-800 transition"
                >
                  View Details →
                </Link>
              </div>
            </motion.div>
          ))
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center text-zinc-500 text-base sm:text-lg"
          >
            No products found.
          </motion.p>
        )}
      </motion.div>

      {/* Floating Glow Accent */}
      <motion.div
        className="absolute -z-10 blur-3xl opacity-30 bg-emerald-400 rounded-full w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bottom-20 left-1/2 -translate-x-1/2"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
    </main>
  );
}
