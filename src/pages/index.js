import CardSwipeCarousel from "@/components/carousal";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "framer-motion";
import { ShoppingCart, FlaskRound, Zap } from "lucide-react";
import { useState } from "react";
import  Products  from "../utils/products.json";
import { useRouter } from "next/router";
import Link from "next/link";

export default function AnabolicLanding() {
  console.log("Products", Products);
  
  const images = [
    "/images/trenE250.jpeg",
    "/images/trenMixV1.jpeg",
    "/images/trenMixV2.jpeg",
  ];

  const [current, setCurrent] = useState(1);
  const router = useRouter();

  const nextImage = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <main className="min-h-screen bg-[#fafafa] text-zinc-900 overflow-hidden">
      <section className="relative flex flex-col items-center justify-center text-center py-4 px-6">
        <CardSwipeCarousel images={images} />
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-8"
        >
          <h1 className="text-6xl sm:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-cyan-600">
            ANABOLIC
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-2xl text-lg text-zinc-700"
        >
          Science-driven supplements. Transparent results. Made for the new
          generation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10 flex gap-4"
        >
          <Link href={"/products"} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition shadow-lg">
            See Products
          </Link>
          <Link href={"/about-us"} className="px-6 py-3 border border-zinc-300 hover:bg-zinc-200 text-zinc-700 rounded-xl font-semibold transition">
            About Us
          </Link>
        </motion.div>
      </section>

      <section className="py-14 px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-12">
          <FeatureCard
            icon={<FlaskRound size={40} />}
            title="Clinically Tested"
            text="Every formula is backed by lab results and purity reports."
          />
          <FeatureCard
            icon={<Zap size={40} />}
            title="Power Packed"
            text="Optimized dosages designed for real strength and recovery."
          />
          <FeatureCard
            icon={<ShoppingCart size={40} />}
            title="Fast Delivery"
            text="Delivered at your doorstep across India in 3-5 days."
          />
        </div>
      </section>

      <section className="py-24 px-6 sm:px-10 bg-gradient-to-b from-white to-emerald-50">
  <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">
    {/* Text Side */}
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="w-full lg:w-1/2 text-center lg:text-left"
    >
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-900 mb-6 leading-tight">
        Building{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600">
          Better Bodies
        </span>{" "}
        Through Science
      </h2>
      <p className="text-zinc-600 leading-relaxed mb-6 text-base sm:text-lg">
        At <span className="font-semibold text-emerald-700">Anabolic</span>, we fuse cutting-edge research
        with uncompromising quality to deliver supplements that truly work.
        Every product is developed in collaboration with certified labs and
        nutrition experts, ensuring that what you consume is both powerful and pure.
      </p>
      <p className="text-zinc-600 leading-relaxed text-base sm:text-lg">
        Whether you’re a professional athlete or just starting your fitness journey,
        our mission is to empower you with the fuel your body deserves — safely,
        effectively, and transparently.
      </p>
    </motion.div>

    {/* Image Side */}
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="w-full lg:w-1/2 flex justify-center"
    >
      <div className="relative w-full max-w-md sm:max-w-lg">
        <img
          src="/images/logo.png"
          alt="Our Mission"
          className="w-full rounded-3xl shadow-xl object-cover bg-white p-6 border border-zinc-100"
        />
        {/* Floating Glow Accent */}
        <motion.div
          className="absolute -z-10 blur-3xl opacity-30 bg-emerald-400 rounded-full w-[300px] h-[300px] top-12 left-8"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 6 }}
        />
      </div>
    </motion.div>
  </div>
</section>


      <section className="py-4 px-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-8"
        >
          <h3 className="text-6xl sm:text-6xl font-extrabold">
            Products
          </h3>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {Products?.slice(0,6).map((product, index) => (
            <Link href={`/product/${product.id}`} >
            <ProductCard
              key={index}
              image={product.images[0]}
              name={product.title}
              title={product.name}
            />
            </Link>
          ))}
          <Link
    href="/products"
    className="group flex flex-col items-center justify-center rounded-2xl border-2 border-emerald-600 hover:bg-emerald-600 transition-all duration-300 text-center p-2"
  >
    <div className=" text-lg sm:text-xl font-semibold text-emerald-600 group-hover:text-white transition">
      → See All Products
    </div>
  </Link>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-8 bg-white rounded-2xl border border-zinc-200 shadow text-center"
    >
      <div className="flex justify-center text-emerald-600 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2 text-zinc-800">{title}</h3>
      <p className="text-zinc-600 text-sm">{text}</p>
    </motion.div>
  );
}
