"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Products",
      href: "/products",
    },
    {
      name: "About",
      href: "/about-us",
    },
    {
      name: "Contact",
      href: "/contact-us",
    },
    {
      name: "Authentication",
      href: "/product-verification",
    },
  ];

  return (
    <header className="sticky top-0 left-0 w-full z-[9999] text-gray-700 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 relative">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              className="h-9 w-auto"
              src="/images/logo.png"
              alt="Anabolic Logo"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-gray-200 transition duration-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 text-black hover:text-gray-100 transition z-[99999]"
            style={{ cursor: "pointer" }}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu"
            initial={{ clipPath: "circle(0% at 100% 0%)", opacity: 0 }}
            animate={{
              clipPath: "circle(150% at 0% 100%)",
              opacity: 1,
              transition: { duration: 0.5, ease: "easeInOut" },
            }}
            exit={{
              clipPath: "circle(0% at 100% 0%)",
              opacity: 0,
             transition: { duration: 0.4, ease: "easeInOut" },
            }}
            className="fixed inset-0 bg-[#009966] flex flex-col items-center justify-center text-lg font-medium text-white z-[9998] pointer-events-auto"
          >
            <nav className="flex flex-col items-center space-y-6">
              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white hover:text-gray-200 transition text-xl"
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
