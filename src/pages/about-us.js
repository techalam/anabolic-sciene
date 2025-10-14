import { motion } from "framer-motion";
import { FlaskRound, ShieldCheck, Zap, Users } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-emerald-50 to-cyan-50 text-zinc-900 overflow-hidden">
      {/* Animated Glows */}
      <motion.div
        className="absolute -z-10 h-[400px] bg-emerald-300/30 blur-3xl rounded-full top-10 left-10"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute -z-10 w-[350px] h-[350px] bg-cyan-300/30 blur-3xl rounded-full bottom-10 right-10"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      {/* Hero */}
      <section className="relative text-center py-12 sm:py-12 px-4 sm:px-6">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-cyan-600"
        >
          About <span className="text-emerald-700">Anabolic</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="max-w-2xl mx-auto mt-5 sm:mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed px-3"
        >
          We are more than a supplement brand — we are a performance movement.
          Every product is crafted with precision, science, and the pursuit of excellence.
        </motion.p>
      </section>

      {/* Who We Are */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative w-full lg:w-1/2"
        >
          <img
            src="/images/trenMixV2.jpeg"
            alt="Anabolic Lab"
            className="rounded-2xl shadow border border-zinc-200 object-cover w-full h-[250px] sm:h-[350px] md:h-[450px]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-1/2"
        >
          <h2 className="text-2xl sm:text-4xl font-bold text-emerald-700 mb-4 sm:mb-6">
            Who We Are
          </h2>
          <p className="text-zinc-700 leading-relaxed text-sm sm:text-base mb-3 sm:mb-4">
            At <strong>Anabolic</strong>, our mission is simple — to empower the modern athlete.
            We blend advanced science with uncompromising quality to deliver supplements that redefine performance.
          </p>
          <p className="text-zinc-700 leading-relaxed text-sm sm:text-base">
            From the gym to the lab, our team ensures that every batch meets global standards
            of purity, consistency, and potency.
          </p>
        </motion.div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white/70 backdrop-blur-xl border-t border-zinc-200">
        <div className="max-w-6xl mx-auto text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-cyan-600">
            Our Core Values
          </h2>
          <p className="mt-3 sm:mt-4 text-zinc-600 max-w-2xl mx-auto text-sm sm:text-base">
            These principles drive every formula, every decision, and every transformation we stand for.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {[
            { icon: <FlaskRound size={36} />, title: "Science First", text: "Formulas backed by real research, not marketing hype." },
            { icon: <ShieldCheck size={36} />, title: "Trusted Quality", text: "Third-party tested for purity and potency." },
            { icon: <Zap size={36} />, title: "Performance Driven", text: "Designed for results you can feel and measure." },
            { icon: <Users size={36} />, title: "Community Focused", text: "Built for athletes, by athletes — we grow together." },
          ].map((val, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="p-6 sm:p-8 bg-white rounded-2xl shadow-md hover:shadow-xl border border-zinc-100 transition text-center"
            >
              <div className="flex justify-center mb-4 text-emerald-600">{val.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold mb-2 text-zinc-800">{val.title}</h3>
              <p className="text-zinc-600 text-sm sm:text-base">{val.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto py-16 sm:py-20 px-4 sm:px-6 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-1/2"
        >
          <h2 className="text-2xl sm:text-4xl font-bold text-emerald-700 mb-4 sm:mb-6">
            Our Mission
          </h2>
          <p className="text-zinc-700 leading-relaxed text-sm sm:text-base">
            To make world-class supplements accessible to everyone who believes in pushing their limits.
            Our mission is to fuel ambition — one rep, one scoop, one breakthrough at a time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="w-full lg:w-1/2"
        >
          <h2 className="text-2xl sm:text-4xl font-bold text-cyan-700 mb-4 sm:mb-6">
            Our Vision
          </h2>
          <p className="text-zinc-700 leading-relaxed text-sm sm:text-base">
            To build a global community that redefines human performance.
            We envision a world where science, transparency, and dedication
            transform potential into power.
          </p>
        </motion.div>
      </section>

     
    </main>
  );
}
