"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [showGif, setShowGif] = useState(true); // ✅ initialize GIF state
  const [showPopup, setShowPopup] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close popup when clicking outside
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowPopup(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-r from-black via-blue-950 to-black text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 md:py-6">
        <div className="text-lg md:text-xl font-bold">VRWorld</div>
        <ul className="hidden md:flex gap-8">
          <li><a href="#home" className="hover:text-blue-400">Home</a></li>
          <li><a href="#services" className="hover:text-blue-400">Services</a></li>
          
        </ul>
        <Link href="/signup">
          <button className="px-3 md:px-4 py-2 rounded-md bg-white/10 border border-white/20 backdrop-blur-md text-white text-sm md:text-base hover:bg-white/20 transition">
            Sign up
          </button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-16 md:py-20 text-center md:text-left"
      >
        {/* Animated Text */}
        <motion.div
          className="max-w-lg"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-blue-400">Explore</span> the fascinating <br className="hidden sm:block" /> world of archives
          </h1>
          <p className="text-gray-300 mt-4 sm:mt-6 text-sm sm:text-base">
            Welcome to the gamer archive. Relive your golden memories.
          </p>
          
        </motion.div>

        {/* GIF + Popup */}
        <div
          ref={wrapperRef}
          className="mt-8 md:mt-0 md:-ml-20 flex justify-center w-full relative"
        >
          <AnimatePresence>
            {showGif && (
              <motion.img
                key="gif"
                src="/myimage.gif"
                alt="Cool GIF"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.5 }}
                className="drop-shadow-2xl rounded-xl w-56 sm:w-72 md:w-[500px] max-w-full h-auto transform -scale-x-100 cursor-pointer"
                onClick={() => setShowPopup((prev) => !prev)} // toggle popup
              />
            )}
          </AnimatePresence>

          {/* Popup over GIF */}
          <AnimatePresence>
            {showPopup && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="absolute inset-0 z-50 flex items-center justify-center"
                onClick={() => setShowPopup(false)}
              >
                <div
                  className="bg-gray-900/95 text-white p-4 rounded-lg shadow-lg border border-white/20 w-71 text-sm"
                  onClick={(e) => e.stopPropagation()} // stop click bubbling
                >
                  <p
                    className="cursor-pointer"
                    onClick={() => setShowPopup(false)}
                  >
                    ✨ Do you wish to record your journey?
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="services"
        className="px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
      >
        {[
          { title: "Record your gaming journey", icon: "👓" },
          { title: "Manage a wishlist", icon: "🌐" },
          { title: "Share your joy with others", icon: "🎮" },
          { title: "Play with tags", icon: "💼" },
        ].map((feature, i) => (
          <motion.div
            key={i}
            className="bg-gray-900/70 p-6 rounded-xl text-center hover:bg-gray-800 transition"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-3xl sm:text-4xl mb-3">{feature.icon}</div>
            <p className="text-sm sm:text-base">{feature.title}</p>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
