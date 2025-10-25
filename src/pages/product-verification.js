import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Search } from "lucide-react";

export default function Authenticate() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_BASE =
    "https://script.google.com/macros/s/AKfycbwlWmVGG6v9jAuTcdaCNMr_sqTnDfbVeXdTMsTJLjgSlivh-rNTpnkhqwNvlPCPcZAy/exec"; // your exec URL
  const SECRET_KEY = "asdfghjkl"; // same as in Apps Script

  const handleCheck = async () => {
    if (!input.trim()) return setResult("empty");
    const normalized = input.trim().toLowerCase();

    setLoading(true);
    setResult(null);

    try {
      const url = `${API_BASE}?barcode=${encodeURIComponent(
        normalized
      )}&key=${encodeURIComponent(SECRET_KEY)}`;
      const res = await fetch(url, { method: "GET" }); // no headers
      const data = await res.json();

      if (data.success) {
        setResult("valid");
      } else {
        setResult("invalid");
      }
    } catch (err) {
      console.error(err);
      setResult("invalid");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="h-[85vh] flex flex-col items-center justify-center px-4 sm:px-6 bg-gradient-to-b from-white via-emerald-50 to-cyan-50 relative overflow-hidden">
      {/* Glowing Backgrounds */}
      <motion.div
        className="absolute -z-10 w-[300px] h-[300px] bg-emerald-300/30 blur-3xl rounded-full top-10 left-5 sm:w-[400px] sm:h-[400px]"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute -z-10 w-[250px] h-[250px] bg-cyan-300/30 blur-3xl rounded-full bottom-10 right-5 sm:w-[350px] sm:h-[350px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      {/* Content */}
      <section className="flex flex-col items-center justify-center w-full max-w-lg py-16 sm:py-24">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl sm:text-5xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-cyan-600 mb-4 sm:mb-6"
        >
          Product Authentication
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-zinc-600 text-center max-w-md mb-8 sm:mb-10 text-sm sm:text-base px-2"
        >
          Enter your product’s authentication code below to verify its
          legitimacy. Genuine Anabolic products come with unique verification
          codes.
        </motion.p>

        {/* Input & Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 bg-white/70 backdrop-blur-lg p-4 sm:p-6 rounded-2xl shadow-lg border border-zinc-200 w-full"
        >
          <input
            type="text"
            placeholder="Enter your code (e.g. hfag1)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-4 py-3 text-base rounded-xl border border-zinc-300 focus:outline-none focus:border-emerald-500 transition bg-white"
          />
          <button
            onClick={handleCheck}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            {loading ? (
              "Checking..."
            ) : (
              <>
                <Search size={18} /> Check
              </>
            )}
          </button>
        </motion.div>

        {/* Result */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key={result}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mt-8 sm:mt-10 flex flex-col items-center gap-3 text-center px-2"
            >
              {result === "valid" && (
                <>
                  <CheckCircle className="text-emerald-600" size={60} />
                  <p className="text-lg sm:text-xl font-semibold text-emerald-700">
                    ✅ This is a genuine Anabolic product.
                  </p>
                </>
              )}
              {result === "invalid" && (
                <>
                  <XCircle className="text-red-500" size={60} />
                  <p className="text-lg sm:text-xl font-semibold text-red-600">
                    ⚠️ Invalid or unrecognized product code.
                  </p>
                </>
              )}
              {result === "empty" && (
                <p className="text-zinc-600 italic">
                  Please enter a product code to verify.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
