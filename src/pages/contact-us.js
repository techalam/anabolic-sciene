import { motion } from "framer-motion";
import {
  Mail, Phone, MapPin, Send,
  Instagram, MessageCircle, Send as Telegram
} from "lucide-react";
import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const result = await emailjs.send(
        "service_65yhktk",        // ✅ your Service ID
        "template_32vr81h",       // ✅ your Template ID
        formData,
        "R4BjEA3Pi3Plvavxn"        // ✅ your Public Key
      );

      if (result.text === "OK") {
        setSuccess(true);
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("❌ Failed to send message. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-white via-emerald-50 to-emerald-100 text-zinc-900 overflow-hidden">
      {/* Backgrounds */}
      <motion.div
        className="absolute -z-10 w-[500px] h-[500px] bg-emerald-300/40 blur-3xl rounded-full top-24 left-6"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute -z-10 w-[400px] h-[400px] bg-cyan-300/40 blur-3xl rounded-full bottom-10 right-6"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />

      <section className="max-w-7xl mx-auto py-24 px-6 flex flex-col lg:flex-row gap-16 items-center justify-between">
        {/* Left Side — Info */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-1/2"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-cyan-600">
            Get in Touch
          </h1>
          <p className="text-zinc-700 mb-10 leading-relaxed text-base sm:text-lg">
            Have questions about our products or want to collaborate?  
            Reach out and our team will get back to you shortly.
          </p>

          <div className="space-y-6 text-zinc-800">
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-4 p-4 bg-white/70 backdrop-blur-lg rounded-2xl border border-zinc-200 shadow-md">
              <Mail className="text-emerald-600" size={22} />
              <a href="mailto:workinganabolic@gmail.com" className="hover:text-emerald-600 transition">
                workinganabolic@gmail.com
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-4 p-4 bg-white/70 backdrop-blur-lg rounded-2xl border border-zinc-200 shadow-md">
              <Phone className="text-emerald-600" size={22} />
              <a href="tel:+919899646864" className="hover:text-emerald-600 transition">
                +91 98996 46864
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-4 p-4 bg-white/70 backdrop-blur-lg rounded-2xl border border-zinc-200 shadow-md">
              <MapPin className="text-emerald-600" size={22} />
              <p>Delhi, India</p>
            </motion.div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 mt-10">
            <motion.a href="#" whileHover={{ scale: 1.15 }} className="p-3 bg-white/80 backdrop-blur-lg rounded-full border border-zinc-200 shadow-md hover:text-emerald-600 transition">
              <Instagram size={22} />
            </motion.a>
            <motion.a href="#" whileHover={{ scale: 1.15 }} className="p-3 bg-white/80 backdrop-blur-lg rounded-full border border-zinc-200 shadow-md hover:text-emerald-600 transition">
              <MessageCircle size={22} />
            </motion.a>
            <motion.a href="#" whileHover={{ scale: 1.15 }} className="p-3 bg-white/80 backdrop-blur-lg rounded-full border border-zinc-200 shadow-md hover:text-emerald-600 transition">
              <Telegram size={22} />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Side — Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full lg:w-1/2 p-8 bg-white/80 backdrop-blur-2xl rounded-3xl shadow-xl border border-zinc-200"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-6">
            Send us a Message
          </h2>

          <div className="space-y-5">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
              className="w-full p-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className="w-full p-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder="Write your message..."
              required
              className="w-full p-3 rounded-xl border border-zinc-200 bg-zinc-50 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition resize-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="mt-8 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition disabled:opacity-60"
          >
            {loading ? "Sending..." : <>Send Message <Send size={18} /></>}
          </motion.button>

          {success && (
            <p className="text-emerald-600 mt-4 text-center font-medium">
              ✅ Message sent successfully!
            </p>
          )}
        </motion.form>
      </section>
    </main>
  );
}
